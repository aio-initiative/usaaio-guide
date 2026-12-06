import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadBrowserGlobal(filePath, globalName) {
  const source = fs.readFileSync(path.join(repoRoot, filePath), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { filename: filePath });
  return sandbox.window[globalName];
}

// Module Markdown files open with "# <n> · <CODE> — <title>" followed by a
// "> **Goal:**" line; there is no YAML frontmatter.
function readModuleHeader(filePath) {
  const source = fs.readFileSync(path.join(repoRoot, filePath), "utf8");
  const lines = source.split("\n");
  const titleLine = lines.find((line) => line.startsWith("# ")) || "";
  const match = titleLine.slice(2).match(/^([\d.]+)\s+·\s+([A-Z]{2}\d{1,2})\s+—\s+(.*)$/);
  return {
    title: match ? match[3] : "",
    code: match ? match[2] : "",
    goal: (lines.find((line) => line.startsWith("> **Goal:**")) || "").replace("> **Goal:**", "").trim(),
    headings: lines.filter((line) => line.startsWith("## ")).map((line) => line.slice(3).trim()),
  };
}

// A module is a linear lesson, so it names its own topic headings. Only the two
// metadata sections the catalog reads are required; everything after them is
// free-form and becomes one reader section per "## " heading.
const REQUIRED_MODULE_SECTIONS = ["Prerequisites"];

// Leftovers from the old fixed-section schema. A module still carrying one of
// these is a conversion that was never finished, not a deliberate topic name.
const RETIRED_MODULE_SECTIONS = new Set([
  "Learning Outcomes",
  "Theory",
  "From-Scratch Implementation",
  "Library Usage",
  "Further Practice",
  "Practice Problems",
]);

const LESSON_BLOCK_KEYS = ["p", "tex", "heading", "list", "olist", "table", "quote", "code", "details", "image", "problem"];

function validateBlocks(blocks, where) {
  if (!Array.isArray(blocks) || !blocks.length) {
    errors.push(`${where}: expected a non-empty blocks array`);
    return;
  }
  blocks.forEach((block, index) => {
    const keys = LESSON_BLOCK_KEYS.filter((key) => block && block[key] !== undefined);
    if (keys.length !== 1) {
      errors.push(`${where} block ${index}: must carry exactly one of ${LESSON_BLOCK_KEYS.join("/")}`);
      return;
    }
    if (block.table && !Array.isArray(block.table.rows)) {
      errors.push(`${where} block ${index}: table is missing its rows`);
    }
    if (block.code && !Array.isArray(block.code.lines)) {
      errors.push(`${where} block ${index}: code is missing its lines`);
    }
    if (block.problem && !problemData.problems.some((problem) => problem.id === block.problem)) {
      errors.push(`${where} block ${index}: no problem with id ${block.problem} in problems.js`);
    }
    if (block.details) validateBlocks(block.details.blocks, `${where} block ${index} (details)`);
  });
}

const content = loadBrowserGlobal("content/catalog.js", "AIO_CONTENT");
const ordering = loadBrowserGlobal("content/ordering.js", "AIO_ORDERING");
const lessons = loadBrowserGlobal("content/lessons.js", "AIO_LESSONS");
const problemData = loadBrowserGlobal("content/problems.js", "AIO_PROBLEMS");
const theoryData = loadBrowserGlobal("content/theory.js", "AIO_THEORY");

const errors = [];
const unconverted = [];
const moduleIds = new Set();
const expectedPages = [
  "index.html",
  "dashboard/index.html",
  "roadmap/index.html",
  "round1/index.html",
  "round2/index.html",
  "camp/index.html",
  "advanced/index.html",
  "module/index.html",
  "problems/index.html",
  "theory/index.html",
  "mock/index.html",
  "mock/run/index.html",
  "contests/index.html",
  "resources/index.html",
  "search/index.html",
  "settings/index.html",
  "login/index.html",
  "contact/index.html",
];

expectedPages.forEach((filePath) => {
  if (!fs.existsSync(path.join(repoRoot, filePath))) {
    errors.push(`Missing route page: ${filePath}`);
  }
});

content.modules.forEach((module) => {
  if (moduleIds.has(module.id)) errors.push(`Duplicate module id: ${module.id}`);
  moduleIds.add(module.id);

  if (!ordering.sectionOrdering[module.section]) {
    errors.push(`Module ${module.id} uses unknown section ${module.section}`);
  }

  const modulePath = path.join(repoRoot, module.file);
  if (!fs.existsSync(modulePath)) {
    errors.push(`Missing module file for ${module.id}: ${module.file}`);
    return;
  }

  const header = readModuleHeader(module.file);
  if (!header.title) {
    errors.push(`${module.file}: H1 must read "# <number> · <CODE> — <title>"`);
  }
  if (!header.goal) {
    errors.push(`${module.file}: missing the "> **Goal:**" line the summary is built from`);
  }
  if (module.code !== header.code) {
    errors.push(`${module.file}: catalog code ${module.code} does not match the H1 code ${header.code}`);
  }
  REQUIRED_MODULE_SECTIONS.forEach((heading) => {
    if (!header.headings.includes(heading)) {
      errors.push(`${module.file}: missing "## ${heading}" section`);
    }
  });
  // Warn, don't fail: modules are converted to the linear format in batches, so
  // the ones still on the old schema have to keep building meanwhile.
  const retired = header.headings.filter((heading) => RETIRED_MODULE_SECTIONS.has(heading));
  if (retired.length) {
    unconverted.push(`${module.file}: still on the fixed-section schema (${retired.join(", ")})`);
  }

  module.prerequisites.forEach((prerequisiteId) => {
    if (!content.modules.some((entry) => entry.id === prerequisiteId)) {
      errors.push(`Module ${module.id} lists an unknown prerequisite: ${prerequisiteId}`);
    }
  });
});

const orderedIds = new Set();
ordering.sections.forEach((sectionId) => {
  const section = ordering.sectionOrdering[sectionId];
  if (!section) {
    errors.push(`Missing section object for ${sectionId}`);
    return;
  }

  section.chapters.forEach((chapter) => {
    chapter.items.forEach((moduleId) => {
      orderedIds.add(moduleId);
      if (!moduleIds.has(moduleId)) {
        errors.push(`Ordering references missing module id: ${moduleId}`);
      }
    });
  });
});

moduleIds.forEach((moduleId) => {
  if (!orderedIds.has(moduleId)) {
    errors.push(`Catalog module is not listed in ordering: ${moduleId}`);
  }
  if (!lessons.lessons[moduleId]) {
    errors.push(`Missing structured lesson data for module: ${moduleId}`);
  }
});

Object.entries(lessons.lessons).forEach(([moduleId, lesson]) => {
  if (!moduleIds.has(moduleId)) {
    errors.push(`Lesson data references unknown module: ${moduleId}`);
  }
  // Section count is free-form now, but every module still needs the hoisted
  // Prerequisites box plus at least one topic of its own.
  if (!Array.isArray(lesson.sections) || lesson.sections.length < 2) {
    errors.push(`Lesson ${moduleId} needs Prerequisites plus at least one topic section`);
    return;
  }
  if (!lesson.sections.some((section) => section.id === "prerequisites")) {
    errors.push(`Lesson ${moduleId} has no prerequisites section`);
  }
  const seenIds = new Set();
  lesson.sections.forEach((section) => {
    // The "intro" lead-in is deliberately untitled; every other section needs a heading.
    if (!section.id) errors.push(`Lesson ${moduleId} has a section without an id`);
    if (!section.title && section.id !== "intro") {
      errors.push(`Lesson ${moduleId} section ${section.id} has no title`);
    }
    // Section ids become page anchors, so a collision would break the TOC.
    if (seenIds.has(section.id)) errors.push(`Lesson ${moduleId} has duplicate section id ${section.id}`);
    seenIds.add(section.id);
    validateBlocks(section.blocks, `Lesson ${moduleId} / ${section.id}`);
  });
  if (!Array.isArray(lesson.anchors) || lesson.anchors.length !== lesson.sections.length) {
    errors.push(`Lesson ${moduleId} anchors do not match its sections`);
  }
});

const problemIds = new Set();
problemData.problems.forEach((problem) => {
  if (problemIds.has(problem.id)) errors.push(`Duplicate problem id: ${problem.id}`);
  problemIds.add(problem.id);
  if (!moduleIds.has(problem.moduleId)) {
    errors.push(`Problem ${problem.id} references unknown module ${problem.moduleId}`);
  }
  ["title", "source", "difficulty", "prompt", "answer"].forEach((field) => {
    if (!problem[field]) errors.push(`Problem ${problem.id} is missing ${field}`);
  });
});

// Every problem must declare exactly one type tag, since the problems page
// filter and the card badge both assume it.
problemData.problems.forEach((problem) => {
  const types = ["Coding", "Theory"].filter((tag) => problem.tags.includes(tag));
  if (types.length !== 1) {
    errors.push(`Problem ${problem.id} must carry exactly one of the Coding/Theory tags (found ${types.length})`);
  }
});

// Theory problems: structure, and a registered problem-bank entry pointing at them.
const theoryIds = new Set();
theoryData.problems.forEach((problem) => {
  if (theoryIds.has(problem.id)) errors.push(`Duplicate theory problem id: ${problem.id}`);
  theoryIds.add(problem.id);

  if (!moduleIds.has(problem.moduleId)) {
    errors.push(`Theory problem ${problem.id} references unknown module ${problem.moduleId}`);
  }
  ["title", "difficulty"].forEach((field) => {
    if (!problem[field]) errors.push(`Theory problem ${problem.id} is missing ${field}`);
  });
  if (!Array.isArray(problem.overview) || !problem.overview.length) {
    errors.push(`Theory problem ${problem.id} is missing an overview`);
  }

  if (!Array.isArray(problem.parts) || problem.parts.length < 4) {
    errors.push(`Theory problem ${problem.id} needs at least 4 parts`);
    return;
  }
  if (problem.parts.length > 15) {
    errors.push(`Theory problem ${problem.id} has more than 15 parts`);
  }

  const partIds = new Set();
  problem.parts.forEach((part) => {
    const where = `Theory problem ${problem.id} part ${part.id}`;
    if (!part.id) errors.push(`${where}: missing id`);
    if (partIds.has(part.id)) errors.push(`${where}: duplicate part id`);
    partIds.add(part.id);
    if (!part.requirement) errors.push(`${where}: missing grading instruction`);
    ["prompt", "answer"].forEach((field) => {
      if (!Array.isArray(part[field]) || !part[field].length) errors.push(`${where}: missing ${field} blocks`);
    });
    // An mcq part is only answerable if it actually lists choices.
    if (part.kind === "mcq" && !part.prompt.some((block) => Array.isArray(block.choices))) {
      errors.push(`${where}: kind is "mcq" but no choices block is present`);
    }
  });

  const registered = problemData.problems.find((entry) => entry.id === problem.id);
  if (!registered) {
    errors.push(`Theory problem ${problem.id} has no entry in content/problems.js`);
  } else if (registered.url !== `/theory/?id=${problem.id}`) {
    errors.push(`Theory problem ${problem.id} is registered with the wrong url: ${registered.url}`);
  }
});

problemData.problems
  .filter((problem) => problem.tags.includes("Theory"))
  .forEach((problem) => {
    if (!theoryIds.has(problem.id)) {
      errors.push(`Problem ${problem.id} is tagged Theory but has no data in content/theory.js`);
    }
  });

problemData.contests.forEach((contest) => {
  if (!contest.problemIds || !contest.problemIds.length) {
    errors.push(`Contest ${contest.id} has no problems`);
  }
  contest.problemIds.forEach((problemId) => {
    if (!problemIds.has(problemId)) {
      errors.push(`Contest ${contest.id} references unknown problem ${problemId}`);
    }
  });
});

const problemBankDir = path.join(repoRoot, "content/problemBank");
fs.readdirSync(problemBankDir)
  .filter((file) => file.endsWith(".problems.json"))
  .forEach((file) => {
    const data = JSON.parse(fs.readFileSync(path.join(problemBankDir, file), "utf8"));
    if (!moduleIds.has(data.MODULE_ID)) {
      errors.push(`Problem bank ${file} references unknown MODULE_ID ${data.MODULE_ID}`);
    }
    if (!Array.isArray(data.practice)) {
      errors.push(`Problem bank ${file} is missing practice array`);
    }
  });

if (errors.length) {
  console.error("Content validation failed:");
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

if (unconverted.length) {
  console.warn(`${unconverted.length} module(s) not yet converted to the linear format:`);
  unconverted.forEach((warning) => console.warn(`- ${warning}`));
}

console.log(
  `Content validation passed for ${content.modules.length} modules, ${problemData.problems.length} problems (${theoryData.problems.length} theory, ${theoryData.problems.reduce((sum, p) => sum + p.parts.length, 0)} parts), and ${problemData.contests.length} contests.`,
);
