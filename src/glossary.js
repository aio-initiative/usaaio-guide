/*
 * The glossary page (glossary/index.html). Renders window.AIO_GLOSSARY_TERMS
 * from content/glossary.js as the site's resource cards, one panel per letter,
 * with a search box and a row of letter chips. Each card links to the module
 * that teaches the term.
 */
(function () {
  if (document.body.dataset.page !== "glossary") return;

  const root = document.body.dataset.root || "";
  const renderers = window.AIO_RENDERERS;
  const escapeHtml = renderers.escapeHtml;
  const modules = new Map(((window.AIO_CONTENT && window.AIO_CONTENT.modules) || []).map((module) => [module.id, module]));
  const entries = (Array.isArray(window.AIO_GLOSSARY_TERMS) ? window.AIO_GLOSSARY_TERMS : [])
    .filter((entry) => entry && entry.term && entry.definition)
    .sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));

  const els = {
    search: document.querySelector("#glossarySearch"),
    letters: document.querySelector("#glossaryLetters"),
    count: document.querySelector("#glossaryCount"),
    list: document.querySelector("#glossaryList"),
    empty: document.querySelector("#glossaryEmpty"),
  };
  if (!els.list) return;

  // Lower case with accents removed, so "naive" finds "naïve".
  const fold = (value) => String(value || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const haystacks = new Map(
    entries.map((entry) => [entry, fold([entry.term, entry.aka, (entry.tags || []).join(" "), entry.definition].join(" "))]),
  );
  const anchor = (entry) =>
    `term-${String(entry.id || entry.term).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

  function letterOf(entry) {
    const first = fold(entry.term).charAt(0).toUpperCase();
    return /[A-Z]/.test(first) ? first : "#";
  }

  function renderCard(entry) {
    const module = entry.moduleId ? modules.get(entry.moduleId) : null;
    const link = module
      ? `<a href="${escapeHtml(`${root}module/?id=${encodeURIComponent(module.id)}`)}">${escapeHtml(module.title)}</a>`
      : "";
    return `
      <article class="resource-card glossary-card" id="${escapeHtml(anchor(entry))}">
        <h3>${renderers.inline(entry.term, root)}</h3>
        ${entry.aka ? `<small class="glossary-aka">${renderers.inline(entry.aka, root)}</small>` : ""}
        <p>${renderers.inline(entry.definition, root)}</p>
        ${link}
      </article>
    `;
  }

  function typeset() {
    if (!window.katex) return;
    els.list.querySelectorAll(".reader-math-inline[data-tex]").forEach((element) => {
      window.katex.render(element.getAttribute("data-tex"), element, { displayMode: false, throwOnError: false });
    });
  }

  function render() {
    const query = fold(els.search ? els.search.value.trim() : "");
    const shown = query ? entries.filter((entry) => haystacks.get(entry).includes(query)) : entries;
    const groups = new Map();
    shown.forEach((entry) => {
      const letter = letterOf(entry);
      if (!groups.has(letter)) groups.set(letter, []);
      groups.get(letter).push(entry);
    });

    els.list.innerHTML = [...groups]
      .map(
        ([letter, items]) => `
          <section class="panel glossary-letter" id="letter-${escapeHtml(letter)}" aria-labelledby="letter-${escapeHtml(letter)}-title">
            <div class="section-heading">
              <h2 id="letter-${escapeHtml(letter)}-title">${escapeHtml(letter)}</h2>
            </div>
            <div class="resource-grid">${items.map(renderCard).join("")}</div>
          </section>
        `,
      )
      .join("");

    if (els.letters) {
      els.letters.innerHTML = [...groups.keys()]
        .map((letter) => `<a class="filter-chip" href="#letter-${escapeHtml(letter)}">${escapeHtml(letter)}</a>`)
        .join("");
    }
    if (els.count) {
      els.count.textContent = query
        ? `${shown.length} of ${entries.length} terms`
        : `${entries.length} terms`;
    }
    if (els.empty) els.empty.hidden = shown.length > 0;
    typeset();
  }

  if (els.search) {
    const initial = new URLSearchParams(window.location.search).get("q");
    if (initial) els.search.value = initial;
    els.search.addEventListener("input", render);
  }

  render();

  // The cards are built after load, so the browser's own jump to a #term-
  // link has nothing to land on yet.
  if (window.location.hash.startsWith("#term-") || window.location.hash.startsWith("#letter-")) {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ block: "start" });
  }
})();
