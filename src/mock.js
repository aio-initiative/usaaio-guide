/*
 * Mock Arena — setup page.
 *
 * Builds the set (time limit + problems), then hands off to /mock/run/, which
 * owns the sitting itself. Shared state lives in src/mock-session.js.
 */
(function () {
  if (document.body.dataset.page !== "mock") return;

  const mock = window.AIO_MOCK;
  const els = { arena: document.querySelector("#mockArena") };
  if (!els.arena || !mock) return;

  const MAX_RESULTS = 8;
  // Sized against the real papers: Round 1 runs for hours and each Round 2 day
  // is a half-day sitting, so the quick picks start where a serious set starts.
  const QUICK_MINUTES = [60, 90, 120, 180, 240, 300];

  // Three tiers over the bank's four difficulty labels — "Hard" folds in the
  // handful of "Very Hard" problems so nothing is unreachable.
  const RANDOM_TIERS = [
    { id: "easy", label: "Easy", levels: ["Easy"] },
    { id: "medium", label: "Medium", levels: ["Medium"] },
    { id: "hard", label: "Hard", levels: ["Hard", "Very Hard"] },
  ];
  const RANDOM_COUNT = 5;

  const problemData = window.AIO_PROBLEMS || { problems: [] };
  const catalog = window.AIO_CONTENT || { modules: [] };
  const moduleLookup = new Map((catalog.modules || []).map((m) => [m.id, m]));
  const problemLookup = new Map(problemData.problems.map((p) => [p.id, p]));
  const knownIds = new Set(problemLookup.keys());

  let session = mock.load(knownIds);
  let query = "";

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  const problemType = (p) => (p.tags.includes("Theory") ? "Theory" : "Coding");
  const selectedProblems = () => session.problemIds.map((id) => problemLookup.get(id)).filter(Boolean);
  const tierPool = (tier) => problemData.problems.filter((p) => tier.levels.includes(p.difficulty));

  // Fisher-Yates on a copy, so the pool itself is never reordered.
  function sample(list, n) {
    const pool = [...list];
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, n);
  }

  function searchResults() {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return problemData.problems
      .filter((problem) => {
        if (session.problemIds.includes(problem.id)) return false;
        const module = moduleLookup.get(problem.moduleId);
        const haystack = `${problem.title} ${problem.difficulty} ${problem.tags.join(" ")} ${
          module ? module.title : ""
        }`.toLowerCase();
        return haystack.includes(q);
      })
      .slice(0, MAX_RESULTS);
  }

  function render() {
    const results = searchResults();
    const chosen = selectedProblems();

    const quick = QUICK_MINUTES.map(
      (m) => `<button class="mock-quick ${session.minutes === m ? "active" : ""}" type="button" data-minutes="${m}">${m}m</button>`,
    ).join("");

    const generators = RANDOM_TIERS.map((tier) => {
      const pool = tierPool(tier).length;
      return `<button class="mock-generator" type="button" data-random="${escapeHtml(tier.id)}" ${pool ? "" : "disabled"}>
          ${escapeHtml(tier.label)} <small>${pool ? `${Math.min(RANDOM_COUNT, pool)} from ${pool}` : "none available"}</small>
        </button>`;
    }).join("");

    const resultList = query.trim()
      ? results.length
        ? results
            .map(
              (p) => `
                <li>
                  <button class="mock-result" type="button" data-add="${escapeHtml(p.id)}">
                    <span class="mock-result-copy">
                      <strong>${escapeHtml(p.title)}</strong>
                      <small>${escapeHtml(problemType(p))} · ${escapeHtml(p.difficulty)} · ${escapeHtml(
                        moduleLookup.get(p.moduleId)?.title || p.moduleId,
                      )}</small>
                    </span>
                    <span class="mock-result-add" aria-hidden="true">+</span>
                  </button>
                </li>`,
            )
            .join("")
        : `<li class="mock-empty">No unadded problems match “${escapeHtml(query.trim())}”.</li>`
      : "";

    const chosenList = chosen.length
      ? chosen
          .map(
            (p, i) => `
              <li class="mock-chosen">
                <span class="mock-chosen-index">${i + 1}</span>
                <span class="mock-chosen-copy">
                  <strong>${escapeHtml(p.title)}</strong>
                  <small>${escapeHtml(problemType(p))} · ${escapeHtml(p.difficulty)}</small>
                </span>
                <button class="mock-remove" type="button" data-remove="${escapeHtml(p.id)}" aria-label="Remove ${escapeHtml(p.title)}">×</button>
              </li>`,
          )
          .join("")
      : `<li class="mock-empty">No problems yet — search above, or generate a random set.</li>`;

    els.arena.innerHTML = `
      <div class="section-heading compact"><h2>Set up your mock</h2></div>

      <div class="mock-block">
        <label class="mock-label" for="mockMinutes">Time limit</label>
        <div class="mock-duration">
          <input class="mock-minutes" id="mockMinutes" type="number" min="1" max="${mock.MAX_MINUTES}" step="1" value="${escapeHtml(session.minutes)}" aria-label="Time limit in minutes" />
          <span class="mock-unit">minutes</span>
          <div class="mock-quick-row">${quick}</div>
        </div>
      </div>

      <div class="mock-block">
        <label class="mock-label" for="mockSearch">Add problems</label>
        <label class="problems-search mock-search">
          <span class="sr-only">Search the problem bank</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></svg>
          <input id="mockSearch" type="search" placeholder="Search by title, topic, or difficulty" value="${escapeHtml(query)}" />
        </label>
        ${resultList ? `<ul class="mock-results">${resultList}</ul>` : ""}
        <p class="mock-label subtle">Or generate a random set</p>
        <div class="mock-generators">${generators}</div>
        <p class="helper-text mock-hint">Picks ${RANDOM_COUNT} problems at random from that difficulty and replaces your set. Click again to re-roll — your time limit is left alone.</p>
      </div>

      <div class="mock-block">
        <div class="mock-chosen-head">
          <span class="mock-label">Your set</span>
          <span class="mock-count">${chosen.length} problem${chosen.length === 1 ? "" : "s"}</span>
        </div>
        <ul class="mock-chosen-list">${chosenList}</ul>
      </div>

      <div class="mock-actions">
        <button class="button button-primary" type="button" id="mockStart" ${chosen.length ? "" : "disabled"}>
          Start ${escapeHtml(session.minutes)}-minute mock
        </button>
        ${chosen.length ? `<button class="button button-secondary dark-text" type="button" id="mockClear">Clear set</button>` : ""}
      </div>
      <p class="helper-text">Starting opens the mock interface, where problem statements are shown without solutions.</p>
    `;
  }

  function update(mutate) {
    mutate();
    mock.save(session);
    render();
  }

  els.arena.addEventListener("click", (event) => {
    const add = event.target.closest("[data-add]");
    if (add) {
      const id = add.dataset.add;
      return update(() => {
        if (!session.problemIds.includes(id)) session.problemIds.push(id);
      });
    }

    const remove = event.target.closest("[data-remove]");
    if (remove) {
      const id = remove.dataset.remove;
      return update(() => {
        session.problemIds = session.problemIds.filter((item) => item !== id);
      });
    }

    const minutes = event.target.closest("[data-minutes]");
    if (minutes) {
      return update(() => {
        session.minutes = Number(minutes.dataset.minutes);
      });
    }

    const random = event.target.closest("[data-random]");
    if (random) {
      const tier = RANDOM_TIERS.find((t) => t.id === random.dataset.random);
      if (!tier) return;
      const picked = sample(tierPool(tier), RANDOM_COUNT);
      if (!picked.length) return;
      // Replaces the set (so clicking again re-rolls) but leaves the time limit
      // alone — choosing the duration is the student's call.
      return update(() => {
        session.problemIds = picked.map((p) => p.id);
      });
    }

    if (event.target.closest("#mockClear")) {
      return update(() => {
        session.problemIds = [];
      });
    }

    if (event.target.closest("#mockStart")) {
      if (!session.problemIds.length) return;
      session.status = "running";
      session.activeIndex = 0;
      session.startedAt = Date.now();
      session.endsAt = Date.now() + session.minutes * 60 * 1000;
      session.finishedAt = null;
      mock.save(session);
      window.location.href = "run/";
    }
  });

  els.arena.addEventListener("input", (event) => {
    if (event.target.matches("#mockSearch")) {
      query = event.target.value;
      render();
      // Re-focus and restore the caret, since render() replaced the input.
      const field = document.querySelector("#mockSearch");
      if (field) {
        field.focus();
        field.setSelectionRange(field.value.length, field.value.length);
      }
      return;
    }
    if (event.target.matches("#mockMinutes")) {
      const value = Number(event.target.value);
      if (!Number.isFinite(value) || value <= 0) return;
      session.minutes = Math.min(Math.round(value), mock.MAX_MINUTES);
      mock.save(session);
      const startButton = document.querySelector("#mockStart");
      if (startButton) startButton.textContent = `Start ${session.minutes}-minute mock`;
      document.querySelectorAll("[data-minutes]").forEach((chip) => {
        chip.classList.toggle("active", Number(chip.dataset.minutes) === session.minutes);
      });
    }
  });

  // A mock already under way belongs on the run page, not back at setup.
  if (session.status === "running" && mock.remainingMs(session) > 0) {
    window.location.replace("run/");
    return;
  }
  if (session.status !== "setup") {
    session.status = "setup";
    mock.save(session);
  }
  render();
})();
