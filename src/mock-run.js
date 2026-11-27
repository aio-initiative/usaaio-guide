/*
 * Mock Arena — the sitting itself.
 *
 * Shows one problem statement at a time with a switcher down the side, the
 * clock, and an early-exit. Solutions are deliberately unreachable here:
 *   - theory problems render prompts only, never the `answer` blocks;
 *   - notebook problems render the statement cell only, and every cell carrying
 *     `usaaio_solution` (or a "## Solution" heading) is dropped before render.
 * Links out to the full problem pages appear only on the summary, after the
 * mock has ended.
 */
(function () {
  if (document.body.dataset.page !== "mock-run") return;

  const root = document.body.dataset.root || "";
  const mock = window.AIO_MOCK;
  const storage = window.AIO_PROGRESS;
  const els = { shell: document.querySelector("#mockRun") };
  if (!els.shell || !mock) return;

  const problemData = window.AIO_PROBLEMS || { problems: [] };
  const theoryData = window.AIO_THEORY || { problems: [] };
  const catalog = window.AIO_CONTENT || { modules: [] };
  const moduleLookup = new Map((catalog.modules || []).map((m) => [m.id, m]));
  const problemLookup = new Map(problemData.problems.map((p) => [p.id, p]));
  const theoryLookup = new Map(theoryData.problems.map((p) => [p.id, p]));
  const knownIds = new Set(problemLookup.keys());

  let session = mock.load(knownIds);
  let ticker = null;
  const notebookCache = new Map();
  const rawNotebookCache = new Map();
  // "statement" | "code" — which tab the current problem is showing. Kept in
  // memory so switching problems always lands back on the statement.
  let view = "statement";

  /* --------------------------------- helpers ------------------------------- */

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  const problemType = (p) => (p.tags.includes("Theory") ? "Theory" : "Coding");
  const problems = () => session.problemIds.map((id) => problemLookup.get(id)).filter(Boolean);

  function problemHref(problem) {
    if (!problem.url) return "";
    return problem.url.startsWith("/") ? `${root}${problem.url.slice(1)}` : problem.url;
  }

  // The notebook filename lives in the problem's "?nb=" param and is NOT the
  // moduleId — most of the 56 coding problems disagree (e.g. the "orientation"
  // notebook belongs to the data-handling-visualization module).
  function notebookId(problem) {
    const query = String(problem.url || "").split("?")[1] || "";
    const nb = new URLSearchParams(query).get("nb");
    return (nb || problem.moduleId || "").replace(/[^a-z0-9-]/g, "");
  }

  function statuses() {
    return storage ? storage.loadState().problemStatus || {} : {};
  }

  /* ------------------------------- full screen ----------------------------- */

  // The expanded layout is a class on the shell rather than a native-fullscreen
  // element, because render() replaces the shell's innerHTML — anything inside
  // it would be destroyed (and drop out of fullscreen) on the next redraw. The
  // class survives, and we ask the browser to fullscreen <html>, which is never
  // re-rendered either.
  const fsActive = () => els.shell.classList.contains("mock-fs");

  function setFullscreen(on) {
    els.shell.classList.toggle("mock-fs", on);
    document.body.classList.toggle("mock-fs-active", on);
    if (on) {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {
          /* denied — the in-page expanded layout still applies */
        });
      }
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    render();
  }

  // Escape leaves native fullscreen without touching our class; resync.
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && fsActive()) {
      els.shell.classList.remove("mock-fs");
      document.body.classList.remove("mock-fs-active");
      render();
    }
  });

  function completedCount() {
    const map = statuses();
    return session.problemIds.filter((id) => map[id] === "complete").length;
  }

  /* ---------------------------------- math --------------------------------- */

  function katexInline(tex, display) {
    if (!window.katex) return `<code>${escapeHtml(tex)}</code>`;
    try {
      return window.katex.renderToString(tex, { throwOnError: false, displayMode: Boolean(display) });
    } catch (error) {
      return `<code>${escapeHtml(tex)}</code>`;
    }
  }

  // Escapes the prose halves but hands the $...$ halves to KaTeX untouched.
  function inline(text) {
    const source = String(text ?? "");
    let html = "";
    let cursor = 0;
    while (cursor < source.length) {
      const open = source.indexOf("$", cursor);
      const close = open < 0 ? -1 : source.indexOf("$", open + 1);
      if (open < 0 || close < 0) {
        html += escapeHtml(source.slice(cursor));
        break;
      }
      html += escapeHtml(source.slice(cursor, open));
      html += katexInline(source.slice(open + 1, close), false);
      cursor = close + 1;
    }
    return html;
  }

  /* ------------------------------ theory blocks ---------------------------- */

  function renderBlocks(blocks) {
    if (!Array.isArray(blocks)) return "";
    return blocks
      .map((block) => {
        if (!block) return "";
        if (block.p) return `<p>${inline(block.p)}</p>`;
        if (block.tex) return `<div class="theory-tex">${katexInline(block.tex, true)}</div>`;
        if (block.list) return `<ul class="theory-list">${block.list.map((i) => `<li>${inline(i)}</li>`).join("")}</ul>`;
        if (block.olist) return `<ol class="theory-list">${block.olist.map((i) => `<li>${inline(i)}</li>`).join("")}</ol>`;
        if (block.choices) return `<ul class="theory-choices">${block.choices.map((i) => `<li>${inline(i)}</li>`).join("")}</ul>`;
        if (block.code) {
          const lines = Array.isArray(block.code.lines) ? block.code.lines : [String(block.code)];
          return `<div class="theory-code"><div class="theory-code-head"><span>${escapeHtml(block.code.language || "python")}</span></div><pre><code>${lines
            .map((l) => escapeHtml(l || " "))
            .join("\n")}</code></pre></div>`;
        }
        // `result` blocks are answers — never rendered during a mock.
        return "";
      })
      .join("");
  }

  function renderTheoryStatement(problem) {
    const data = theoryLookup.get(problem.id);
    if (!data) return `<p>${escapeHtml(problem.prompt || "")}</p>`;
    const parts = data.parts
      .map((part) => {
        const label = String(part.id).split(".").pop();
        return `
          <section class="mock-part">
            <h3>Part ${escapeHtml(label)}.</h3>
            <div class="theory-part-body">${renderBlocks(part.prompt)}</div>
            ${part.requirement ? `<p class="theory-requirement">${inline(part.requirement)}</p>` : ""}
          </section>`;
      })
      .join("");
    return `
      <div class="mock-statement">
        ${(data.overview || []).map((t) => `<p>${inline(t)}</p>`).join("")}
        ${data.setup ? `<div class="theory-setup">${renderBlocks(data.setup)}</div>` : ""}
        ${parts}
      </div>`;
  }

  /* ----------------------------- notebook markdown ------------------------- */

  // Notebook prose is real markdown, so on top of the $…$ handling in inline()
  // it needs bold/italic/code spans and the HTML entities the cells contain.
  function mdInline(text) {
    const source = String(text ?? "");
    let html = "";
    let cursor = 0;

    const span = (chunk) =>
      escapeHtml(chunk)
        // The cells use &nbsp; as a literal separator; escaping turned it into
        // &amp;nbsp;, so put the handful of real entities back.
        .replace(/&amp;(nbsp|times|rarr|mdash|ndash|hellip|deg|le|ge|ne);/g, "&$1;")
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s.,;:)!?]|$)/g, "$1<em>$2</em>");

    while (cursor < source.length) {
      const open = source.indexOf("$", cursor);
      const close = open < 0 ? -1 : source.indexOf("$", open + 1);
      if (open < 0 || close < 0) {
        html += span(source.slice(cursor));
        break;
      }
      html += span(source.slice(cursor, open));
      html += katexInline(source.slice(open + 1, close), false);
      cursor = close + 1;
    }
    return html;
  }

  // Compact renderer for the statement cell of a notebook: headings, lists,
  // fenced code, bold/inline code, and $…$ / $$…$$ math.
  function renderMarkdown(md) {
    const lines = String(md).split("\n");
    const out = [];
    let para = [];
    let list = null;
    let fence = null;

    let listTag = "ul";
    const flushPara = () => {
      if (para.length) out.push(`<p>${mdInline(para.join(" "))}</p>`);
      para = [];
    };
    const flushList = () => {
      if (list) out.push(`<${listTag} class="theory-list">${list.join("")}</${listTag}>`);
      list = null;
    };

    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      if (fence !== null) {
        if (/^```/.test(line)) {
          out.push(`<div class="theory-code"><pre><code>${escapeHtml(fence.join("\n"))}</code></pre></div>`);
          fence = null;
        } else fence.push(line);
        continue;
      }
      if (/^```/.test(line)) {
        flushPara();
        flushList();
        fence = [];
        continue;
      }
      if (/^\$\$\s*$/.test(line)) {
        flushPara();
        flushList();
        const tex = [];
        i += 1;
        while (i < lines.length && !/^\$\$\s*$/.test(lines[i])) tex.push(lines[i++]);
        out.push(`<div class="theory-tex">${katexInline(tex.join("\n"), true)}</div>`);
        continue;
      }
      const heading = line.match(/^(#{1,4})\s+(.*)$/);
      if (heading) {
        flushPara();
        flushList();
        const level = Math.min(heading[1].length + 1, 5);
        out.push(`<h${level}>${mdInline(heading[2])}</h${level}>`);
        continue;
      }
      const bullet = line.match(/^\s*[-*]\s+(.*)$/);
      if (bullet) {
        flushPara();
        if (list && listTag !== "ul") flushList();
        listTag = "ul";
        list = list || [];
        list.push(`<li>${mdInline(bullet[1])}</li>`);
        continue;
      }
      const numbered = line.match(/^\s*\d+\.\s+(.*)$/);
      if (numbered) {
        flushPara();
        if (list && listTag !== "ol") flushList();
        listTag = "ol";
        list = list || [];
        list.push(`<li>${mdInline(numbered[1])}</li>`);
        continue;
      }
      if (!line.trim()) {
        flushPara();
        flushList();
        continue;
      }
      flushList();
      para.push(line);
    }
    flushPara();
    flushList();
    return out.join("");
  }

  function isSolutionCell(cell) {
    if (cell.metadata && cell.metadata.usaaio_solution) return true;
    return /^\s*#{1,3}\s*Solution\b/i.test(Array.isArray(cell.source) ? cell.source.join("") : String(cell.source || ""));
  }

  async function fetchNotebook(id) {
    if (rawNotebookCache.has(id)) return rawNotebookCache.get(id);
    let nb = null;
    try {
      const response = await fetch(`${root}notebooks/${encodeURIComponent(id)}.ipynb`);
      if (response.ok) nb = await response.json();
    } catch (error) {
      /* offline or missing notebook */
    }
    rawNotebookCache.set(id, nb);
    return nb;
  }

  async function loadNotebookStatement(problem) {
    const id = notebookId(problem);
    if (notebookCache.has(id)) return notebookCache.get(id);
    let html = "";
    {
      const nb = await fetchNotebook(id);
      if (nb) {
        const statement = (nb.cells || [])
          .filter((c) => c.cell_type === "markdown" && !isSolutionCell(c))
          .slice(0, 1) // the leading cell is the problem statement
          .map((c) => (Array.isArray(c.source) ? c.source.join("") : String(c.source || "")))
          .join("\n\n");
        if (statement.trim()) html = renderMarkdown(statement);
      }
    }
    if (!html) html = `<p>${escapeHtml(problem.prompt || "")}</p>`;
    notebookCache.set(id, html);
    return html;
  }

  /* -------------------------------- download ------------------------------- */

  function saveFile(name, data) {
    const blob = new Blob([data], { type: "application/x-ipynb+json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = name;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  // Blocks -> markdown, for the theory worksheet. Answer blocks are never
  // passed in, so no solution can reach the file.
  function blocksToMarkdown(blocks) {
    if (!Array.isArray(blocks)) return [];
    const out = [];
    blocks.forEach((block) => {
      if (!block) return;
      if (block.p) out.push(block.p);
      else if (block.tex) out.push(`$$\n${block.tex}\n$$`);
      else if (block.list) out.push(block.list.map((i) => `- ${i}`).join("\n"));
      else if (block.olist) out.push(block.olist.map((i, n) => `${n + 1}. ${i}`).join("\n"));
      else if (block.choices) out.push(block.choices.map((i) => `- ${i}`).join("\n"));
      else if (block.code) {
        const lines = Array.isArray(block.code.lines) ? block.code.lines : [String(block.code)];
        out.push(["```" + (block.code.language || "python"), ...lines, "```"].join("\n"));
      }
    });
    return out;
  }

  async function downloadActive(problem) {
    if (problemType(problem) === "Coding") {
      const nb = await fetchNotebook(notebookId(problem));
      if (!nb) return;
      // Strip the solution before handing the file over mid-mock.
      const copy = { ...nb, cells: (nb.cells || []).filter((c) => !isSolutionCell(c)) };
      saveFile(`${notebookId(problem)}.ipynb`, JSON.stringify(copy, null, 1));
      return;
    }

    const data = theoryLookup.get(problem.id);
    if (!data) return;
    let seq = 0;
    const cell = (paragraphs, hint) => ({
      id: `${hint}-${(seq += 1)}`,
      cell_type: "markdown",
      metadata: {},
      source: paragraphs.join("\n\n").split(/(?<=\n)/),
    });
    const cells = [
      cell([`# ${data.title}`, ...(data.overview || []), ...blocksToMarkdown(data.setup)], "intro"),
    ];
    data.parts.forEach((part) => {
      const label = String(part.id).split(".").pop();
      cells.push(
        cell(
          [`# **Part ${label}**`, ...blocksToMarkdown(part.prompt), ...(part.requirement ? [`*${part.requirement}*`] : [])],
          `part-${label}`,
        ),
      );
      cells.push(cell([`*Your answer for Part ${label}:*`, ""], `work-${label}`));
    });
    saveFile(
      `${problem.id}.ipynb`,
      JSON.stringify(
        {
          nbformat: 4,
          nbformat_minor: 5,
          metadata: {
            kernelspec: { display_name: "Python 3", language: "python", name: "python3" },
            language_info: { name: "python", version: "3.x" },
            usaaio: { problem: problem.id, title: problem.title, type: "theory", mock: true },
          },
          cells,
        },
        null,
        1,
      ),
    );
  }

  /* -------------------------------- rendering ------------------------------ */

  function renderRunning() {
    const list = problems();
    const map = statuses();
    const active = list[session.activeIndex] || list[0];
    const expired = mock.remainingMs(session) === 0;

    const switcher = list
      .map((p, i) => {
        const done = map[p.id] === "complete";
        return `<button class="mock-tab ${i === session.activeIndex ? "active" : ""} ${done ? "done" : ""}" type="button" data-go="${i}">
            <span class="mock-tab-num">${i + 1}</span>
            <span class="mock-tab-copy">
              <strong>${escapeHtml(p.title)}</strong>
              <small>${escapeHtml(problemType(p))} · ${escapeHtml(p.difficulty)}</small>
            </span>
          </button>`;
      })
      .join("");

    const isDone = active && map[active.id] === "complete";

    return `
      <div class="mock-bar ${expired ? "expired" : ""}">
        <div class="mock-bar-time">
          <span class="mock-bar-label">${expired ? "Time is up" : "Time remaining"}</span>
          <span class="mock-timer" id="mockTimer">${mock.clockText(mock.remainingMs(session))}</span>
        </div>
        <div class="mock-bar-side">
          <span class="mock-progress"><strong>${completedCount()}</strong> / ${list.length} done</span>
          <button class="button button-secondary dark-text" type="button" id="mockEnd">End mock early</button>
        </div>
      </div>
      <div class="mock-run-layout">
        <nav class="mock-switcher" aria-label="Problems in this mock">${switcher}</nav>
        <article class="mock-paper">
          ${
            active
              ? `
            <header class="mock-paper-head">
              <button class="mock-fullscreen" type="button" id="mockFullscreen" title="${fsActive() ? "Exit full screen" : "Full screen this problem"}" aria-pressed="${fsActive() ? "true" : "false"}">
                <svg viewBox="0 0 16 16" aria-hidden="true">${
                  fsActive()
                    ? '<path fill="currentColor" d="M6 2H4.5v1.5H2V5h4V2zm4 0v3h4V3.5h-2.5V2H10zM2 11v1.5h2.5V14H6v-3H2zm8 0v3h1.5v-1.5H14V11h-4z"/>'
                    : '<path fill="currentColor" d="M2 2h4v1.5H3.5V6H2V2zm8 0h4v4h-1.5V3.5H10V2zM2 10h1.5v2.5H6V14H2v-4zm10.5 0H14v4h-4v-1.5h2.5V10z"/>'
                }</svg>
                <span>${fsActive() ? "Exit full screen" : "Full screen"}</span>
              </button>
              <p class="mock-paper-kicker">Problem ${session.activeIndex + 1} of ${list.length} · ${escapeHtml(problemType(active))} · ${escapeHtml(active.difficulty)}</p>
              <h2>${escapeHtml(active.title)}</h2>
              <div class="mock-paper-actions">
                <button class="mock-mark ${isDone ? "done" : ""}" type="button" data-toggle-done="${escapeHtml(active.id)}">
                  ${isDone ? "✓ Marked done" : "Mark as done"}
                </button>
                ${
                  problemType(active) === "Coding"
                    ? `<button class="mock-viewtab ${view === "code" ? "active" : ""}" type="button" id="mockViewTab">
                         ${view === "code" ? "Statement" : "Code"}
                       </button>`
                    : ""
                }
                <button class="mock-download" type="button" data-download="${escapeHtml(active.id)}">Download .ipynb</button>
              </div>
            </header>
            <div class="mock-body ${view === "code" && problemType(active) === "Coding" ? "is-code" : ""}" id="mockBody">${
              view === "code" && problemType(active) === "Coding"
                ? `<iframe class="mock-ide" title="Notebook editor for ${escapeHtml(active.title)}" src="${escapeHtml(
                    `${root}editor/?nb=${encodeURIComponent(notebookId(active))}&embed=1`,
                  )}"></iframe>`
                : problemType(active) === "Theory"
                  ? renderTheoryStatement(active)
                  : `<p class="mock-loading">Loading statement…</p>`
            }</div>
            <nav class="mock-pager">
              <button class="button button-secondary dark-text" type="button" data-go="${session.activeIndex - 1}" ${session.activeIndex === 0 ? "disabled" : ""}>← Previous</button>
              <button class="button button-secondary dark-text" type="button" data-go="${session.activeIndex + 1}" ${session.activeIndex >= list.length - 1 ? "disabled" : ""}>Next →</button>
            </nav>`
              : `<p class="mock-empty">This mock has no problems.</p>`
          }
        </article>
      </div>
    `;
  }

  function renderDone() {
    const list = problems();
    const map = statuses();
    const done = completedCount();
    const used = session.startedAt && session.finishedAt ? session.finishedAt - session.startedAt : 0;
    const limit = session.minutes * 60 * 1000;
    const ranOut = used >= limit;

    return `
      <div class="section-heading compact"><h2>Mock complete</h2></div>
      <div class="mock-summary">
        <div class="mock-stat"><span>Solved</span><strong>${done} / ${list.length}</strong></div>
        <div class="mock-stat"><span>Time used</span><strong>${mock.clockText(Math.min(used, limit))}</strong></div>
        <div class="mock-stat"><span>Limit</span><strong>${session.minutes}m</strong></div>
      </div>
      <p class="helper-text">${
        ranOut ? "You used the full time limit." : `You finished with ${mock.clockText(limit - used)} to spare.`
      } Open any problem below to read the full write-up and its solutions.</p>
      <ul class="mock-review-list">
        ${list
          .map((p, i) => {
            const href = problemHref(p);
            const solved = map[p.id] === "complete";
            return `
              <li class="mock-review-row ${solved ? "done" : ""}">
                <span class="mock-review-mark" aria-hidden="true">${solved ? "✓" : "–"}</span>
                <span class="mock-run-copy">
                  <strong>${i + 1}. ${escapeHtml(p.title)}</strong>
                  <small>${escapeHtml(problemType(p))} · ${escapeHtml(p.difficulty)}</small>
                </span>
                ${href ? `<a class="mock-solution-link" href="${escapeHtml(href)}">View problem &amp; solutions →</a>` : ""}
              </li>`;
          })
          .join("")}
      </ul>
      <div class="mock-actions">
        <a class="button button-primary" href="${root}mock/">Build another mock</a>
        <a class="button button-secondary dark-text" href="${root}problems/">Problem bank</a>
      </div>
    `;
  }

  function render() {
    stopTicker();
    if (session.status === "done") {
      els.shell.innerHTML = renderDone();
      document.title = "Mock complete | USAAIO Guide";
      return;
    }
    els.shell.innerHTML = renderRunning();
    document.title = "Mock in progress | USAAIO Guide";
    startTicker();
    hydrateNotebook();
  }

  // Coding statements come from the .ipynb, so they land after the first paint.
  async function hydrateNotebook() {
    const list = problems();
    const active = list[session.activeIndex];
    if (!active || problemType(active) === "Theory" || view === "code") return;
    const html = await loadNotebookStatement(active);
    const body = document.querySelector("#mockBody");
    // The student may have switched problems or opened the IDE while the fetch
    // was in flight; don't clobber whatever is on screen now.
    if (body && view !== "code" && problems()[session.activeIndex]?.id === active.id) body.innerHTML = html;
  }

  /* --------------------------------- timer --------------------------------- */

  function startTicker() {
    stopTicker();
    ticker = window.setInterval(() => {
      const node = document.querySelector("#mockTimer");
      if (!node) return stopTicker();
      const left = mock.remainingMs(session);
      node.textContent = mock.clockText(left);
      if (left === 0) {
        stopTicker();
        finish();
      }
    }, 250);
  }

  function stopTicker() {
    if (ticker) window.clearInterval(ticker);
    ticker = null;
  }

  function finish() {
    // The summary is a normal page; never leave it stuck in the expanded layout.
    if (fsActive()) {
      els.shell.classList.remove("mock-fs");
      document.body.classList.remove("mock-fs-active");
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    }
    session.status = "done";
    session.finishedAt = Date.now();
    mock.save(session);
    render();
  }

  /* --------------------------------- events -------------------------------- */

  els.shell.addEventListener("click", (event) => {
    const go = event.target.closest("[data-go]");
    if (go && !go.disabled) {
      const index = Number(go.dataset.go);
      const list = problems();
      if (index < 0 || index >= list.length) return;
      session.activeIndex = index;
      view = "statement"; // a new problem always opens on its statement
      mock.save(session);
      render();
      return;
    }

    if (event.target.closest("#mockFullscreen")) {
      setFullscreen(!fsActive());
      return;
    }

    if (event.target.closest("#mockViewTab")) {
      view = view === "code" ? "statement" : "code";
      render();
      return;
    }

    const download = event.target.closest("[data-download]");
    if (download) {
      const problem = problemLookup.get(download.dataset.download);
      if (problem) downloadActive(problem);
      return;
    }

    const toggle = event.target.closest("[data-toggle-done]");
    if (toggle && storage) {
      const id = toggle.dataset.toggleDone;
      const isDone = statuses()[id] === "complete";
      storage.setProblemStatus(id, isDone ? "not-started" : "complete");
      render();
      return;
    }

    if (event.target.closest("#mockEnd")) {
      const left = mock.remainingMs(session);
      if (left > 0 && !window.confirm(`End the mock now? You still have ${mock.clockText(left)} left.`)) return;
      finish();
    }
  });

  /* ---------------------------------- boot --------------------------------- */

  // Nothing to sit — send them back to build a set.
  if (session.status === "setup" || !session.problemIds.length) {
    window.location.replace(`${root}mock/`);
    return;
  }
  // Clock ran out while the tab was closed.
  if (session.status === "running" && mock.remainingMs(session) === 0) {
    session.status = "done";
    session.finishedAt = session.endsAt;
    mock.save(session);
  }
  render();
})();
