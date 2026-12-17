(function () {
  const STATUS_LABELS = {
    "not-started": "Not Started",
    "in-progress": "In Progress",
    complete: "Completed",
    skipped: "Skipped",
  };

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function slugify(value) {
    return (
      String(value ?? "")
        .toLowerCase()
        .replace(/&/g, " and ")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "section"
    );
  }

  /* ---------------------------- inline markdown ---------------------------- */

  // Lesson text comes straight from the Markdown modules, so it carries inline
  // math and a small amount of inline markup. Everything is escaped first and
  // the markup is re-introduced afterwards, so content can never inject HTML.
  //
  // Math is emitted as a placeholder span carrying the TeX in a data attribute
  // rather than being typeset here: KaTeX loads with `defer`, so it is usually
  // not available at render time. app.js typesets these once it is.
  function mathSpan(tex) {
    return `<span class="reader-math-inline" data-tex="${escapeHtml(tex)}"><code>${escapeHtml(tex)}</code></span>`;
  }

  // A `$` preceded by a backslash is a literal dollar sign, not a delimiter.
  function findClosingDollar(source, from) {
    for (let i = from; i < source.length; i += 1) {
      if (source[i] !== "$") continue;
      if (i > 0 && source[i - 1] === "\\") continue;
      return i;
    }
    return -1;
  }

  const INLINE_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

  function inlineMarkup(text, root) {
    return escapeHtml(text)
      .replaceAll("\\$", "$")
      .replace(INLINE_LINK, (match, label, href) => {
        const internal = href.startsWith("/");
        const target = internal ? `${root || ""}${href.slice(1)}` : href;
        const attrs = internal ? "" : ' target="_blank" rel="noopener"';
        return `<a href="${target}"${attrs}>${label}</a>`;
      })
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
  }

  // Math and code spans are lifted out behind placeholders before emphasis is
  // applied, then put back afterwards. Doing it the other way round breaks the
  // common case where emphasis wraps a formula or an identifier — the two `**`
  // markers of "**`axis` is the axis that disappears.**" would land in separate
  // segments and never pair up.
  const MATH_TOKEN = "␟";
  const CODE_TOKEN = "␞";
  const TOKEN_PATTERN = new RegExp(`[${MATH_TOKEN}${CODE_TOKEN}](\\d+)[${MATH_TOKEN}${CODE_TOKEN}]`, "g");

  function extractMath(source, formulas) {
    let stripped = "";
    let cursor = 0;
    while (cursor < source.length) {
      const open = findClosingDollar(source, cursor);
      const close = open === -1 ? -1 : findClosingDollar(source, open + 1);
      if (open === -1 || close === -1) {
        stripped += source.slice(cursor);
        break;
      }
      stripped += `${source.slice(cursor, open)}${MATH_TOKEN}${formulas.length}${MATH_TOKEN}`;
      formulas.push({ math: source.slice(open + 1, close) });
      cursor = close + 1;
    }
    return stripped;
  }

  function inline(text, root) {
    const spans = [];
    // Strip any stray placeholder characters so content cannot forge a token.
    const source = String(text ?? "")
      .replaceAll(MATH_TOKEN, "")
      .replaceAll(CODE_TOKEN, "");

    const stripped = source
      .split("`")
      .map((part, index) => {
        if (index % 2 === 0) return extractMath(part, spans);
        spans.push({ code: part });
        return `${CODE_TOKEN}${spans.length - 1}${CODE_TOKEN}`;
      })
      .join("");

    return inlineMarkup(stripped, root).replace(TOKEN_PATTERN, (match, index) => {
      const span = spans[Number(index)];
      return span.code === undefined ? mathSpan(span.math) : `<code>${escapeHtml(span.code)}</code>`;
    });
  }

  /* ------------------------------ lesson blocks ---------------------------- */

  function resolveAssetPath(src, root) {
    const raw = String(src || "");
    if (/^(https?:|mailto:|data:)/.test(raw)) return raw;
    if (raw.startsWith("/")) return `${root || ""}${raw.slice(1)}`;
    return `${root || ""}${raw}`;
  }

  function renderImageBlock(image, root) {
    if (!image || !image.src) return "";
    const src = resolveAssetPath(image.src, root);
    const alt = image.alt || "Module diagram";
    return `
      <figure class="reader-figure">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy" />
        ${image.alt ? `<figcaption>${escapeHtml(image.alt)}</figcaption>` : ""}
      </figure>
    `;
  }

  function renderTable(table, root) {
    const head = Array.isArray(table.head) ? table.head : [];
    const rows = Array.isArray(table.rows) ? table.rows : [];
    return `
      <div class="reader-table-wrap">
        <table class="reader-table">
          ${head.length ? `<thead><tr>${head.map((cell) => `<th>${inline(cell, root)}</th>`).join("")}</tr></thead>` : ""}
          <tbody>
            ${rows
              .map((row) => `<tr>${row.map((cell) => `<td>${inline(cell, root)}</td>`).join("")}</tr>`)
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderBlocks(blocks, root, options = {}) {
    if (!Array.isArray(blocks)) return "";
    return blocks
      .map((block, index) => {
        if (!block) return "";
        if (block.p) return `<p>${inline(block.p, root)}</p>`;
        if (block.tex) {
          return `<div class="reader-math-display" data-tex="${escapeHtml(block.tex)}"><code>${escapeHtml(block.tex)}</code></div>`;
        }
        if (block.heading) {
          const tag = block.level === 4 ? "h4" : "h3";
          const headingId = options.headingPrefix
            ? `${options.headingPrefix}-${index}-${slugify(block.heading)}`
            : slugify(block.heading);
          return `<${tag} class="reader-subhead" id="${escapeHtml(headingId)}">${inline(block.heading, root)}</${tag}>`;
        }
        if (Array.isArray(block.list)) {
          return `<ul class="reader-block-list">${block.list.map((item) => `<li>${inline(item, root)}</li>`).join("")}</ul>`;
        }
        if (Array.isArray(block.olist)) {
          return `<ol class="reader-block-list">${block.olist.map((item) => `<li>${inline(item, root)}</li>`).join("")}</ol>`;
        }
        if (block.table) return renderTable(block.table, root);
        if (block.image) return renderImageBlock(block.image, root);
        if (Array.isArray(block.quote)) {
          return `<blockquote class="reader-quote">${block.quote.map((line) => `<p>${inline(line, root)}</p>`).join("")}</blockquote>`;
        }
        if (block.code) return renderCodeBlock(block.code);
        if (block.problem) {
          const problem = options.problemLookup && options.problemLookup.get(block.problem);
          if (!problem) return "";
          return renderProblemBanner(
            problem,
            root,
            "Focus Problem - try your best to solve it before looking at the solution.",
          );
        }
        if (block.details) {
          return `
            <details class="reader-answer">
              <summary>${escapeHtml(block.details.summary || "Answer")}</summary>
              <div class="reader-answer-body">${renderBlocks(block.details.blocks, root)}</div>
            </details>
          `;
        }
        return "";
      })
      .join("");
  }

  function statusOptions(current) {
    return Object.entries(STATUS_LABELS)
      .map(([value, label]) => `<option value="${value}" ${current === value ? "selected" : ""}>${label}</option>`)
      .join("");
  }

  function renderFilterChips(ordering, activeFilter) {
    const allChip = `<button class="filter-chip ${activeFilter === "all" ? "active" : ""}" type="button" data-filter="all">All</button>`;
    const sectionChips = ordering.sections
      .map((sectionId) => {
        const label = ordering.sectionOrdering[sectionId].label;
        const active = activeFilter === sectionId ? "active" : "";
        return `<button class="filter-chip ${active}" type="button" data-filter="${escapeHtml(sectionId)}">${escapeHtml(label)}</button>`;
      })
      .join("");

    return allChip + sectionChips;
  }

  function renderSearchFilters(activeFilter) {
    const types = [
      ["all", "All"],
      ["module", "Modules"],
      ["lesson", "Lessons"],
      ["problem", "Problems"],
      ["resource", "Resources"],
    ];
    return types
      .map(
        ([value, label]) =>
          `<button class="filter-chip ${activeFilter === value ? "active" : ""}" type="button" data-search-filter="${escapeHtml(
            value,
          )}">${escapeHtml(label)}</button>`,
      )
      .join("");
  }

  function countStatuses(ids, statusMap) {
    const counts = {
      complete: 0,
      "in-progress": 0,
      skipped: 0,
      "not-started": 0,
      total: ids.length,
    };
    ids.forEach((id) => {
      const status = statusMap[id] || "not-started";
      counts[status] = (counts[status] || 0) + 1;
    });
    return counts;
  }

  function renderSectionProgress(sectionId, ordering, moduleLookup, problems, appState) {
    const section = ordering.sectionOrdering[sectionId];
    if (!section) return "";
    const moduleIds = section.chapters.flatMap((chapter) => chapter.items);
    const moduleSet = new Set(moduleIds);
    const problemIds = problems
      .filter((problem) => {
        const module = moduleLookup.get(problem.moduleId);
        return module && moduleSet.has(module.id);
      })
      .map((problem) => problem.id);

    return `
      <div class="stage-progress-card">
        ${renderStageMeter("Modules", countStatuses(moduleIds, appState.moduleStatus))}
        ${renderStageMeter("Practice problems", countStatuses(problemIds, appState.problemStatus))}
      </div>
    `;
  }

  function renderStageMeter(label, counts) {
    const percent = counts.total ? Math.round((counts.complete / counts.total) * 100) : 0;
    const detail = [
      ["in-progress", "in progress"],
      ["skipped", "skipped"],
    ]
      .filter(([status]) => counts[status])
      .map(([status, text]) => `<span class="stage-dot ${status}">${escapeHtml(counts[status])} ${text}</span>`)
      .join("");
    return `
      <div class="stage-meter">
        <div class="stage-meter-head">
          <span>${escapeHtml(label)}</span>
          <b>${escapeHtml(counts.complete)} / ${escapeHtml(counts.total)} complete</b>
        </div>
        <div class="meter-track"><span class="meter-fill" style="width: ${escapeHtml(percent)}%"></span></div>
        ${detail ? `<div class="stage-meter-detail">${detail}</div>` : ""}
      </div>
    `;
  }

  // Each row of a section listing ends with a small drawing of the module's main
  // idea, from assets/module-illustrations/<module id>.svg. It is decorative (the
  // title stays the link's accessible name), and it removes itself if the module
  // has no drawing yet.
  function renderModuleIllustration(moduleId, root) {
    const src = `${root || ""}assets/module-illustrations/${encodeURIComponent(moduleId)}.svg`;
    return `
      <span class="topic-illustration" aria-hidden="true">
        <img src="${escapeHtml(src)}" alt="" width="96" height="64" loading="lazy" decoding="async" onerror="this.parentNode.remove()" />
      </span>
    `;
  }

  function renderSectionTimeline(sectionId, ordering, moduleLookup, appState, root = "") {
    const section = ordering.sectionOrdering[sectionId];
    if (!section) return "";

    return section.chapters
      .map((chapter, chapterIndex) => {
        const completeCount = chapter.items.filter((moduleId) => appState.moduleStatus[moduleId] === "complete").length;
        const chapterPercent = chapter.items.length ? Math.round((completeCount / chapter.items.length) * 100) : 0;
        const topics = chapter.items
          .map((moduleId, topicIndex) => {
            const module = moduleLookup.get(moduleId);
            const title = module ? module.title : moduleId;
            const summary = module ? module.summary : "";
            const href = `${root}module/?id=${encodeURIComponent(moduleId)}`;
            return `
              <li>
                <a class="topic-row" href="${escapeHtml(href)}" data-open-module="${escapeHtml(moduleId)}">
                  <span class="topic-index">${String(topicIndex + 1).padStart(2, "0")}</span>
                  <span class="topic-copy">
                    <strong>${escapeHtml(title)}</strong>
                    <em>${escapeHtml(summary)}</em>
                  </span>
                  ${renderModuleIllustration(moduleId, root)}
                </a>
              </li>
            `;
          })
          .join("");

        return `
          <article class="chapter-card">
            <header class="chapter-card-head">
              <div class="chapter-card-title">
                <h2>${escapeHtml(chapter.name)}</h2>
                ${chapter.description && !/ modules in this stage of the guide\.$/.test(chapter.description) ? `<p>${escapeHtml(chapter.description)}</p>` : ""}
              </div>
              <div class="chapter-meter" aria-label="${escapeHtml(completeCount)} of ${escapeHtml(chapter.items.length)} modules complete">
                <span><i style="width: ${escapeHtml(chapterPercent)}%"></i></span>
                <b>${escapeHtml(completeCount)}/${escapeHtml(chapter.items.length)}</b>
              </div>
            </header>
            <ol class="chapter-topics">${topics}</ol>
          </article>
        `;
      })
      .join("");
  }

  function renderModuleCard(module, sectionLabel, appState) {
    const prerequisiteNames = module.prerequisiteTitles || module.prerequisites;
    const prerequisites = prerequisiteNames.length
      ? `<p class="module-prereq">Prereq: ${prerequisiteNames.map(escapeHtml).join(", ")}</p>`
      : `<p class="module-prereq">Prereq: Start here</p>`;

    return `
      <article class="module-card" data-category="${escapeHtml(module.section)}" data-module-id="${escapeHtml(module.id)}">
        <div class="card-topline">
          <span class="card-kicker">${escapeHtml(sectionLabel)} - ${escapeHtml(module.level)}</span>
        </div>
        <h3>${escapeHtml(module.title)}</h3>
        <p>${escapeHtml(module.summary)}</p>
        ${prerequisites}
        <div class="module-actions">
          <button class="complete-button" type="button" data-open-module="${escapeHtml(module.id)}">Open Module</button>
        </div>
      </article>
    `;
  }

  function dateKey(date) {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
  }

  function buildActivity(appState) {
    const activityLog = Array.isArray(appState.activityLog) ? appState.activityLog : [];
    const activityByDay = {};
    activityLog.forEach((entry) => {
      if (entry.type !== "problem" || entry.status !== "complete" || !entry.at) return;
      const date = new Date(entry.at);
      if (Number.isNaN(date.getTime())) return;
      const key = dateKey(date);
      activityByDay[key] = (activityByDay[key] || 0) + 1;
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setDate(today.getDate() - 363);
    const days = Array.from({ length: 364 }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      return date;
    });
    const monthLabels = days
      .filter((date, index) => index === 0 || date.getDate() === 1)
      .map((date) => date.toLocaleString("en-US", { month: "short" }))
      .join("</span><span>");
    const squares = days
      .map((date) => {
        const key = dateKey(date);
        const count = activityByDay[key] || 0;
        const level = Math.min(count, 4);
        return `<span class="activity-square level-${level}" title="${escapeHtml(key)}: ${escapeHtml(count)} problem${count === 1 ? "" : "s"} solved"></span>`;
      })
      .join("");

    let streak = 0;
    const cursor = new Date(today);
    while (activityByDay[dateKey(cursor)]) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    return { monthLabels, squares, streak };
  }

  function kpiTile(label, value, total, percent) {
    return `
      <article class="dashboard-card kpi-tile">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(value)}${total ? `<small>/ ${escapeHtml(total)}</small>` : ""}</strong>
        ${percent === null ? "" : `<div class="meter-track"><span class="meter-fill" style="width: ${escapeHtml(percent)}%"></span></div>`}
      </article>
    `;
  }

  function renderDashboard(stats, nextModules, appState, context) {
    const lastModule = context.moduleLookup.get(appState.lastModuleId);
    const continueModule = lastModule || nextModules[0] || context.moduleOrder[0];
    const activity = buildActivity(appState);
    const modulePercent = stats.modules.total ? Math.round((stats.modules.complete / stats.modules.total) * 100) : 0;
    const problemPercent = stats.problems.total ? Math.round((stats.problems.complete / stats.problems.total) * 100) : 0;

    return `
      <section class="dash-hero">
        <div>
          <h1>${lastModule ? "Welcome back" : "Start here"}</h1>
          <p>${lastModule ? `Your last opened module is "${escapeHtml(continueModule.title)}".` : `The guide begins with "${escapeHtml(continueModule.title)}".`}</p>
        </div>
        <button class="dashboard-continue" type="button" data-open-module="${escapeHtml(continueModule.id)}">
          ${lastModule ? "Continue learning" : "Start learning"}
        </button>
      </section>
      <div class="kpi-grid">
        ${kpiTile("Modules completed", stats.modules.complete, stats.modules.total, modulePercent)}
        ${kpiTile("Problems completed", stats.problems.complete, stats.problems.total, problemPercent)}
        ${kpiTile("Day streak", activity.streak, "", null)}
      </div>
      <article class="dashboard-card activity-card">
        <div class="activity-head">
          <h2>Activity</h2>
          <div class="activity-legend" aria-hidden="true">
            <span>Less</span>
            <i class="activity-square level-0"></i>
            <i class="activity-square level-1"></i>
            <i class="activity-square level-2"></i>
            <i class="activity-square level-3"></i>
            <i class="activity-square level-4"></i>
            <span>More</span>
          </div>
        </div>
        <div class="activity-scroll">
          <div class="activity-months"><span>${activity.monthLabels}</span></div>
          <div class="activity-heatmap" aria-label="Problems solved by day">${activity.squares}</div>
        </div>
      </article>
    `;
  }

  function renderSectionBody(body) {
    const paragraphs = Array.isArray(body) ? body : [body];
    return paragraphs
      .filter((paragraph) => paragraph)
      .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
      .join("");
  }

  function renderSectionList(items, className, ordered = false, label = "") {
    if (!Array.isArray(items) || !items.length) return "";
    const tag = ordered ? "ol" : "ul";
    const list = `
      <${tag} class="${className}">
        ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </${tag}>
    `;
    if (!label) return list;
    return `
      <div class="reader-subblock">
        <h3>${escapeHtml(label)}</h3>
        ${list}
      </div>
    `;
  }

  const PY_KEYWORDS = new Set(
    ("False None True and as assert async await break case class continue def del elif else except " +
      "finally for from global if import in is lambda match nonlocal not or pass raise return try while with yield").split(" ")
  );
  const PY_BUILTINS = new Set(
    ("abs all any bin bool bytes callable chr classmethod complex dict dir divmod enumerate eval filter float format " +
      "frozenset getattr hasattr hash hex id input int isinstance issubclass iter len list map max min next object oct " +
      "open ord pow print property range repr reversed round set setattr slice sorted staticmethod str sum super tuple " +
      "type vars zip self cls __init__ __name__ Exception ValueError TypeError KeyError IndexError AttributeError " +
      "ZeroDivisionError RuntimeError StopIteration NotImplementedError AssertionError").split(" ")
  );

  const PY_TOKEN_RE = new RegExp(
    [
      "(#[^\\n]*)",                                                            // 1 comment
      "((?:[rRbBuUfF]{1,2})?(?:\"\"\"[\\s\\S]*?(?:\"\"\"|$)|'''[\\s\\S]*?(?:'''|$)|\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'))", // 2 string
      "(@[A-Za-z_][\\w.]*)",                                                   // 3 decorator
      "(\\d[\\d_]*(?:\\.[\\d_]*)?(?:[eE][+-]?\\d+)?[jJ]?|\\.\\d[\\d_]*(?:[eE][+-]?\\d+)?[jJ]?|0[xX][\\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+)", // 4 number
      "([A-Za-z_]\\w*)",                                                       // 5 identifier
      "([+\\-*/%=<>!&|^~:@]+)",                                                // 6 operator
    ].join("|"),
    "g"
  );

  function token(kind, text) {
    return text.split("\n").map(line => `<span class="tok-${kind}">${escapeHtml(line)}</span>`).join("\n");
  }

  function highlightPython(code) {
    let html = "";
    let last = 0;
    let prevWord = "";
    PY_TOKEN_RE.lastIndex = 0;
    let match;
    while ((match = PY_TOKEN_RE.exec(code))) {
      if (match.index > last) {
        const gap = code.slice(last, match.index);
        html += escapeHtml(gap);
        if (gap.trim()) prevWord = "";
      }
      const [text, comment, str, dec, num, word] = match;
      if (comment !== undefined) {
        html += token("com", text);
      } else if (str !== undefined) {
        html += token("str", text);
      } else if (dec !== undefined) {
        html += token("dec", text);
      } else if (num !== undefined) {
        html += token("num", text);
      } else if (word !== undefined) {
        if (PY_KEYWORDS.has(word)) html += token("kw", word);
        else if (prevWord === "def" || prevWord === "class") html += token("def", word);
        else if (PY_BUILTINS.has(word)) html += token("blt", word);
        else if (code[PY_TOKEN_RE.lastIndex] === "(") html += token("fn", word);
        else html += escapeHtml(word);
        prevWord = word;
      } else {
        html += token("op", text);
        prevWord = "";
      }
      if (word === undefined) prevWord = "";
      last = PY_TOKEN_RE.lastIndex;
    }
    html += escapeHtml(code.slice(last));
    return html;
  }


  function renderCodeBlock(code) {
    if (!code) return "";
    const language = typeof code === "object" ? code.language || "pseudocode" : "pseudocode";
    const rawLines = typeof code === "object" && Array.isArray(code.lines) ? code.lines : String(code.body || code).split("\n");
    const coloredLines = /^(python|py|python3)$/i.test(language) ? highlightPython(rawLines.join("\n")).split("\n") : rawLines.map(line => escapeHtml(line));
    return `
      <div class="reader-code-block">
        <div class="reader-code-title">
          <span>${escapeHtml(language)}</span>
          <button class="reader-code-copy" type="button" data-copy-code>Copy</button>
        </div>
        <pre>${rawLines
          .map((line, index) => `<span><b>${escapeHtml(index + 1)}</b><code>${coloredLines[index] || " "}</code></span>`)
          .join("")}</pre>
      </div>
    `;
  }

  function renderMathBlock(math) {
    if (!Array.isArray(math) || !math.length) return "";
    const blocks = math
      .map((entry) => {
        const note = entry && entry.note ? `<p class="reader-math-note">${escapeHtml(entry.note)}</p>` : "";
        const tex = entry && entry.tex
          ? `<div class="reader-math-display" data-tex="${escapeHtml(entry.tex)}"><code>${escapeHtml(entry.tex)}</code></div>`
          : "";
        return note + tex;
      })
      .join("");
    return `<div class="reader-math">${blocks}</div>`;
  }

  function renderFocusProblem(problemId, problemLookup) {
    if (!problemId) return "";
    const problem = problemLookup.get(problemId);
    if (!problem) return "";
    return `
      <button class="reader-focus-card" type="button" data-focus-problem="${escapeHtml(problem.id)}">
        <span class="reader-focus-copy">
          <small>Focus problem · ${escapeHtml(problem.source)} · ${escapeHtml(problem.difficulty)}</small>
          <strong>${escapeHtml(problem.title)}</strong>
          <em>${escapeHtml(problem.prompt)}</em>
        </span>
        <span class="reader-focus-open" aria-hidden="true">Open →</span>
      </button>
    `;
  }

  /**
   * A problem rendered as a banner in the reader body rather than as a card in
   * the problem grid: an orange rule, the title with an open icon, source and
   * difficulty beneath, and one italic line saying what it is.
   */
  function renderProblemBanner(problem, root, note) {
    const isInternalLink = Boolean(problem.url) && problem.url.startsWith("/");
    const href = isInternalLink ? `${root || ""}${problem.url.slice(1)}` : problem.url || "#";
    const external = Boolean(problem.url) && !isInternalLink;
    return `
      <a class="reader-example-card" href="${escapeHtml(href)}"${
        external ? ' target="_blank" rel="noopener"' : ""
      }>
        <span class="reader-example-head">
          <strong>
            ${escapeHtml(problem.title)}
            <svg class="reader-example-open" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 4h6v6" />
              <path d="M20 4 11 13" />
              <path d="M18 14v5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 19V8a1.5 1.5 0 0 1 1.5-1.5H10" />
            </svg>
          </strong>
          <small>${escapeHtml(problem.source)} - ${escapeHtml(problem.difficulty)}</small>
        </span>
        <span class="reader-example-foot">${escapeHtml(note)}</span>
      </a>
    `;
  }

  // The module's Example problem (its Tour). Modules without an
  // Example-difficulty problem render nothing.
  function renderExampleProblem(moduleId, problems, root) {
    const problem = problems.find(
      (entry) => entry.moduleId === moduleId && entry.difficulty === "Example",
    );
    if (!problem) return "";
    return renderProblemBanner(
      problem,
      root,
      "Example Problem - the ideas in this module, implemented and run, with the output of every line.",
    );
  }

  function renderSectionLinks(links, root) {
    if (!Array.isArray(links) || !links.length) return "";
    const items = links
      .map((link) => {
        const isModule = Boolean(link.module);
        const href = isModule ? `${root || ""}module/?id=${encodeURIComponent(link.module)}` : link.href;
        const attrs = isModule
          ? `href="${escapeHtml(href)}" data-open-module="${escapeHtml(link.module)}"`
          : `href="${escapeHtml(href)}" target="_blank" rel="noopener"`;
        return `<li><a ${attrs}>${escapeHtml(link.label)}</a>${link.note ? ` <small>${escapeHtml(link.note)}</small>` : ""}</li>`;
      })
      .join("");
    return `<ul class="reader-link-list">${items}</ul>`;
  }

  // Mirrors DIFFICULTY_ORDER in app.js. Anything unrecognised sorts last rather
  // than jumping to the front on an index of -1.
  const DIFFICULTY_ORDER = ["Example", "Easy", "Medium", "Hard", "Very Hard", "Mixed"];
  function difficultyRank(difficulty) {
    const index = DIFFICULTY_ORDER.indexOf(difficulty);
    return index === -1 ? DIFFICULTY_ORDER.length : index;
  }

  function renderSimilarProblems(problemIds, problemLookup, root) {
    if (!Array.isArray(problemIds) || !problemIds.length) return "";
    const cards = problemIds
      .map((problemId) => problemLookup.get(problemId))
      .filter(Boolean)
      // Easiest first. Array.prototype.sort is stable, so problems sharing a
      // difficulty keep the order the lesson author listed them in.
      .sort((a, b) => difficultyRank(a.difficulty) - difficultyRank(b.difficulty))
      .map((problem) => {
        const isInternalLink = Boolean(problem.url) && problem.url.startsWith("/");
        const href = isInternalLink ? `${root || ""}${problem.url.slice(1)}` : problem.url || "#";
        const difficultyClass = `difficulty-${escapeHtml(String(problem.difficulty).toLowerCase().replace(/\s+/g, "-"))}`;
        return `
          <a class="reader-focus-card reader-similar-card" href="${escapeHtml(href)}">
            <span class="reader-focus-copy">
              <small>${escapeHtml(problem.source)} · opens in the code editor</small>
              <strong>${escapeHtml(problem.title)}</strong>
            </span>
            <span class="problem-chip ${difficultyClass}">${escapeHtml(problem.difficulty)}</span>
          </a>
        `;
      })
      .join("");
    return `<div class="reader-similar-stack">${cards}</div>`;
  }

  // The module's slice of the problemset, as the stacked cards the reader used
  // for problem lists before the usaco.guide reformat. There is deliberately no
  // status control -- tracking lives on the dashboard, not here.
  function renderModuleProblems(moduleId, problems, root) {
    const mine = problems
      // The Example problem has its own banner higher up the page.
      .filter((problem) => problem.moduleId === moduleId && problem.difficulty !== "Example")
      .sort((a, b) => {
        const setA = a.tags.includes("Problem Set") ? 0 : 1;
        const setB = b.tags.includes("Problem Set") ? 0 : 1;
        return setA - setB || difficultyRank(a.difficulty) - difficultyRank(b.difficulty);
      });
    if (!mine.length) {
      return `
        <p class="reader-problems-empty">
          No problems for this module yet.
          <a href="${escapeHtml(`${root || ""}problems/`)}">Browse the full problemset →</a>
        </p>
      `;
    }
    const cards = mine
      .map((problem) => {
        const isInternalLink = Boolean(problem.url) && problem.url.startsWith("/");
        const href = isInternalLink ? `${root || ""}${problem.url.slice(1)}` : problem.url || "#";
        const external = Boolean(problem.url) && !isInternalLink;
        const difficultyClass = `difficulty-${escapeHtml(String(problem.difficulty).toLowerCase().replace(/\s+/g, "-"))}`;
        const type = problem.tags.includes("Theory") ? "Theory" : "Coding";
        return `
          <a class="reader-focus-card reader-similar-card" href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noopener"' : ""}>
            <span class="reader-focus-copy">
              <small>${escapeHtml(type)}</small>
              <strong>${escapeHtml(problem.title)}</strong>
            </span>
            <span class="problem-chip ${difficultyClass}">${escapeHtml(problem.difficulty)}</span>
          </a>
        `;
      })
      .join("");
    return `<div class="reader-similar-stack">${cards}</div>`;
  }

  // The resources table at the top of a module, built the way usaco.guide
  // builds its own: a status square, the source, the title, a short note, and
  // a menu with a permalink.
  const RESOURCE_STATUS_ORDER = ["not-started", "reading", "practicing", "complete", "skipped", "reviewing", "ignored"];
  const RESOURCE_STATUS_LABELS = {
    "not-started": "Not Started",
    reading: "Reading",
    practicing: "Practicing",
    complete: "Complete",
    skipped: "Skipped",
    reviewing: "Reviewing",
    ignored: "Ignored",
  };
  // Heroicons (20px, solid), the set usaco.guide draws these with.
  const RESOURCE_STATUS_ICONS = {
    "not-started": "",
    reading:
      '<path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z"/>',
    practicing:
      '<path d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z"/>',
    complete:
      '<path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>',
    skipped:
      '<path fill-rule="evenodd" d="M10.293 15.707a1 1 0 010-1.414L14.586 10l-4.293-4.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z" clip-rule="evenodd"/><path fill-rule="evenodd" d="M4.293 15.707a1 1 0 010-1.414L8.586 10 4.293 5.707a1 1 0 011.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z" clip-rule="evenodd"/>',
    reviewing:
      '<path fill-rule="evenodd" d="M15.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 010 1.414zm-6 0a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 011.414 1.414L5.414 10l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd"/>',
    ignored:
      '<path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>',
  };
  // Full names behind the short source labels, shown on hover.
  const RESOURCE_SOURCE_NAMES = {
    ISL: "An Introduction to Statistical Learning (James, Witten, Hastie and Tibshirani)",
    ESL: "The Elements of Statistical Learning (Hastie, Tibshirani and Friedman)",
    D2L: "Dive into Deep Learning (Zhang, Lipton, Li and Smola)",
    DLBook: "Deep Learning (Goodfellow, Bengio and Courville)",
    BV: "Convex Optimization (Boyd and Vandenberghe)",
    UML: "Understanding Machine Learning (Shalev-Shwartz and Ben-David)",
    FML: "Foundations of Machine Learning (Mohri, Rostamizadeh and Talwalkar)",
    CS229: "Stanford CS229: Machine Learning",
    CS231n: "Stanford CS231n: Deep Learning for Computer Vision",
    CS224N: "Stanford CS224N: Natural Language Processing with Deep Learning",
    CS221: "Stanford CS221: Artificial Intelligence",
    "MIT OCW": "MIT OpenCourseWare",
    "Lil'Log": "Lilian Weng's blog",
    colah: "Christopher Olah's blog",
    JCP: "Journal of Computational Physics",
    JMLR: "Journal of Machine Learning Research",
    SODA: "ACM-SIAM Symposium on Discrete Algorithms",
  };

  function resourceStatusIcon(status, className) {
    return `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">${RESOURCE_STATUS_ICONS[status] || ""}</svg>`;
  }

  function renderModuleResources(resources, appState, root) {
    const list = (resources || []).filter((resource) => resource && resource.url);
    if (!list.length) return "";
    const statuses = (appState && appState.resourceStatus) || {};
    const rows = list
      .map((resource) => {
        const key = resource.key || resource.url;
        const status = RESOURCE_STATUS_LABELS[statuses[key]] ? statuses[key] : "not-started";
        const internal = resource.url.startsWith("/");
        const href = internal ? `${root || ""}${resource.url.slice(1)}` : resource.url;
        const fullName = RESOURCE_SOURCE_NAMES[resource.source];
        const source = fullName
          ? `<span class="ures-abbr" tabindex="0" data-tip="${escapeHtml(fullName)}">${escapeHtml(resource.source)}</span>`
          : escapeHtml(resource.source || "");
        const star = resource.starred
          ? '<svg class="ures-star" fill="currentColor" viewBox="0 0 20 20" role="img" aria-label="Recommended"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>'
          : "";
        return `
          <tr id="resource-${escapeHtml(encodeURIComponent(key))}">
            <td class="ures-status">
              <div class="ures-check-wrap">
                <button class="ures-check is-${status}" type="button" aria-haspopup="listbox" aria-expanded="false"
                  data-resource-status="${escapeHtml(key)}" data-current="${status}"
                  aria-label="${escapeHtml(`${resource.title}: ${RESOURCE_STATUS_LABELS[status]}`)}"></button>
              </div>
            </td>
            <td class="ures-source">${source}</td>
            <td class="ures-title">
              <div class="ures-title-row">${star}<a class="${star ? "is-starred" : ""}" href="${escapeHtml(href)}"${internal ? "" : ' target="_blank" rel="nofollow noopener noreferrer"'}>${escapeHtml(resource.title)}</a></div>
            </td>
            <td class="ures-note">${resource.note ? `<p>${escapeHtml(resource.note)}</p>` : ""}</td>
            <td class="ures-more">
              <button class="ures-more-button" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="More options"
                data-resource-menu="${escapeHtml(encodeURIComponent(key))}">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"/></svg>
              </button>
            </td>
          </tr>`;
      })
      .join("");
    return `
      <div class="ures" id="lesson-resources">
        <div class="ures-scroll">
          <div class="ures-box">
            <table class="ures-table">
              <thead><tr><th colspan="5">Resources</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  // The status list usaco.guide opens under a resource's square. One copy is
  // moved to whichever square is open.
  function renderResourceStatusMenu() {
    const options = RESOURCE_STATUS_ORDER.map(
      (status) => `
        <li role="option" aria-selected="false" data-resource-status-option="${status}">
          <span class="ures-option-label">${RESOURCE_STATUS_LABELS[status]}</span>
          <span class="ures-option-icon is-${status}">${resourceStatusIcon(status, "")}</span>
        </li>`,
    ).join("");
    return `<div class="ures-pop ures-status-pop" hidden><ul role="listbox" tabindex="-1" aria-label="Resource status">${options}</ul><span class="ures-pop-arrow" aria-hidden="true"></span></div>`;
  }

  function renderResourceMoreMenu() {
    return `<div class="ures-pop ures-more-pop" hidden role="menu"><button type="button" role="menuitem" data-resource-permalink>Copy Permalink</button><span class="ures-pop-arrow" aria-hidden="true"></span></div>`;
  }

  function renderLessonSection(section, problemLookup, root) {
    const anchor = `lesson-${escapeHtml(section.id)}`;
    const headingPrefix = `lesson-${slugify(section.id)}`;
    // The lead-in carries no title: its prose runs straight under the module
    // heading rather than under a heading of its own.
    const label = section.title
      ? `<h2 class="reader-section-label">${inline(section.title, root)}<a class="reader-anchor" href="#${anchor}" aria-label="Link to ${escapeHtml(section.title.replace(/[$\\]/g, ""))}">#</a></h2>`
      : "";
    return `
      <section class="reader-section reader-notebook-cell" id="${anchor}">
        ${label}
        ${renderBlocks(section.blocks, root, { headingPrefix, problemLookup })}
        ${renderSectionBody(section.body)}
        ${renderSectionList(section.keyIdeas, "reader-key-list", false, "Key ideas")}
        ${renderSectionList(section.steps, "reader-steps", true, "Steps")}
        ${section.note ? `<div class="reader-callout">${escapeHtml(section.note)}</div>` : ""}
        ${renderSectionLinks(section.links, root)}
        ${renderMathBlock(section.math)}
        ${renderCodeBlock(section.code)}
        ${renderFocusProblem(section.focusProblem, problemLookup)}
        ${renderSimilarProblems(section.problems, problemLookup, root)}
      </section>
    `;
  }

  function renderModuleReader(module, lesson, context) {
    const problemLookup = new Map(context.problems.map((problem) => [problem.id, problem]));
    const section = context.ordering.sectionOrdering[module.section];
    const stageModules = section.chapters.flatMap((chapter) => chapter.items);
    const moduleIndex = stageModules.indexOf(module.id);
    const currentStatus = context.appState.moduleStatus[module.id] || "not-started";
    // The button shows its status with the resource table's icons, the way
    // usaco.guide's does.
    const statusIcon = { "in-progress": "reading", complete: "complete", skipped: "skipped" }[currentStatus];
    const moduleStatusControl = `
        <label class="reader-head-status">
          <span class="sr-only">Module Status</span>
          ${statusIcon ? `<span class="ures-option-icon is-${statusIcon}">${resourceStatusIcon(statusIcon, "")}</span>` : ""}
          <select class="reader-status-select" data-module-status="${escapeHtml(module.id)}" aria-label="Module status for ${escapeHtml(module.title)}">
            ${statusOptions(currentStatus)}
          </select>
        </label>
      `;
    // Prerequisites are hoisted out of the section flow into a box directly
    // under the title, so the reader sees what it needs before the prose
    // starts rather than as body section two.
    const bodySections = lesson.sections.filter((entry) => entry.id !== "prerequisites");
    // The example banner sits straight after the lead-in, so a reader meets the
    // worked run-through before the reference sections rather than at the foot
    // of the page.
    const exampleCard = renderExampleProblem(module.id, context.problems, context.root);
    const sections = `${bodySections
      .map((section, index) =>
        renderLessonSection(section, problemLookup, context.root) + (index === 0 ? exampleCard : ""))
      .join("")}
      <section class="reader-section reader-notebook-cell reader-problems-section" id="lesson-problems">
        <h2>Problems<a class="reader-anchor" href="#lesson-problems" aria-label="Link to Problems">#</a></h2>
        ${renderModuleProblems(module.id, context.problems, context.root)}
      </section>`;
    // Built from the resolved prerequisite ids rather than the Markdown blocks,
    // so the box is always a row of titled links to real modules.
    const prerequisiteLinks = (module.prerequisites || [])
      .map((id) => {
        const target = context.moduleLookup.get(id);
        if (!target) return "";
        const href = `${context.root || ""}module/?id=${encodeURIComponent(id)}`;
        return `<li><a href="${escapeHtml(href)}" data-open-module="${escapeHtml(id)}">${escapeHtml(target.title)}</a></li>`;
      })
      .filter(Boolean)
      .join("");
    // The row above the title: level on the left where usaco.guide puts its
    // frequency dots, solved-count meter on the right.
    const moduleProblems = context.problems.filter((problem) => problem.moduleId === module.id);
    const solvedCount = moduleProblems.filter(
      (problem) => context.appState && context.appState.problemStatus[problem.id] === "complete",
    ).length;
    const solvedPct = moduleProblems.length ? Math.round((solvedCount / moduleProblems.length) * 100) : 0;
    const progressRow = `
      <div class="reader-progress-row">
        <span class="reader-level">${escapeHtml(module.level)}</span>
        ${
          moduleProblems.length
            ? `<span class="reader-progress">
                <span class="reader-progress-track"><span class="reader-progress-fill" style="width: ${solvedPct}%"></span></span>
                <span class="reader-progress-count">${escapeHtml(solvedCount)}/${escapeHtml(moduleProblems.length)}</span>
              </span>`
            : ""
        }
      </div>
    `;

    const prerequisites = prerequisiteLinks
      ? `
        <section class="reader-infocard" aria-labelledby="reader-prereqs-title">
          <h2 id="reader-prereqs-title">Prerequisites</h2>
          <ul class="reader-prereq-list">${prerequisiteLinks}</ul>
        </section>
      `
      : "";
    const logoMark = `
      <svg class="reader-logo-mark" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="29" fill="#f5f0e8" stroke="#b84e30" stroke-width="3"/>
        <g stroke="#d4805c" stroke-width="3" stroke-linecap="round">
          <path d="M25 47 L16 30"/><path d="M25 47 L32 30"/><path d="M25 47 L48 30"/>
          <path d="M39 47 L16 30"/><path d="M39 47 L32 30"/><path d="M39 47 L48 30"/>
          <path d="M16 30 L32 16"/><path d="M32 30 L32 16"/><path d="M48 30 L32 16"/>
        </g>
        <g fill="#f5f0e8" stroke="#a8442a" stroke-width="2">
          <circle cx="25" cy="47" r="3.4"/><circle cx="39" cy="47" r="3.4"/><circle cx="16" cy="30" r="3.4"/>
          <circle cx="32" cy="30" r="3.4"/><circle cx="48" cy="30" r="3.4"/><circle cx="32" cy="16" r="3.4"/>
        </g>
      </svg>
    `;
    const sidebarChapters = section.chapters
      .map(
        (chapter) => `
          <details class="reader-chapter ${chapter.items.includes(module.id) ? "active" : ""}" open>
            <summary>${escapeHtml(chapter.name)}</summary>
            <ol>
              ${chapter.items
                .map((moduleId) => {
                  const item = context.moduleLookup.get(moduleId);
                  const active = moduleId === module.id;
                  return `
                    <li class="${active ? "active" : ""}">
                      <a class="${active ? "active" : ""}" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(moduleId)}`)}" data-open-module="${escapeHtml(moduleId)}">
                        <span class="reader-nav-dot" aria-hidden="true"></span>
                        <span class="reader-nav-title">${escapeHtml(item ? item.title : moduleId)}</span>
                      </a>
                    </li>
                  `;
                })
                .join("")}
            </ol>
          </details>
        `,
      )
      .join("");
    const stageMenu = context.ordering.sections
      .map((stageId) => {
        const stage = context.ordering.sectionOrdering[stageId];
        if (!stage) return "";
        const firstChapter = stage.chapters.find((chapter) => chapter.items.length);
        const firstModule = firstChapter ? firstChapter.items[0] : "";
        const active = stageId === module.section;
        return `
          <a class="${active ? "active" : ""}" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(firstModule)}`)}" data-open-module="${escapeHtml(firstModule)}">
            ${escapeHtml(stage.label)}
          </a>
        `;
      })
      .join("");
    // Prev · breadcrumb · Next, sitting above the article the way usaco.guide
    // frames a module. The same two targets are repeated as cards at the foot.
    const stageRoute = `${context.root || ""}${section.route || ""}`;
    const crumbSep = `<svg class="reader-crumb-sep" viewBox="0 0 20 20" aria-hidden="true"><path d="M7.05 4.55 12.5 10l-5.45 5.45" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const topBar = `
      <div class="reader-topbar">
        ${
          context.prev
            ? `<a class="reader-step" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(context.prev.id)}`)}" data-open-module="${escapeHtml(context.prev.id)}">
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4.5 6.5 10 12 15.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                Prev
              </a>`
            : `<span class="reader-step is-disabled" aria-hidden="true"></span>`
        }
        <nav class="reader-crumbs" aria-label="Breadcrumb">
          <a href="${escapeHtml(`${context.root || ""}`)}">Home</a>
          ${crumbSep}
          <a href="${escapeHtml(stageRoute)}">${escapeHtml(section.label)}</a>
          ${crumbSep}
          <span aria-current="page">${escapeHtml(module.title)}</span>
        </nav>
        ${
          context.next
            ? `<a class="reader-step" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(context.next.id)}`)}" data-open-module="${escapeHtml(context.next.id)}">
                Next
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4.5 13.5 10 8 15.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </a>`
            : `<span class="reader-step is-disabled" aria-hidden="true"></span>`
        }
      </div>
    `;

    const pageNav = `
      <nav class="reader-pagenav" aria-label="Module navigation">
        ${
          context.prev
            ? `<a class="reader-pagenav-card" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(context.prev.id)}`)}" data-open-module="${escapeHtml(context.prev.id)}">
                <small>← Previous</small>
                <strong>${escapeHtml(context.prev.title)}</strong>
              </a>`
            : `<span></span>`
        }
        ${
          context.next
            ? `<a class="reader-pagenav-card next" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(context.next.id)}`)}" data-open-module="${escapeHtml(context.next.id)}">
                <small>Next →</small>
                <strong>${escapeHtml(context.next.title)}</strong>
              </a>`
            : `<span></span>`
        }
      </nav>
    `;

    return `
      <aside class="reader-sidenav" aria-label="${escapeHtml(section.label)} modules">
        <div class="reader-nav-top">
          <a class="reader-logo" href="${escapeHtml(`${context.root || "../"}dashboard/`)}">
            ${logoMark}
            <strong>USAAIO Guide</strong>
          </a>
          <button class="reader-nav-toggle" type="button" data-reader-nav aria-label="Collapse sidebar" title="Collapse sidebar">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
        <details class="reader-stage">
          <summary>${escapeHtml(section.label)}</summary>
          <div class="reader-stage-menu">${stageMenu}</div>
        </details>
        <div class="reader-nav-scroll">
          ${sidebarChapters}
        </div>
        <div class="reader-nav-footer">
          <a href="${escapeHtml(`${context.root || ""}problems/`)}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            Problems
          </a>
          <a href="${escapeHtml(`${context.root || ""}contact/`)}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Contact Us
          </a>
        </div>
      </aside>
      <button class="reader-nav-fab" type="button" data-reader-nav aria-label="Open sidebar" title="Open sidebar">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
      <article class="reader-article reader-notebook-article">
        ${topBar}
        ${progressRow}
        <header class="reader-head">
          <div class="reader-head-main">
            <h1>${escapeHtml(module.title)}</h1>
          </div>
          ${moduleStatusControl}
        </header>
        <p class="reader-meta">
          <span>${escapeHtml(section.label)} · module ${escapeHtml(moduleIndex + 1)} of ${escapeHtml(stageModules.length)}</span>
        </p>
        <p class="reader-lede">${escapeHtml(module.summary)}</p>
        <button class="definition-bank-button" type="button" data-definition-bank aria-haspopup="dialog">Definition bank</button>
        ${prerequisites}
        ${renderModuleResources(lesson.resources, context.appState, context.root)}
        ${sections}
        ${pageNav}
        <aside class="reader-help">
          <strong>Found an error?</strong>
          <p>Send a correction or suggestion.</p>
          <a href="${escapeHtml(`${context.root || ""}contact/`)}">Contact →</a>
        </aside>
      </article>
    `;
  }


  function plannerKey(item) {
    return `${item.type}:${item.id}`;
  }

  function plannerBlock(item, context) {
    if (item.type === "module") {
      const module = context.moduleLookup.get(item.id);
      if (!module) return null;
      const section = context.ordering.sectionOrdering[module.section];
      return {
        title: module.title,
        meta: `${section ? section.label : module.section} · ${module.level}`,
        href: `${context.root || ""}module/?id=${encodeURIComponent(module.id)}`,
        external: false,
      };
    }
    const problem = context.problemLookup.get(item.id);
    if (!problem) return null;
    const isInternalLink = Boolean(problem.url) && problem.url.startsWith("/");
    return {
      title: problem.title,
      meta: `${problem.difficulty} · ${problem.source}`,
      href: isInternalLink ? `${context.root || ""}${problem.url.slice(1)}` : problem.url,
      external: Boolean(problem.url) && !isInternalLink,
    };
  }

  function renderPlannerLibrary(tab, query, plan, context) {
    const inPlan = new Set(plan.map(plannerKey));
    const normalizedQuery = (query || "").trim().toLowerCase();
    const source =
      tab === "problem"
        ? context.problems.map((problem) => ({ type: "problem", id: problem.id }))
        : context.moduleOrder.map((module) => ({ type: "module", id: module.id }));
    const blocks = source
      .map((item) => ({ item, block: plannerBlock(item, context) }))
      .filter(({ block }) => {
        if (!block) return false;
        if (!normalizedQuery) return true;
        return `${block.title} ${block.meta}`.toLowerCase().includes(normalizedQuery);
      })
      .map(({ item, block }) => {
        const added = inPlan.has(plannerKey(item));
        return `
          <div class="plan-block plan-type-${escapeHtml(item.type)} ${added ? "in-plan" : ""}" draggable="${added ? "false" : "true"}"
            data-plan-source data-plan-type="${escapeHtml(item.type)}" data-plan-id="${escapeHtml(item.id)}">
            <span class="plan-grip" aria-hidden="true"></span>
            <span class="plan-block-copy">
              <strong>${escapeHtml(block.title)}</strong>
              <small>${escapeHtml(block.meta)}</small>
            </span>
            <button class="plan-add" type="button" data-plan-add aria-label="${added ? "Already in plan" : `Add ${escapeHtml(block.title)} to plan`}" ${added ? "disabled" : ""}>${added ? "✓" : "+"}</button>
          </div>
        `;
      })
      .join("");
    return blocks || `<p class="empty-state">No blocks match that search.</p>`;
  }

  function renderPlannerBoard(plan, context) {
    if (!plan.length) {
      return `
        <li class="planner-empty">
          <strong>Your plan is empty.</strong>
          <span>Drag blocks here from the library, or use the + buttons.</span>
        </li>
      `;
    }
    return plan
      .map((item, index) => {
        const block = plannerBlock(item, context);
        if (!block) return "";
        return `
          <li class="plan-block plan-block-board plan-type-${escapeHtml(item.type)}" draggable="true" data-plan-index="${index}">
            <span class="plan-order" aria-hidden="true">${index + 1}</span>
            <span class="plan-block-copy">
              <strong>${escapeHtml(block.title)}</strong>
              <small>${escapeHtml(item.type === "module" ? "Topic" : "Problem")} · ${escapeHtml(block.meta)}</small>
            </span>
            <span class="plan-actions">
              <button class="plan-tool" type="button" data-plan-move="up" data-plan-target="${index}" aria-label="Move up" ${index === 0 ? "disabled" : ""}>↑</button>
              <button class="plan-tool" type="button" data-plan-move="down" data-plan-target="${index}" aria-label="Move down" ${index === plan.length - 1 ? "disabled" : ""}>↓</button>
              <a class="plan-tool plan-open" href="${escapeHtml(block.href)}" ${block.external ? 'target="_blank" rel="noreferrer"' : ""} aria-label="Open ${escapeHtml(block.title)}">Open</a>
              <button class="plan-tool plan-remove" type="button" data-plan-remove="${index}" aria-label="Remove ${escapeHtml(block.title)} from plan">×</button>
            </span>
          </li>
        `;
      })
      .join("");
  }

  function renderPager(currentPage, totalPages) {
    if (totalPages <= 1) return "";
    const windowSize = 2;
    const pages = [];
    for (let page = 1; page <= totalPages; page += 1) {
      if (page === 1 || page === totalPages || Math.abs(page - currentPage) <= windowSize) {
        pages.push(page);
      } else if (pages[pages.length - 1] !== "gap") {
        pages.push("gap");
      }
    }
    const numbers = pages
      .map((page) =>
        page === "gap"
          ? `<span class="pager-gap" aria-hidden="true">…</span>`
          : `<button class="pager-button ${page === currentPage ? "active" : ""}" type="button" data-problem-page="${page}" ${
              page === currentPage ? 'aria-current="page"' : ""
            }>${page}</button>`,
      )
      .join("");
    return `
      <button class="pager-button pager-step" type="button" data-problem-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""} aria-label="Previous page">←</button>
      ${numbers}
      <button class="pager-button pager-step" type="button" data-problem-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""} aria-label="Next page">→</button>
    `;
  }

  function renderProblemCards(problems, moduleLookup, appState, root = "") {
    return problems
      .map((problem) => {
        const module = moduleLookup.get(problem.moduleId);
        const status = appState.problemStatus[problem.id] || "not-started";
        // A leading "/" marks a route inside this site (the editor and theory
        // readers). Those get rewritten relative to `root` so the site still
        // works when served from a subpath; anything else is an external link.
        const isInternalLink = Boolean(problem.url) && problem.url.startsWith("/");
        const href = isInternalLink ? `${root}${problem.url.slice(1)}` : problem.url;
        const difficultyClass = `difficulty-${escapeHtml(String(problem.difficulty).toLowerCase().replace(/\s+/g, "-"))}`;
        // The whole card is the click target: an overlay anchor covers it, and the
        // status/star buttons and module links sit above it so they still work.
        const cardOverlay = problem.url
          ? `<a
              class="pcard-link"
              href="${escapeHtml(href)}"${isInternalLink ? "" : ' target="_blank" rel="noreferrer"'}
              aria-label="${escapeHtml(problem.title)}"
            ></a>`
          : `<button
              class="pcard-link"
              type="button"
              data-reveal-problem="${escapeHtml(problem.id)}"
              aria-label="Show answer for ${escapeHtml(problem.title)}"
            ></button>`;
        const appearsIn = module
          ? `<li><a href="${root}module/?id=${escapeHtml(problem.moduleId)}">${escapeHtml(module.title)}</a></li>`
          : `<li><span>${escapeHtml(problem.moduleId)}</span></li>`;
        // Every problem carries exactly one of these two type tags.
        const type = problem.tags.includes("Theory") ? "Theory" : "Coding";
        return `
          <article class="pcard" data-problem-row="${escapeHtml(problem.id)}">
            ${cardOverlay}
            <div class="pcard-top">
              <button
                class="pcard-status"
                type="button"
                data-cycle-problem-status="${escapeHtml(problem.id)}"
                data-status="${escapeHtml(status)}"
                title="${status === "complete" ? "Completed — click to clear" : "Click to mark completed"}"
                aria-pressed="${status === "complete" ? "true" : "false"}"
                aria-label="Mark ${escapeHtml(problem.title)} completed"
              ></button>
            </div>
            <h3 class="pcard-title">${escapeHtml(problem.title)}</h3>
            <div class="pcard-appears">
              <span>Appears In:</span>
              <ul>${appearsIn}</ul>
            </div>
            <div class="pcard-foot">
              <span class="problem-chip ${difficultyClass}">${escapeHtml(problem.difficulty)}</span>
              <span class="problem-chip pcard-type type-${escapeHtml(type.toLowerCase())}">${escapeHtml(type)}</span>
            </div>
            <div class="problem-answer" id="answer-${escapeHtml(problem.id)}" hidden>${escapeHtml(problem.answer)}</div>
          </article>
        `;
      })
      .join("");
  }

  function renderSearchResults(results, root) {
    return results
      .map(
        (result) => `
          <article class="search-result-card" data-search-type="${escapeHtml(result.type)}">
            <div>
              <span class="card-kicker">${escapeHtml(result.type)} - ${escapeHtml(result.meta)}</span>
              <h3>${inline(result.title, root)}</h3>
              <p>${inline(result.body, root)}</p>
            </div>
            <a class="button-lite" href="${escapeHtml(result.href)}" ${result.external ? 'target="_blank" rel="noreferrer"' : ""}>
              Open
            </a>
          </article>
        `,
      )
      .join("");
  }

  function renderResources(resources) {
    return resources
      .map(
        (resource) => `
          <article class="resource-card">
            <small>${escapeHtml(resource.type)}</small>
            <h3>${escapeHtml(resource.title)}</h3>
            <p>${escapeHtml(resource.summary)}</p>
            <a href="${escapeHtml(resource.href)}" target="_blank" rel="noreferrer">Open resource</a>
          </article>
        `,
      )
      .join("");
  }

  function renderSeason(phases) {
    return phases
      .map(
        (phase) => `
          <article>
            <span>${escapeHtml(phase.date)}</span>
            <h3>${escapeHtml(phase.title)}</h3>
            <p>${escapeHtml(phase.body)}</p>
          </article>
        `,
      )
      .join("");
  }

  function renderChecklist(items) {
    return items
      .map(
        (item, index) => `
          <label class="check-item">
            <input type="checkbox" data-check="${index}" />
            <span>${escapeHtml(item)}</span>
          </label>
        `,
      )
      .join("");
  }

  window.AIO_RENDERERS = {
    STATUS_LABELS,
    escapeHtml,
    inline,
    renderBlocks,
    renderFilterChips,
    renderSearchFilters,
    renderSectionProgress,
    renderSectionTimeline,
    renderModuleCard,
    renderDashboard,
    renderModuleReader,
    renderResourceStatusMenu,
    renderResourceMoreMenu,
    RESOURCE_STATUS_LABELS,
    renderPlannerLibrary,
    renderPlannerBoard,
    renderPager,
    renderProblemCards,
    renderSearchResults,
    renderResources,
    renderSeason,
    renderChecklist,
  };
})();
