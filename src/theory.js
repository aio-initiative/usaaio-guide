/*
 * Theory problem reader. Renders one multi-part problem from
 * window.AIO_THEORY in the layout the official USAAIO papers use, gives each
 * part its own reveal-answer button, and exports the whole problem as an
 * .ipynb whose text cells follow the official submission convention
 * ("Each part's name/number must appear in a text cell in bold section format").
 */
(function () {
  if (document.body.dataset.page !== "theory") return;

  const root = document.body.dataset.root || "";
  const params = new URLSearchParams(window.location.search);
  const problemId = (params.get("id") || "").replace(/[^a-z0-9-]/g, "");

  const els = {
    paper: document.querySelector("#theoryPaper"),
    empty: document.querySelector("#theoryEmptyState"),
  };

  const storage = window.AIO_PROGRESS;
  const theoryData = window.AIO_THEORY || { problems: [] };
  const catalog = window.AIO_CONTENT || { modules: [] };
  const moduleLookup = new Map((catalog.modules || []).map((module) => [module.id, module]));

  let problem = null;

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  /* ------------------------------ math + inline ----------------------------- */

  function katexInline(tex) {
    if (!window.katex) return `<code>${escapeHtml(tex)}</code>`;
    try {
      return window.katex.renderToString(tex, { throwOnError: false, displayMode: false });
    } catch (error) {
      return `<code>${escapeHtml(tex)}</code>`;
    }
  }

  function katexDisplay(tex) {
    if (!window.katex) return `<pre class="theory-tex-fallback">${escapeHtml(tex)}</pre>`;
    try {
      return window.katex.renderToString(tex, { throwOnError: false, displayMode: true });
    } catch (error) {
      return `<pre class="theory-tex-fallback">${escapeHtml(tex)}</pre>`;
    }
  }

  // A `$` that is preceded by a backslash is a literal dollar sign, not a
  // delimiter. Without this, "\$10" would open a math span and swallow the rest
  // of the sentence looking for a partner.
  function findDelimiter(source, from) {
    for (let i = from; i < source.length; i += 1) {
      if (source[i] !== "$") continue;
      let backslashes = 0;
      while (i - backslashes - 1 >= 0 && source[i - backslashes - 1] === "\\") backslashes += 1;
      if (backslashes % 2 === 0) return i;
    }
    return -1;
  }

  // Splits on $...$ so the text halves get HTML-escaped and the math halves go
  // to KaTeX untouched (escaping first would break \begin{bmatrix} and friends).
  // Emphasis runs over the assembled line with the formulas held back behind
  // placeholders, so "**given $y$**" pairs up and KaTeX output is never touched.
  function inline(text) {
    const source = String(text ?? "");
    const formulas = [];
    const hold = (tex) => `\u241f${formulas.push(katexInline(tex)) - 1}\u241f`;
    let html = "";
    let cursor = 0;
    while (cursor < source.length) {
      const open = findDelimiter(source, cursor);
      const close = open < 0 ? -1 : findDelimiter(source, open + 1);
      if (open < 0 || close < 0) {
        html += escapeHtml(source.slice(cursor)).replaceAll("\\$", "$");
        break;
      }
      html += escapeHtml(source.slice(cursor, open)).replaceAll("\\$", "$");
      html += hold(source.slice(open + 1, close));
      cursor = close + 1;
    }
    return html
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\u241f(\d+)\u241f/g, (match, index) => formulas[Number(index)]);
  }

  function renderCode(code) {
    const language = (code && code.language) || "python";
    const lines = Array.isArray(code && code.lines) ? code.lines : String((code && code.body) || code || "").split("\n");
    return `
      <div class="theory-code">
        <div class="theory-code-head"><span>${escapeHtml(language)}</span></div>
        <pre><code>${lines.map((line) => escapeHtml(line || " ")).join("\n")}</code></pre>
      </div>
    `;
  }

  function renderBlocks(blocks) {
    if (!Array.isArray(blocks)) return "";
    return blocks
      .map((block) => {
        if (!block) return "";
        if (block.p) return `<p>${inline(block.p)}</p>`;
        if (block.tex) {
          const note = block.note ? `<p class="theory-tex-note">${inline(block.note)}</p>` : "";
          return `<div class="theory-tex">${katexDisplay(block.tex)}</div>${note}`;
        }
        if (block.list) {
          return `<ul class="theory-list">${block.list.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`;
        }
        if (block.olist) {
          return `<ol class="theory-list">${block.olist.map((item) => `<li>${inline(item)}</li>`).join("")}</ol>`;
        }
        if (block.choices) {
          return `<ul class="theory-choices">${block.choices.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`;
        }
        if (block.code) return renderCode(block.code);
        if (block.result) return `<p class="theory-result"><span>Answer</span>${inline(block.result)}</p>`;
        return "";
      })
      .join("");
  }

  /* -------------------------------- rendering ------------------------------- */

  // Part ids are stored as "<problem>.<part>" so they stay unique across the
  // bank, but a reader only ever sees one problem, so the problem number is
  // noise: "3.1" is displayed and exported as "Part 1".
  function partLabel(part) {
    return String(part.id).split(".").pop();
  }

  function partHeading(part) {
    const title = part.title ? ` ${escapeHtml(part.title)}` : "";
    return `Part ${escapeHtml(partLabel(part))}.${title}`;
  }

  function renderPart(part) {
    const label = partLabel(part);
    return `
      <section class="theory-part" id="part-${escapeHtml(label)}" data-part="${escapeHtml(label)}">
        <h3 class="theory-part-head">${partHeading(part)}</h3>
        <div class="theory-part-body">${renderBlocks(part.prompt)}</div>
        ${part.requirement ? `<p class="theory-requirement">${inline(part.requirement)}</p>` : ""}
        <button class="theory-reveal" type="button" data-reveal-part="${escapeHtml(label)}" aria-expanded="false" aria-controls="answer-${escapeHtml(label)}">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 3C4.7 3 2 5.4 1 8c1 2.6 3.7 5 7 5s6-2.4 7-5c-1-2.6-3.7-5-7-5zm0 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm0-1.6a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8z"/></svg>
          <span>Reveal answer</span>
        </button>
        <div class="theory-answer" id="answer-${escapeHtml(label)}" hidden>
          <p class="theory-answer-label">Solution — Part ${escapeHtml(label)}</p>
          ${renderBlocks(part.answer)}
        </div>
      </section>
    `;
  }

  function render() {
    const module = moduleLookup.get(problem.moduleId);
    const appState = storage ? storage.loadState() : { problemStatus: {} };
    const complete = (appState.problemStatus || {})[problem.id] === "complete";

    els.paper.innerHTML = `
      <header class="theory-head">
        <a class="theory-back" href="${root}problems/">← Back to Problems</a>
        <p class="theory-kicker">Theory Problem${module ? ` · ${escapeHtml(module.title)}` : ""}</p>
        <h1>${escapeHtml(problem.title)}</h1>
        <div class="theory-meta">
          <span class="problem-chip difficulty-${escapeHtml(String(problem.difficulty).toLowerCase())}">${escapeHtml(problem.difficulty)}</span>
          <span class="theory-meta-chip">${escapeHtml(problem.parts.length)} parts</span>
          ${problem.minutes ? `<span class="theory-meta-chip">~${escapeHtml(problem.minutes)} min</span>` : ""}
          ${module ? `<a class="theory-meta-link" href="${root}module/?id=${escapeHtml(problem.moduleId)}">Read the module</a>` : ""}
        </div>
        <div class="theory-toolbar">
          <button class="definition-bank-button" type="button" data-definition-bank aria-haspopup="dialog">Definition bank</button>
          <button class="button button-primary" type="button" id="theoryDownload">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 2.25a.75.75 0 0 1 .75.75v5.19l1.72-1.72a.75.75 0 1 1 1.06 1.06l-3 3a.75.75 0 0 1-1.06 0l-3-3a.75.75 0 0 1 1.06-1.06l1.72 1.72V3A.75.75 0 0 1 8 2.25zM3.5 12a.75.75 0 0 0 0 1.5h9a.75.75 0 0 0 0-1.5z"/></svg>
            Download .ipynb
          </button>
          <button class="button button-secondary dark-text" type="button" id="theoryRevealAll">Reveal all answers</button>
          <button class="button button-secondary dark-text" type="button" id="theoryComplete" aria-pressed="${complete ? "true" : "false"}">
            ${complete ? "Completed ✓" : "Mark completed"}
          </button>
        </div>
      </header>
      <div class="theory-overview">
        ${renderBlocks((problem.overview || []).map((text) => ({ p: text })))}
        ${problem.setup ? `<div class="theory-setup">${renderBlocks(problem.setup)}</div>` : ""}
      </div>
      <div class="theory-parts">${problem.parts.map(renderPart).join("")}</div>
      <p class="theory-footnote">
        Formatted after the official USAAIO papers: every part carries its own point value and grading
        instruction. Working the derivations on paper before revealing an answer is the point —
        <a href="https://www.usaaio.org/past-problems" target="_blank" rel="noreferrer">compare with the real past problems</a>.
      </p>
    `;

    window.AIO_GLOSSARY?.annotate(els.paper);
    // Every theory problem shares /theory/?id=..., so the markup's title and
    // description describe none of them until this runs.
    document.title = `${problem.title} | USAAIO Guide`;
    // overview is an array of content blocks; take the first plain paragraph.
    const firstText = (problem.overview || []).find((block) => typeof block === "string");
    const summary = firstText || `Multi-part USAAIO-style theory problem: ${problem.title}.`;
    [
      ['meta[name="description"]', summary],
      ['meta[property="og:title"]', document.title],
      ['meta[property="og:description"]', summary],
      ['meta[name="twitter:title"]', document.title],
      ['meta[name="twitter:description"]', summary],
    ].forEach(([selector, value]) => {
      const el = document.head.querySelector(selector);
      if (el && value) el.setAttribute("content", String(value).slice(0, 300));
    });
    const here = `https://usaaio.guide${window.location.pathname}${window.location.search}`;
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", here);
    const ogUrl = document.head.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", here);
    wireEvents();
  }

  /* --------------------------------- events -------------------------------- */

  function togglePart(partId, force) {
    const panel = els.paper.querySelector(`#answer-${CSS.escape(partId)}`);
    const button = els.paper.querySelector(`[data-reveal-part="${CSS.escape(partId)}"]`);
    if (!panel || !button) return;
    const show = typeof force === "boolean" ? force : panel.hidden;
    panel.hidden = !show;
    button.setAttribute("aria-expanded", show ? "true" : "false");
    button.querySelector("span").textContent = show ? "Hide answer" : "Reveal answer";
    button.classList.toggle("revealed", show);
  }

  function allRevealed() {
    return problem.parts.every((part) => {
      const panel = els.paper.querySelector(`#answer-${CSS.escape(partLabel(part))}`);
      return panel && !panel.hidden;
    });
  }

  function wireEvents() {
    els.paper.addEventListener("click", (event) => {
      const revealButton = event.target.closest("[data-reveal-part]");
      if (revealButton) {
        togglePart(revealButton.dataset.revealPart);
        syncRevealAllLabel();
      }
    });

    const revealAll = els.paper.querySelector("#theoryRevealAll");
    if (revealAll) {
      revealAll.addEventListener("click", () => {
        const show = !allRevealed();
        problem.parts.forEach((part) => togglePart(partLabel(part), show));
        syncRevealAllLabel();
      });
    }

    const download = els.paper.querySelector("#theoryDownload");
    if (download) download.addEventListener("click", downloadNotebook);

    const completeButton = els.paper.querySelector("#theoryComplete");
    if (completeButton && storage) {
      completeButton.addEventListener("click", () => {
        const current = storage.loadState().problemStatus[problem.id] === "complete";
        storage.setProblemStatus(problem.id, current ? "not-started" : "complete");
        const next = !current;
        completeButton.textContent = next ? "Completed ✓" : "Mark completed";
        completeButton.setAttribute("aria-pressed", next ? "true" : "false");
      });
    }
  }

  function syncRevealAllLabel() {
    const revealAll = els.paper.querySelector("#theoryRevealAll");
    if (revealAll) revealAll.textContent = allRevealed() ? "Hide all answers" : "Reveal all answers";
  }

  /* ------------------------------ ipynb export ----------------------------- */

  function blocksToMarkdown(blocks) {
    if (!Array.isArray(blocks)) return [];
    const out = [];
    blocks.forEach((block) => {
      if (!block) return;
      if (block.p) out.push(block.p);
      else if (block.tex) {
        out.push(`$$\n${block.tex}\n$$`);
        if (block.note) out.push(`*${block.note}*`);
      } else if (block.list) out.push(block.list.map((item) => `- ${item}`).join("\n"));
      else if (block.olist) out.push(block.olist.map((item, index) => `${index + 1}. ${item}`).join("\n"));
      else if (block.choices) out.push(block.choices.map((item) => `- ${item}`).join("\n"));
      else if (block.code) {
        const lines = Array.isArray(block.code.lines) ? block.code.lines : [String(block.code)];
        out.push(["```" + (block.code.language || "python"), ...lines, "```"].join("\n"));
      } else if (block.result) out.push(`**Answer:** ${block.result}`);
    });
    return out;
  }

  // nbformat 4.5 requires a unique id per cell (only a warning today, a hard
  // error in future versions). Ids must match /^[a-zA-Z0-9-_]+$/.
  let cellSeq = 0;
  function nextCellId(hint) {
    cellSeq += 1;
    return `${String(hint || "cell").replace(/[^a-zA-Z0-9-_]/g, "-")}-${cellSeq}`.slice(0, 64);
  }

  function markdownCell(paragraphs, metadata, idHint) {
    return {
      id: nextCellId(idHint),
      cell_type: "markdown",
      metadata: metadata || {},
      // Notebook `source` is a list of lines that each keep their trailing \n.
      source: paragraphs.join("\n\n").split(/(?<=\n)/),
    };
  }

  function codeCell(lines, idHint) {
    return {
      id: nextCellId(idHint),
      cell_type: "code",
      execution_count: null,
      metadata: {},
      outputs: [],
      source: lines.join("\n").split(/(?<=\n)/),
    };
  }

  // The export is a blank worksheet: prompts plus an empty cell to work in.
  // Solutions stay on the page behind the per-part reveal buttons so the
  // downloaded notebook can be attempted without the answers sitting in it.
  function buildNotebook() {
    const module = moduleLookup.get(problem.moduleId);
    const cells = [];
    cellSeq = 0;

    cells.push(
      markdownCell(
        [
          `# ${problem.title}`,
          `**Theory problem** · ${problem.difficulty}${module ? ` · ${module.title}` : ""} · ${problem.parts.length} parts`,
          "Answer each part in the cell that follows its heading. Following the official USAAIO submission format, every part's number appears in a text cell in bold section format, for example `# **Part 1**`.",
          "Worked solutions are on the problem page, revealable one part at a time.",
          ...(problem.overview || []),
          ...blocksToMarkdown(problem.setup),
        ],
        {},
        "intro",
      ),
    );

    problem.parts.forEach((part) => {
      const label = partLabel(part);
      cells.push(
        markdownCell(
          [
            `# **Part ${label}**`,
            ...blocksToMarkdown(part.prompt),
            ...(part.requirement ? [`*${part.requirement}*`] : []),
          ],
          {},
          `part-${label}`,
        ),
      );
      if (part.kind === "coding") {
        cells.push(codeCell([`# Your solution for Part ${label}`, ""], `work-${label}`));
      } else {
        cells.push(markdownCell([`*Your answer for Part ${label}:*`, ""], {}, `work-${label}`));
      }
    });

    return {
      nbformat: 4,
      nbformat_minor: 5,
      metadata: {
        kernelspec: { display_name: "Python 3", language: "python", name: "python3" },
        language_info: { name: "python", version: "3.x" },
        usaaio: { problem: problem.id, title: problem.title, type: "theory", parts: problem.parts.length },
      },
      cells,
    };
  }

  function downloadNotebook() {
    const blob = new Blob([JSON.stringify(buildNotebook(), null, 1)], { type: "application/x-ipynb+json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${problem.id}.ipynb`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  /* ---------------------------------- boot --------------------------------- */

  problem = theoryData.problems.find((item) => item.id === problemId);
  if (!problem || !els.paper) {
    if (els.empty) els.empty.hidden = false;
    if (els.paper) els.paper.hidden = true;
    return;
  }
  render();
})();
