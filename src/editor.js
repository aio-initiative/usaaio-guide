(function () {
  if (document.body.dataset.page !== "editor") return;

  const root = document.body.dataset.root || "";
  const params = new URLSearchParams(window.location.search);
  const notebookId = (params.get("nb") || "").replace(/[^a-z0-9-]/g, "");
  // ?embed=1 is used by the Mock Arena, which frames this editor as its "Code"
  // tab. It drops the site chrome AND strips the Solution cell, so a mock in
  // progress cannot reach the answer through the IDE.
  const EMBED = params.get("embed") === "1";
  const DRAFT_KEY = `usaaio-editor-draft-v2:${notebookId}`;
  const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";

  const els = {
    title: document.querySelector("#editor-title"),
    subtitle: document.querySelector("#editorSubtitle"),
    toolbar: document.querySelector("#editorToolbar"),
    note: document.querySelector("#editorNote"),
    cells: document.querySelector("#editorCells"),
    empty: document.querySelector("#editorEmptyState"),
    kernel: document.querySelector("#kernelStatus"),
    runAll: document.querySelector("#runAllBtn"),
    reset: document.querySelector("#resetBtn"),
    download: document.querySelector("#downloadBtn"),
  };

  let originalNotebook = null;
  let cells = [];          // [{ type: "markdown" | "code", source: string, count?: number }]
  let pyodide = null;
  let pyodideLoading = null;
  let running = false;
  let execCounter = 0;

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  /* --------------------------- syntax highlighting -------------------------- */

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
    return `<span class="tok-${kind}">${escapeHtml(text)}</span>`;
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

  function renderTex(tex, displayMode) {
    if (!window.katex) return `<code>${escapeHtml(tex)}</code>`;
    return window.katex.renderToString(tex, { displayMode, throwOnError: false });
  }

  /* Small markdown renderer: enough for the problem statements
     (headings, bold/italic/code, fenced code blocks, lists, tables, math, paragraphs). */
  function renderMarkdown(md) {
    const lines = md.split("\n");
    const out = [];
    let inCode = false;
    let codeLang = "";
    let codeBuf = [];
    let listBuf = [];
    let orderedBuf = [];
    let paraBuf = [];

    // Code and math are held back behind placeholders so emphasis cannot reach
    // inside them, and `$` inside a code span is never read as a delimiter.
    function inline(text) {
      const held = [];
      const hold = (html) => `\u241f${held.push(html) - 1}\u241f`;
      let s = String(text)
        .replace(/`([^`]+)`/g, (match, code) => hold(`<code>${escapeHtml(code)}</code>`))
        .replace(/(^|[^\\])\$([^$]+?)(?<!\\)\$/g, (match, lead, tex) => lead + hold(renderTex(tex, false)));
      s = escapeHtml(s).replaceAll("\\$", "$");
      s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
      s = s.replace(/&amp;nbsp;/g, "&nbsp;");
      return s.replace(/\u241f(\d+)\u241f/g, (match, index) => held[Number(index)]);
    }
    function tableRow(line, tag) {
      const cells = line.trim().replace(/^\||\|$/g, "").split("|");
      return `<tr>${cells.map((cell) => `<${tag}>${inline(cell.trim())}</${tag}>`).join("")}</tr>`;
    }
    function flushPara() {
      if (paraBuf.length) {
        out.push(`<p>${inline(paraBuf.join(" "))}</p>`);
        paraBuf = [];
      }
    }
    function flushList() {
      if (listBuf.length) {
        out.push(`<ul>${listBuf.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`);
        listBuf = [];
      }
      if (orderedBuf.length) {
        out.push(`<ol>${orderedBuf.map((item) => `<li>${inline(item)}</li>`).join("")}</ol>`);
        orderedBuf = [];
      }
    }

    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      if (line.trim().startsWith("```")) {
        if (inCode) {
          const body = codeBuf.join("\n");
          const html = codeLang === "python" ? highlightPython(body) : escapeHtml(body);
          out.push(`<pre class="md-code"><code>${html}</code></pre>`);
          codeBuf = [];
          inCode = false;
        } else {
          flushPara();
          flushList();
          inCode = true;
          codeLang = line.trim().slice(3).trim().toLowerCase();
        }
        continue;
      }
      if (inCode) {
        codeBuf.push(line);
        continue;
      }
      const display = line.trim().match(/^\$\$(.*?)(\$\$)?$/);
      if (display) {
        flushPara();
        flushList();
        const tex = [display[1]];
        if (!display[2]) {
          i += 1;
          while (i < lines.length && !lines[i].trim().endsWith("$$")) tex.push(lines[i++]);
          if (i < lines.length) tex.push(lines[i].trim().slice(0, -2));
        }
        out.push(`<div class="editor-md-tex">${renderTex(tex.join("\n"), true)}</div>`);
        continue;
      }
      if (/^\s*\|.*\|\s*$/.test(line) && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1] || "")) {
        flushPara();
        flushList();
        const rows = [`<thead>${tableRow(line, "th")}</thead>`];
        i += 2;
        while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) rows.push(tableRow(lines[i++], "td"));
        i -= 1;
        out.push(`<div class="editor-md-table"><table>${rows.join("")}</table></div>`);
        continue;
      }
      const heading = line.match(/^(#{1,4})\s+(.*)$/);
      if (heading) {
        flushPara();
        flushList();
        const level = Math.min(heading[1].length + 1, 5); // demote: nb h1 -> page h2
        out.push(`<h${level}>${inline(heading[2])}</h${level}>`);
        continue;
      }
      const listItem = line.match(/^\s*[-*]\s+(.*)$/);
      if (listItem) {
        flushPara();
        listBuf.push(listItem[1]);
        continue;
      }
      const orderedItem = line.match(/^\s*\d+[.)]\s+(.*)$/);
      if (orderedItem) {
        flushPara();
        orderedBuf.push(orderedItem[1]);
        continue;
      }
      if (!line.trim()) {
        flushPara();
        flushList();
        continue;
      }
      if (listBuf.length) {
        // continuation of the previous bullet
        listBuf[listBuf.length - 1] += ` ${line.trim()}`;
        continue;
      }
      if (orderedBuf.length) {
        orderedBuf[orderedBuf.length - 1] += ` ${line.trim()}`;
        continue;
      }
      paraBuf.push(line.trim());
    }
    if (inCode) out.push(`<pre class="md-code"><code>${escapeHtml(codeBuf.join("\n"))}</code></pre>`);
    flushPara();
    flushList();
    return out.join("\n");
  }

  /* ------------------------------ persistence ------------------------------ */

  function saveDraft() {
    try {
      const plain = cells.map((cell) => ({ type: cell.type, source: cell.source }));
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(plain));
    } catch (error) {
      /* storage full or blocked: editing still works, just not persisted */
    }
  }

  function loadDraft() {
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return null;
      return parsed.filter((cell) => cell && typeof cell.source === "string");
    } catch (error) {
      return null;
    }
  }

  function cellsFromNotebook(nb) {
    return nb.cells.map((cell) => ({
      type: cell.cell_type === "markdown" ? "markdown" : "code",
      source: Array.isArray(cell.source) ? cell.source.join("") : String(cell.source || ""),
    }));
  }

  // Same test renderCells() uses to spoiler-protect the solution, applied as a
  // hard filter in embed mode. Also run over restored drafts, since a draft
  // saved outside a mock still carries the cell.
  function stripSolutions(list) {
    return list.filter((cell) => !(cell.type === "markdown" && /^##\s+Solution\b/.test(cell.source.trim())));
  }

  /* -------------------------------- rendering ------------------------------ */

  function autoSize(textarea) {
    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight + 4}px`;
  }

  function countLabel(cell) {
    return cell.count ? `[${cell.count}]` : "[ ]";
  }

  function renderCells() {
    els.cells.innerHTML = "";
    cells.forEach((cell, index) => {
      const wrap = document.createElement("div");
      wrap.className = `editor-cell editor-cell-${cell.type}`;
      wrap.dataset.index = String(index);
      wrap.style.animationDelay = `${Math.min(index * 40, 320)}ms`;

      const gutter = document.createElement("div");
      gutter.className = "cell-gutter";
      const main = document.createElement("div");
      main.className = "cell-main";

      if (cell.type === "markdown") {
        const body = document.createElement("div");
        body.className = "editor-md";
        if (/^##\s+Solution\b/.test(cell.source.trim())) {
          // Spoiler-protect the solution: collapsed until the student opts in.
          const inner = renderMarkdown(cell.source.trim().replace(/^##\s+Solution[^\n]*\n?/, ""));
          body.innerHTML = `
            <details class="editor-solution">
              <summary>Solution — try the problem before peeking</summary>
              ${inner}
            </details>
          `;
        } else {
          body.innerHTML = renderMarkdown(cell.source);
        }
        main.appendChild(body);
      } else {
        const runBtn = document.createElement("button");
        runBtn.type = "button";
        runBtn.className = "cell-run";
        runBtn.title = "Run cell (Shift+Enter)";
        runBtn.setAttribute("aria-label", `Run code cell ${index + 1}`);
        runBtn.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.2 3.4a.6.6 0 0 1 .91-.51l7.2 4.6a.6.6 0 0 1 0 1.02l-7.2 4.6a.6.6 0 0 1-.91-.51z"/></svg>';
        runBtn.addEventListener("click", () => runCell(index));
        const count = document.createElement("span");
        count.className = "cell-count";
        count.textContent = countLabel(cell);
        gutter.appendChild(runBtn);
        gutter.appendChild(count);

        const editorWrap = document.createElement("div");
        editorWrap.className = "cell-editor";
        const highlight = document.createElement("pre");
        highlight.className = "editor-highlight";
        highlight.setAttribute("aria-hidden", "true");
        const highlightCode = document.createElement("code");
        highlight.appendChild(highlightCode);

        const textarea = document.createElement("textarea");
        textarea.className = "editor-code";
        textarea.spellcheck = false;
        textarea.value = cell.source;
        textarea.setAttribute("aria-label", `Code cell ${index + 1}`);

        const syncHighlight = () => {
          highlightCode.innerHTML = `${highlightPython(textarea.value)}\n`;
        };
        syncHighlight();

        textarea.addEventListener("input", () => {
          cells[index].source = textarea.value;
          syncHighlight();
          autoSize(textarea);
          saveDraft();
        });
        textarea.addEventListener("keydown", (event) => {
          if (event.key === "Tab") {
            event.preventDefault();
            const start = textarea.selectionStart;
            const end = textarea.selectionEnd;
            textarea.value = `${textarea.value.slice(0, start)}    ${textarea.value.slice(end)}`;
            textarea.selectionStart = textarea.selectionEnd = start + 4;
            cells[index].source = textarea.value;
            syncHighlight();
            saveDraft();
          }
          if (event.key === "Enter" && event.shiftKey) {
            event.preventDefault();
            runCell(index);
          }
        });

        editorWrap.appendChild(highlight);
        editorWrap.appendChild(textarea);
        main.appendChild(editorWrap);

        const output = document.createElement("div");
        output.className = "editor-output";
        output.hidden = true;
        main.appendChild(output);

        window.requestAnimationFrame(() => autoSize(textarea));
      }

      wrap.appendChild(gutter);
      wrap.appendChild(main);
      els.cells.appendChild(wrap);
    });
  }

  function outputElement(index) {
    const wrap = els.cells.querySelector(`[data-index="${index}"]`);
    return wrap ? wrap.querySelector(".editor-output") : null;
  }

  function appendOutput(el, text, kind) {
    if (!el) return;
    el.hidden = false;
    const pre = document.createElement("pre");
    pre.className = kind === "error" ? "editor-output-error" : "editor-output-text";
    pre.textContent = text;
    el.appendChild(pre);
  }

  /* -------------------------------- execution ------------------------------ */

  function setKernelStatus(text, busy) {
    if (els.kernel) {
      els.kernel.textContent = `Python: ${text}`;
      els.kernel.classList.toggle("busy", Boolean(busy));
    }
  }

  // Two gaps in the Pyodide distribution that notebooks run straight into:
  // seaborn is not bundled but installs from PyPI, and plt.close() raises for a
  // figure never shown and deletes one that was, so it is made a no-op here.
  let seabornReady = false;
  let closePatched = false;
  async function prepareForCell(instance, source) {
    if (!seabornReady && /^\s*(?:import|from)\b.*\bseaborn\b/m.test(source)) {
      await instance.loadPackage("micropip");
      await instance.pyimport("micropip").install("seaborn");
      seabornReady = true;
    }
    if (!closePatched && /\b(matplotlib|seaborn|plt)\b/.test(source)) {
      await instance.loadPackage("matplotlib");
      instance.runPython(`
from matplotlib_pyodide.browser_backend import FigureCanvasWasm
FigureCanvasWasm.destroy = lambda self, *args, **kwargs: None
`, { globals: instance.toPy({}) });
      closePatched = true;
    }
  }

  function ensurePyodide() {
    if (pyodide) return Promise.resolve(pyodide);
    if (pyodideLoading) return pyodideLoading;
    setKernelStatus("downloading runtime (~30-60s on first use)...", true);
    pyodideLoading = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = PYODIDE_URL;
      script.onload = () => {
        window
          .loadPyodide()
          .then((instance) => {
            // pandas in Pyodide warns that PyArrow is missing on every import;
            // PyArrow is not installable here, so silence that specific warning
            instance.runPython(
              'import warnings\n' +
              'warnings.filterwarnings("ignore", message="(?s).*[Pp]yarrow", category=DeprecationWarning)\n'
            );
            pyodide = instance;
            setKernelStatus("ready", false);
            resolve(instance);
          })
          .catch(reject);
      };
      script.onerror = () => reject(new Error("Could not download the Python runtime. Check your internet connection."));
      document.head.appendChild(script);
    }).catch((error) => {
      pyodideLoading = null;
      setKernelStatus("failed to start", false);
      throw error;
    });
    return pyodideLoading;
  }

  async function runCell(index) {
    if (running) return;
    const cell = cells[index];
    if (!cell || cell.type !== "code") return;
    const cellEl = els.cells.querySelector(`[data-index="${index}"]`);
    const out = outputElement(index);
    if (out) {
      out.innerHTML = "";
      out.hidden = true;
    }
    if (cellEl) cellEl.classList.add("running");

    let instance;
    try {
      instance = await ensurePyodide();
    } catch (error) {
      if (cellEl) cellEl.classList.remove("running");
      appendOutput(out, String(error.message || error), "error");
      return;
    }

    running = true;
    setKernelStatus(`running cell ${index + 1}...`, true);
    // matplotlib's pyodide backend appends figures to this element
    document.pyodideMplTarget = out;

    instance.setStdout({ batched: (text) => appendOutput(out, text, "text") });
    instance.setStderr({ batched: (text) => appendOutput(out, text, "error") });

    try {
      await instance.loadPackagesFromImports(cell.source);
      await prepareForCell(instance, cell.source);
      const result = await instance.runPythonAsync(cell.source);
      if (result !== undefined && result !== null) {
        appendOutput(out, String(result), "text");
        if (result && typeof result.destroy === "function") result.destroy();
      }
      if (out && out.hidden) {
        appendOutput(out, "✓ cell finished (no output)", "text");
      }
    } catch (error) {
      appendOutput(out, String(error.message || error), "error");
    } finally {
      running = false;
      execCounter += 1;
      cell.count = execCounter;
      if (cellEl) {
        cellEl.classList.remove("running");
        const countEl = cellEl.querySelector(".cell-count");
        if (countEl) countEl.textContent = countLabel(cell);
      }
      setKernelStatus("ready", false);
    }
  }

  async function runAll() {
    for (let index = 0; index < cells.length; index += 1) {
      if (cells[index].type !== "code") continue;
      // eslint-disable-next-line no-await-in-loop
      await runCell(index);
    }
  }

  /* --------------------------------- actions ------------------------------- */

  function resetNotebook() {
    if (!originalNotebook) return;
    const confirmed = window.confirm("Reset the notebook to the original problem? Your edits in this browser will be discarded.");
    if (!confirmed) return;
    cells = cellsFromNotebook(originalNotebook);
    try {
      window.localStorage.removeItem(DRAFT_KEY);
    } catch (error) {
      /* ignore */
    }
    renderCells();
  }

  function downloadNotebook() {
    const nb = {
      nbformat: 4,
      nbformat_minor: 5,
      metadata: (originalNotebook && originalNotebook.metadata) || {},
      cells: cells.map((cell) => {
        const base = {
          cell_type: cell.type,
          metadata: {},
          source: cell.source.split(/(?<=\n)/),
        };
        if (cell.type === "code") {
          base.execution_count = null;
          base.outputs = [];
        }
        return base;
      }),
    };
    const blob = new Blob([JSON.stringify(nb, null, 1)], { type: "application/x-ipynb+json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${notebookId || "notebook"}.ipynb`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  /* ---------------------------------- boot --------------------------------- */

  function showMissing() {
    if (els.title) els.title.textContent = "Notebook not found";
    if (els.subtitle) els.subtitle.textContent = "";
    if (els.empty) els.empty.hidden = false;
  }

  async function boot() {
    if (!notebookId) {
      showMissing();
      return;
    }
    let nb;
    try {
      const response = await fetch(`${root}notebooks/${notebookId}.ipynb`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      nb = await response.json();
    } catch (error) {
      showMissing();
      return;
    }

    originalNotebook = nb;
    const meta = (nb.metadata && nb.metadata.usaaio) || {};
    const problemData = window.AIO_PROBLEMS || { problems: [] };
    const problem = problemData.problems.find((item) => item.url && item.url.includes(`nb=${notebookId}`));

    if (els.title) els.title.textContent = meta.title || notebookId;
    if (els.subtitle && problem) {
      els.subtitle.textContent = `${problem.difficulty} · ${problem.moduleId} · edits autosave in this browser`;
    }
    document.title = `${meta.title || notebookId} | USAAIO Guide`;

    cells = loadDraft() || cellsFromNotebook(nb);
    if (EMBED) {
      document.body.classList.add("editor-embed");
      // Code only. The Mock Arena renders the write-up in its own Statement
      // tab, so repeating it here is noise — and dropping every markdown cell
      // also removes the Solution, on top of the explicit guard.
      cells = stripSolutions(cells).filter((cell) => cell.type === "code");
    }
    if (els.toolbar) els.toolbar.hidden = false;
    if (els.note) els.note.hidden = false;
    renderCells();

    if (els.runAll) els.runAll.addEventListener("click", runAll);
    if (els.reset) els.reset.addEventListener("click", resetNotebook);
    if (els.download) els.download.addEventListener("click", downloadNotebook);
  }

  boot();
})();
