/**
 * Builds content/catalog.js, content/ordering.js and content/lessons.js from the
 * Markdown module set under content/{1_Round_1,2_Round_2,3_Camp,4_Advanced}.
 *
 * The Markdown files are the source of truth. Every module follows the same
 * ten-section shape (see content/README.md), so the parser can be strict: it
 * throws rather than guessing when a file does not match.
 *
 * Run with `npm run build:content`.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/* ------------------------------- stage setup ------------------------------ */

const STAGES = [
  {
    "id": "round1",
    "label": "Round 1",
    "dir": "content/1_Round_1",
    "route": "round1/",
    "level": "Core",
    "seoTitle": "Round 1 for USA AI Olympiad",
    "description": "The introductory treatment of each syllabus area: Markdown in Colab, the mathematics, Python and its data libraries, supervised learning, PyTorch, deep-learning foundations and the basics of convolutional networks."
  },
  {
    "id": "round2",
    "label": "Round 2",
    "dir": "content/2_Round_2",
    "route": "round2/",
    "level": "Core",
    "seoTitle": "Round 2 for AIO",
    "description": "Deeper linear algebra and optimization, support vector machines, k-means and PCA, then the three areas the full syllabus adds: transformers, natural language processing, and computer vision with generative AI."
  },
  {
    "id": "camp",
    "label": "Camp",
    "dir": "content/3_Camp",
    "route": "camp/",
    "level": "Advanced",
    "seoTitle": "AIO Camp Preparation",
    "description": "Statistical inference, information theory, kernel methods and unsupervised learning at depth, plus representation learning, transfer learning, sequence models and generative sampling."
  },
  {
    "id": "advanced",
    "label": "Advanced",
    "dir": "content/4_Advanced",
    "route": "advanced/",
    "level": "Advanced",
    "seoTitle": "Advanced AIO Topics",
    "description": "Research-level material the syllabus never names - efficient and long-context attention, retrieval, multimodal models, reinforcement learning, and graph networks."
  }
];

// Chapters group the modules of a stage by topic rather than by file number, so
// a stage page reads as "Math Foundations, Classical Machine Learning, ..."
// instead of a flat list. Every module id must appear in exactly one chapter of
// its own stage (checked below).
const CHAPTERS = {
  "round1": [
    {
      "name": "Python",
      "description": "Python modules in this stage of the guide.",
      "items": [
        "python-basics",
        "programming-essentials",
        "pandas-data-cleaning-storing",
        "plotting-matplotlib-seaborn",
        "colab-markdown-notebooks",
        "scikit-learn-api-ml-pipelines",
        "pytorch-essentials"
      ]
    },
    {
      "name": "Math",
      "description": "Math modules in this stage of the guide.",
      "items": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "calculus-gradients"
      ]
    },
    {
      "name": "Probability and Statistics",
      "description": "Probability and Statistics modules in this stage of the guide.",
      "items": [
        "probability-foundations",
        "expectations-multivariate-distributions",
        "generalization-bounds"
      ]
    },
    {
      "name": "Classical ML",
      "description": "Classical ML modules in this stage of the guide.",
      "items": [
        "data-processing-features",
        "linear-regression",
        "logistic-regression",
        "k-nearest-neighbours",
        "bias-variance-model-selection",
        "model-evaluation",
        "decision-trees",
        "ensembles-bagging-boosting"
      ]
    },
    {
      "name": "Deep Learning",
      "description": "Deep Learning modules in this stage of the guide.",
      "items": [
        "neural-networks-perceptrons-mlps-activations",
        "neural-network-regularization",
        "normalization",
        "model-training",
        "optimization-adam-sgd"
      ]
    },
    {
      "name": "Computer Vision",
      "description": "Computer Vision modules in this stage of the guide.",
      "items": [
        "convolutional-neural-networks"
      ]
    }
  ],
  "round2": [
    {
      "name": "Math",
      "description": "Math modules in this stage of the guide.",
      "items": [
        "backpropagation-mechanics",
        "singular-value-decomposition",
        "matrix-norms-conditioning",
        "convex-optimization"
      ]
    },
    {
      "name": "Classical ML",
      "description": "Classical ML modules in this stage of the guide.",
      "items": [
        "support-vector-machines",
        "k-means-clustering",
        "principal-component-analysis",
        "semi-supervised-learning"
      ]
    },
    {
      "name": "Computer Vision",
      "description": "Computer Vision modules in this stage of the guide.",
      "items": [
        "computer-vision-classification-augmentation",
        "residual-networks",
        "semantic-segmentation-unet-masks",
        "object-detection-fpn-yolo"
      ]
    },
    {
      "name": "Transformers and Attention",
      "description": "Transformers and Attention modules in this stage of the guide.",
      "items": [
        "transformer-fundamentals",
        "transformer-block",
        "transformer-architectures-bert-mlm",
        "pretraining-objectives",
        "transformer-architectures-gpt-autoregressive",
        "transformer-architectures-t5-encoder-decoder",
        "positional-encoding-rope",
        "vision-transformers-vit-attention",
        "kv-caching",
        "gqa-mla-attention-complexity"
      ]
    },
    {
      "name": "Natural Language Processing",
      "description": "Natural Language Processing modules in this stage of the guide.",
      "items": [
        "tokenization",
        "word-embeddings",
        "recurrent-neural-networks"
      ]
    },
    {
      "name": "Generative Models",
      "description": "Generative Models modules in this stage of the guide.",
      "items": [
        "representation-learning-autoencoders-vaes-latent-spaces",
        "generative-model-families",
        "vae-encoder-decoder-generation",
        "generative-adversarial-networks",
        "diffusion-models"
      ]
    },
    {
      "name": "Extra Topics",
      "description": "Extra Topics modules in this stage of the guide.",
      "items": [
        "physics-informed-neural-networks"
      ]
    }
  ],
  "camp": [
    {
      "name": "Probability and Statistics",
      "description": "Probability and Statistics modules in this stage of the guide.",
      "items": [
        "statistics-hypothesis-testing",
        "entropy-kl-divergence"
      ]
    },
    {
      "name": "Kernel Methods",
      "description": "Kernel Methods modules in this stage of the guide.",
      "items": [
        "kernel-methods-svms"
      ]
    },
    {
      "name": "Unsupervised Learning",
      "description": "Unsupervised Learning modules in this stage of the guide.",
      "items": [
        "hierarchical-clustering",
        "gaussian-mixture-models",
        "density-based-clustering",
        "kernel-pca",
        "manifold-learning-tsne"
      ]
    },
    {
      "name": "Deep Learning",
      "description": "Deep Learning modules in this stage of the guide.",
      "items": [
        "stochastic-nonconvex-optimization"
      ]
    },
    {
      "name": "Computer Vision",
      "description": "Computer Vision modules in this stage of the guide.",
      "items": [
        "transfer-learning"
      ]
    },
    {
      "name": "Transformers and Attention",
      "description": "Transformers and Attention modules in this stage of the guide.",
      "items": [
        "linear-attention"
      ]
    },
    {
      "name": "Natural Language Processing",
      "description": "Natural Language Processing modules in this stage of the guide.",
      "items": [
        "lstm-gru",
        "fine-tuning-adaptation"
      ]
    },
    {
      "name": "Generative Models",
      "description": "Generative Models modules in this stage of the guide.",
      "items": [
        "diffusion-sampling-guidance"
      ]
    },
    {
      "name": "Representation Learning",
      "description": "Representation Learning modules in this stage of the guide.",
      "items": [
        "contrastive-learning",
        "non-contrastive-methods",
        "self-supervised-learning",
        "self-supervised-vision"
      ]
    },
    {
      "name": "Multimodal",
      "description": "Multimodal modules in this stage of the guide.",
      "items": [
        "cross-attention-multimodal-attention"
      ]
    }
  ],
  "advanced": [
    {
      "name": "Probability and Statistics",
      "description": "Probability and Statistics modules in this stage of the guide.",
      "items": [
        "mutual-information"
      ]
    },
    {
      "name": "Transformers and Attention",
      "description": "Transformers and Attention modules in this stage of the guide.",
      "items": [
        "flash-attention",
        "sparse-long-context-attention",
        "low-rank-hashing-attention",
        "state-space-models",
        "rag-retrieval-embeddings"
      ]
    },
    {
      "name": "Multimodal",
      "description": "Multimodal modules in this stage of the guide.",
      "items": [
        "vision-language-models"
      ]
    },
    {
      "name": "Reinforcement Learning",
      "description": "Reinforcement Learning modules in this stage of the guide.",
      "items": [
        "markov-decision-processes",
        "temporal-difference-learning",
        "deep-q-networks",
        "policy-gradient-methods",
        "rlhf-preference-optimization"
      ]
    },
    {
      "name": "Extra Topics",
      "description": "Extra Topics modules in this stage of the guide.",
      "items": [
        "neural-operators",
        "graph-neural-networks",
        "spectral-graph-networks"
      ]
    },
    {
      "name": "Computer Vision",
      "description": "Computer Vision modules in this stage of the guide.",
      "items": [
        "hierarchical-vision-architectures"
      ]
    }
  ]
};

// Chapter names already say what the grouping is. Repeating “modules in this
// stage of the guide” under every heading adds no information to the page.
Object.values(CHAPTERS).forEach((chapters) => {
  chapters.forEach((chapter) => {
    chapter.description = "";
  });
});

// Filenames encode "<number>-<subject code>-<slug>". The slug is the module id
// except where a longer name reads better in the sidebar.
const ID_OVERRIDES = {};

/* ------------------------------ lesson shape ------------------------------ */

// A module is a linear lesson: after the two metadata sections below, every
// "## " heading is a topic that becomes one reader section, in document order.
// There is no fixed section vocabulary — a module names its own topics.
//
// These headings are structural rather than lesson content:
//   Learning Outcomes  -> lifted into the catalog, never a reader section
//   Prerequisites      -> a reader section, but hoisted by the reader into a
//                         box under the title instead of appearing in the flow
//   Practice Problems  -> dropped; the module page ends with that module's
//                         slice of content/problems.js instead
const PREREQ_HEADING = "Prerequisites";
const PREREQ_ID = "prerequisites";
const DROPPED_HEADINGS = new Set(["Practice Problems", "Learning Outcomes"]);

// The lead-in. Markdown needs a heading to delimit the section, but the reader
// prints this one without a title so the module opens straight into prose the
// way usaco.guide does.
const LEAD_HEADING = "Overview";
const LEAD_ID = "intro";

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/\$[^$]*\$/g, " ") // inline math never reads well in an anchor
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/* --------------------------------- parsing -------------------------------- */

function splitByHeading(lines, level) {
  // Fence-aware: a "# comment" inside a Python block is not a heading.
  const marker = `${"#".repeat(level)} `;
  const groups = [];
  let current = null;
  let fenced = false;

  lines.forEach((line) => {
    if (line.startsWith("```")) fenced = !fenced;
    if (!fenced && line.startsWith(marker)) {
      current = { heading: line.slice(marker.length).trim(), lines: [] };
      groups.push(current);
      return;
    }
    if (current) current.lines.push(line);
    else groups.push((current = { heading: null, lines: [line] }));
  });

  return groups;
}

function isTableRow(line) {
  return line.startsWith("|") && line.endsWith("|");
}

function isTableDivider(line) {
  return isTableRow(line) && /^\|[\s:|-]+\|$/.test(line);
}

function splitTableRow(line) {
  // A "|" inside inline math is an absolute value, a norm or a conditional bar
  // ($|y-\hat y|$, $\frac{1}{|A||B|}$, $P(a \mid b)$), not a cell separator.
  const body = line.slice(1, -1);
  const cells = [];
  let current = "";
  let inMath = false;
  for (let i = 0; i < body.length; i += 1) {
    const char = body[i];
    if (char === "\\") {
      current += char + (body[i + 1] || "");
      i += 1;
      continue;
    }
    if (char === "$") inMath = !inMath;
    if (char === "|" && !inMath) {
      cells.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  cells.push(current);
  return cells.map((cell) => cell.trim());
}

/**
 * Turns the body of one "## " section into an ordered block list. Blocks are
 * the units the reader renders: paragraph, display math, list, table, code,
 * sub-heading, quote, or a collapsible answer.
 */
function parseBlocks(rawLines, context) {
  const lines = rawLines.map((line) => line.replace(/\s+$/, ""));
  const blocks = [];
  let index = 0;

  const flushParagraph = (buffer) => {
    if (!buffer.length) return;
    blocks.push({ p: rewriteLinks(buffer.join(" ").trim(), context) });
  };

  let paragraph = [];

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    // Blank line closes the running paragraph.
    if (!trimmed) {
      flushParagraph(paragraph);
      paragraph = [];
      index += 1;
      continue;
    }

    // "<!-- problem:<id> -->" on a line of its own places that problem from
    // problems.js at this point as a focus-problem card.
    const problemMatch = trimmed.match(/^<!--\s*problem:\s*([\w.-]+)\s*-->$/);
    if (problemMatch) {
      flushParagraph(paragraph);
      paragraph = [];
      blocks.push({ problem: problemMatch[1] });
      index += 1;
      continue;
    }

    // Other HTML comments are authoring markers (the figure pipeline writes one
    // before each generated image) and never reach the reader.
    if (trimmed.startsWith("<!--")) {
      flushParagraph(paragraph);
      paragraph = [];
      while (index < lines.length && !lines[index].includes("-->")) index += 1;
      index += 1;
      continue;
    }

    // Horizontal rules only separate the "## " sections, so they carry no content.
    if (/^-{3,}$/.test(trimmed)) {
      flushParagraph(paragraph);
      paragraph = [];
      index += 1;
      continue;
    }

    // Sub-headings.
    const headingMatch = trimmed.match(/^(#{3,6})\s+(.*)$/);
    if (headingMatch) {
      flushParagraph(paragraph);
      paragraph = [];
      blocks.push({
        heading: rewriteLinks(headingMatch[2].trim(), context),
        level: Math.min(headingMatch[1].length, 4),
      });
      index += 1;
      continue;
    }

    // Standalone images.
    const imageMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imageMatch) {
      flushParagraph(paragraph);
      paragraph = [];
      blocks.push({ image: { alt: imageMatch[1].trim(), src: imageMatch[2].trim() } });
      index += 1;
      continue;
    }

    // Fenced code.
    if (trimmed.startsWith("```")) {
      flushParagraph(paragraph);
      paragraph = [];
      const language = trimmed.slice(3).trim() || "text";
      const body = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith("```")) {
        body.push(lines[index]);
        index += 1;
      }
      index += 1; // closing fence
      while (body.length && !body[body.length - 1].trim()) body.pop();
      blocks.push({ code: { language, lines: body } });
      continue;
    }

    // Display math, either "$$ ... $$" on one line or fenced across several.
    if (trimmed.startsWith("$$")) {
      flushParagraph(paragraph);
      paragraph = [];
      if (trimmed.length > 4 && trimmed.endsWith("$$")) {
        blocks.push({ tex: trimmed.slice(2, -2).trim() });
        index += 1;
        continue;
      }
      const body = [trimmed.slice(2)];
      index += 1;
      while (index < lines.length && !lines[index].trim().endsWith("$$")) {
        body.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) {
        body.push(lines[index].trim().replace(/\$\$$/, ""));
        index += 1;
      }
      blocks.push({ tex: body.join("\n").trim() });
      continue;
    }

    // Collapsible answer (Practice Problems use <details><summary>Answer</summary>).
    if (trimmed.startsWith("<details>")) {
      flushParagraph(paragraph);
      paragraph = [];
      const body = [];
      let summary = "Answer";
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith("</details>")) {
        const inner = lines[index].trim();
        const summaryMatch = inner.match(/^<summary>(.*)<\/summary>$/);
        if (summaryMatch) summary = summaryMatch[1].trim();
        else body.push(lines[index]);
        index += 1;
      }
      index += 1; // </details>
      blocks.push({ details: { summary, blocks: parseBlocks(body, context) } });
      continue;
    }

    // Tables.
    if (isTableRow(trimmed) && index + 1 < lines.length && isTableDivider(lines[index + 1].trim())) {
      flushParagraph(paragraph);
      paragraph = [];
      const head = splitTableRow(trimmed).map((cell) => rewriteLinks(cell, context));
      index += 2;
      const rows = [];
      while (index < lines.length && isTableRow(lines[index].trim())) {
        rows.push(splitTableRow(lines[index].trim()).map((cell) => rewriteLinks(cell, context)));
        index += 1;
      }
      blocks.push({ table: { head, rows } });
      continue;
    }

    // Blockquote.
    if (trimmed.startsWith(">")) {
      flushParagraph(paragraph);
      paragraph = [];
      const body = [];
      while (index < lines.length && lines[index].trim().startsWith(">")) {
        body.push(lines[index].trim().replace(/^>\s?/, ""));
        index += 1;
      }
      blocks.push({ quote: body.filter(Boolean).map((entry) => rewriteLinks(entry, context)) });
      continue;
    }

    // Lists. Continuation lines are indented or bare, and a blank line inside a
    // list ends it — which matches how the source files are written.
    const bulletMatch = trimmed.match(/^[-*]\s+(.*)$/);
    const orderedMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (bulletMatch || orderedMatch) {
      flushParagraph(paragraph);
      paragraph = [];
      const ordered = Boolean(orderedMatch);
      const items = [];
      while (index < lines.length) {
        const candidate = lines[index].trim();
        if (!candidate) break;
        const nextBullet = candidate.match(/^[-*]\s+(.*)$/);
        const nextOrdered = candidate.match(/^\d+\.\s+(.*)$/);
        if (nextBullet || nextOrdered) {
          if (Boolean(nextOrdered) !== ordered) break;
          items.push((nextBullet || nextOrdered)[1]);
        } else if (items.length) {
          items[items.length - 1] += ` ${candidate}`;
        } else {
          break;
        }
        index += 1;
      }
      blocks.push({
        [ordered ? "olist" : "list"]: items.map((item) => rewriteLinks(item, context)),
      });
      continue;
    }

    paragraph.push(trimmed);
    index += 1;
  }

  flushParagraph(paragraph);
  return blocks;
}

/**
 * Cross-module Markdown links ("[2.7 RP1](2.7-RP1-representation-learning.md)")
 * become site routes so the reader can follow them. Anything else is left alone.
 */
function rewriteLinks(text, context) {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, href) => {
    if (/^(https?:|mailto:|#|\/)/.test(href)) return match;
    const moduleId = context.idByFilename.get(path.basename(href.split("#")[0]));
    if (!moduleId) return label;
    return `[${label}](/module/?id=${moduleId})`;
  });
}

/* --------------------------------- module --------------------------------- */

function parseModule(stage, filename, context) {
  const source = fs.readFileSync(path.join(repoRoot, stage.dir, filename), "utf8");
  const lines = source.split("\n");

  const titleLine = lines.find((line) => line.startsWith("# "));
  if (!titleLine) throw new Error(`${filename}: no H1 title`);
  const titleMatch = titleLine.slice(2).match(/^([\d.]+)\s+·\s+([A-Z]{2}\d{1,2})\s+—\s+(.*)$/);
  if (!titleMatch) throw new Error(`${filename}: H1 is not "<n> · <CODE> — <title>"`);
  const [, number, code, title] = titleMatch;

  const goalLine = lines.find((line) => line.startsWith("> **Goal:**"));
  if (!goalLine) throw new Error(`${filename}: no "> **Goal:**" line`);
  const summaryRaw = goalLine.replace("> **Goal:**", "").trim().replace(/\s+/g, " ");
  const summary = summaryRaw.charAt(0).toUpperCase() + summaryRaw.slice(1);

  const groups = splitByHeading(lines, 2);
  const byHeading = new Map(groups.filter((group) => group.heading).map((g) => [g.heading, g.lines]));

  const prerequisites = [];
  (byHeading.get("Prerequisites") || []).forEach((line) => {
    const match = line.trim().match(/^[-*]\s+\[[^\]]+\]\(([^)]+)\)/);
    if (!match) return;
    const moduleId = context.idByFilename.get(path.basename(match[1].split("#")[0]));
    if (moduleId && !prerequisites.includes(moduleId)) prerequisites.push(moduleId);
  });

  // Topics in document order. Duplicate or math-only headings would collide on
  // their slug, so ids are de-duplicated with a numeric suffix.
  const usedIds = new Set();
  const sections = [];
  groups.forEach((group, groupIndex) => {
    if (!group.heading) return; // preamble above the first "## "
    if (DROPPED_HEADINGS.has(group.heading)) return;

    // The files close with a "**Previous:** ... **Next:** ..." line for reading
    // them directly on disk. The reader builds its own prev/next cards from the
    // chapter ordering, which is not the file-number ordering, so drop it.
    const blocks = parseBlocks(group.lines, context).filter(
      (block) => !(block.p && /^\*\*(Previous|Next):\*\*/.test(block.p)),
    );
    if (!blocks.length) throw new Error(`${filename}: "## ${group.heading}" is empty`);

    const isLead = group.heading === LEAD_HEADING;
    let id = isLead ? LEAD_ID : group.heading === PREREQ_HEADING ? PREREQ_ID : slugify(group.heading);
    if (!id) id = `section-${groupIndex}`;
    if (usedIds.has(id)) {
      let suffix = 2;
      while (usedIds.has(`${id}-${suffix}`)) suffix += 1;
      id = `${id}-${suffix}`;
    }
    usedIds.add(id);

    // An empty title tells the reader to print the body with no heading.
    sections.push({ id, title: isLead ? "" : group.heading, blocks });
  });

  if (!sections.some((section) => section.id === PREREQ_ID)) {
    throw new Error(`${filename}: missing "## ${PREREQ_HEADING}" section`);
  }
  // Prerequisites is metadata, so a module needs at least one real topic too.
  if (sections.length < 2) throw new Error(`${filename}: no lesson topics after Prerequisites`);

  const words = source.split(/\s+/).length;
  const time = words > 6500 ? "2 weeks" : words > 4500 ? "1-2 weeks" : "1 week";

  return {
    module: {
      id: context.idByFilename.get(filename),
      title,
      section: stage.id,
      level: stage.level,
      time,
      summary,
      prerequisites,
      author: "AIO Initiative Team",
      file: `${stage.dir}/${filename}`,
      code,
      number,
    },
    lesson: { anchors: sections.map((section) => section.id), sections },
  };
}

/* ---------------------------------- build --------------------------------- */

function moduleIdFor(filename) {
  const match = filename.replace(/\.md$/, "").match(/^[\d.]+-[A-Z]{2}\d{1,2}-(.*)$/);
  if (!match) throw new Error(`Cannot derive a module id from ${filename}`);
  return ID_OVERRIDES[match[1]] || match[1];
}

function banner(body) {
  return `(function () {\n${body}\n})();\n`;
}

/* --------------------------------- sitemap -------------------------------- */

// The canonical origin. usaaio.guide answers with and without the www, so every
// URL emitted anywhere -- sitemap, robots, canonical tags -- uses the bare domain.
const ORIGIN = "https://usaaio.guide";

// Routes worth indexing, most important first. Utility routes (dashboard,
// planner, editor, search, mock, login) are deliberately absent: they carry a
// noindex tag and render nothing without a session or a query string. The
// redirect stubs (contests, dl, foundation, ml, practice, roadmap, settings)
// are absent too, since they are duplicates of the pages they point at.
const SITEMAP_ROUTES = [
  ["/", "1.0"],
  ["/round1/", "0.9"],
  ["/round2/", "0.9"],
  ["/camp/", "0.9"],
  ["/advanced/", "0.8"],
  ["/problems/", "0.8"],
  ["/resources/", "0.6"],
  ["/official/", "0.6"],
  ["/glossary/", "0.5"],
  ["/about/", "0.5"],
  ["/contact/", "0.4"]
];

function writeSitemap(modules) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const entries = SITEMAP_ROUTES.map(([route, priority]) => ({
    loc: `${ORIGIN}${route}`,
    priority,
  }));

  modules.forEach((module) => {
    entries.push({ loc: `${ORIGIN}/module/?id=${encodeURIComponent(module.id)}`, priority: "0.7" });
  });

  // Theory problems live in a hand-maintained file, so read the ids from it
  // rather than duplicating the list here.
  const theorySource = fs.readFileSync(path.join(repoRoot, "content/theory.js"), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(theorySource, sandbox, { filename: "content/theory.js" });
  (sandbox.window.AIO_THEORY?.problems || []).forEach((problem) => {
    entries.push({ loc: `${ORIGIN}/theory/?id=${encodeURIComponent(problem.id)}`, priority: "0.5" });
  });

  const body = entries
    .map(
      (entry) =>
        `  <url>\n    <loc>${entry.loc}</loc>\n` +
        `    <lastmod>${lastmod}</lastmod>\n    <priority>${entry.priority}</priority>\n  </url>`,
    )
    .join("\n");

  fs.writeFileSync(
    path.join(repoRoot, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
  );

  fs.writeFileSync(
    path.join(repoRoot, "robots.txt"),
    [
      "User-agent: *",
      "Allow: /",
      "",
      "# The dashboard, planner, editor, search and mock pages carry a noindex",
      "# meta tag rather than a Disallow. Blocking them here would stop crawlers",
      "# fetching the page, so they would never see the noindex and could still",
      "# list the bare URL.",
      "",
      `Sitemap: ${ORIGIN}/sitemap.xml`,
      ""
    ].join("\n"),
  );

  console.log(`Wrote sitemap.xml (${entries.length} URLs) and robots.txt for ${ORIGIN}.`);
}

function build() {
  const idByFilename = new Map();
  const filesByStage = new Map();

  STAGES.forEach((stage) => {
    const files = fs
      .readdirSync(path.join(repoRoot, stage.dir))
      .filter((file) => file.endsWith(".md"))
      .sort((a, b) => {
        const rank = (name) => parseFloat(name.split("-")[0].split(".")[1]);
        return rank(a) - rank(b);
      });
    filesByStage.set(stage.id, files);
    files.forEach((file) => idByFilename.set(file, moduleIdFor(file)));
  });

  const context = { idByFilename };
  const modules = [];
  const lessons = {};

  STAGES.forEach((stage) => {
    filesByStage.get(stage.id).forEach((file) => {
      const parsed = parseModule(stage, file, context);
      modules.push(parsed.module);
      lessons[parsed.module.id] = parsed.lesson;
    });
  });

  // Prerequisite ids are slugs; the UI shows titles, so resolve them once here
  // rather than making every renderer carry the whole catalog.
  const titleById = new Map(modules.map((module) => [module.id, module.title]));
  modules.forEach((module) => {
    module.prerequisiteTitles = module.prerequisites.map((id) => titleById.get(id) || id);
  });

  // Every module must be placed in exactly one chapter.
  const placed = new Set();
  STAGES.forEach((stage) => {
    CHAPTERS[stage.id].forEach((chapter) => {
      chapter.items.forEach((id) => {
        if (placed.has(id)) throw new Error(`Module ${id} appears in two chapters`);
        placed.add(id);
      });
    });
  });
  modules.forEach((module) => {
    if (!placed.has(module.id)) throw new Error(`Module ${module.id} is not in any chapter`);
    const stageChapters = CHAPTERS[module.section];
    if (!stageChapters.some((chapter) => chapter.items.includes(module.id))) {
      throw new Error(`Module ${module.id} is filed under the wrong stage's chapters`);
    }
  });
  placed.forEach((id) => {
    if (!modules.some((module) => module.id === id)) {
      throw new Error(`Chapter references a module that does not exist: ${id}`);
    }
  });

  const sectionOrdering = {};
  STAGES.forEach((stage) => {
    sectionOrdering[stage.id] = {
      label: stage.label,
      seoTitle: stage.seoTitle,
      description: stage.description,
      path: stage.dir,
      route: stage.route,
      chapters: CHAPTERS[stage.id],
    };
  });

  fs.writeFileSync(
    path.join(repoRoot, "content/ordering.js"),
    banner(`  const SECTION_ORDERING = ${JSON.stringify(sectionOrdering, null, 2).replace(/^/gm, "  ").trim()};

  const sectionIds = Object.keys(SECTION_ORDERING);
  const moduleIdToSectionMap = {};
  const moduleIdToURLMap = {};

  sectionIds.forEach((sectionId) => {
    SECTION_ORDERING[sectionId].chapters.forEach((chapter) => {
      chapter.items.forEach((moduleId) => {
        moduleIdToSectionMap[moduleId] = sectionId;
        moduleIdToURLMap[moduleId] = \`/module/?id=\${moduleId}\`;
      });
    });
  });

  window.AIO_ORDERING = {
    sections: sectionIds,
    sectionOrdering: SECTION_ORDERING,
    moduleIdToSectionMap,
    moduleIdToURLMap,
  };`),
  );

  // Order the catalog the way the stage pages read it: chapter by chapter.
  const moduleById = new Map(modules.map((module) => [module.id, module]));
  const orderedModules = STAGES.flatMap((stage) =>
    CHAPTERS[stage.id].flatMap((chapter) => chapter.items.map((id) => moduleById.get(id))),
  );

  fs.writeFileSync(
    path.join(repoRoot, "content/catalog.js"),
    banner(`  const modules = ${JSON.stringify(orderedModules, null, 2).replace(/^/gm, "  ").trim()};

  window.AIO_CONTENT = { modules };`),
  );

  // The resources table at the top of each module, the way usaco.guide opens
  // a module. content/resources.json is hand-maintained, keyed by module id.
  const resources = JSON.parse(fs.readFileSync(path.join(repoRoot, "content/resources.json"), "utf8"));
  Object.entries(resources).forEach(([moduleId, list]) => {
    if (!moduleById.has(moduleId)) throw new Error(`content/resources.json: no module named ${moduleId}`);
    list.forEach((resource, index) => {
      const where = `content/resources.json: ${moduleId}[${index}]`;
      if (!resource.title || !resource.url) throw new Error(`${where} needs a title and a url`);
      if (!/^(https?:\/\/|\/)/.test(resource.url)) throw new Error(`${where} has an invalid url ${resource.url}`);
    });
  });

  // A reader's status is stored per resource. Most URLs are unique, so the URL
  // is the key; one shared by several entries (a book linked once per chapter)
  // gets its title appended so ticking chapter 3 does not tick chapter 8.
  const urlCount = new Map();
  Object.values(resources).flat().forEach((resource) => {
    urlCount.set(resource.url, (urlCount.get(resource.url) || 0) + 1);
  });
  const keyed = (list) =>
    list.map((resource) => ({
      ...resource,
      key: urlCount.get(resource.url) > 1 ? `${resource.url}#${resource.title}` : resource.url,
    }));

  const orderedLessons = {};
  orderedModules.forEach((module) => {
    orderedLessons[module.id] = { ...lessons[module.id], resources: keyed(resources[module.id] || []) };
  });

  fs.writeFileSync(
    path.join(repoRoot, "content/lessons.js"),
    banner(`  const lessons = ${JSON.stringify(orderedLessons, null, 2).replace(/^/gm, "  ").trim()};

  window.AIO_LESSONS = { lessons };`),
  );

  writeSitemap(modules);

  const blockCount = Object.values(lessons).reduce(
    (sum, lesson) => sum + lesson.sections.reduce((inner, section) => inner + section.blocks.length, 0),
    0,
  );
  console.log(
    `Built ${modules.length} modules across ${STAGES.length} stages ` +
      `(${Object.values(CHAPTERS).flat().length} chapters, ${blockCount} lesson blocks).`,
  );
}

build();
