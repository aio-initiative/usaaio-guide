(function () {
  const content = window.AIO_CONTENT;
  const ordering = window.AIO_ORDERING;
  // Full lesson bodies are large, so content/lessons.js is only loaded by the
  // two pages that read them: the module reader and global search.
  const lessons = (window.AIO_LESSONS || { lessons: {} }).lessons;
  const problemData = window.AIO_PROBLEMS;
  const siteData = window.AIO_SITE_DATA;
  const renderers = window.AIO_RENDERERS;
  const storage = window.AIO_PROGRESS;

  const page = document.body.dataset.page || "home";
  const root = document.body.dataset.root || "";
  const sectionId = document.body.dataset.section || "";
  const params = new URLSearchParams(window.location.search);
  // Links from the old USAAIO Guide carry module ids that were merged or
  // renamed; send them to the module that holds that material now.
  if (page === "module" && params.get("id")) {
    const resolvedId = storage.resolveModuleId(params.get("id"));
    if (resolvedId !== params.get("id")) {
      params.set("id", resolvedId);
      window.history.replaceState(null, "", `${window.location.pathname}?${params}${window.location.hash}`);
    }
  }
  const SUPABASE_URL = "https://tjrkhyvfrqeuasmgaerg.supabase.co";
  const SUPABASE_ANON_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRqcmtoeXZmcnFldWFzbWdhZXJnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODcyMzgxMDcsImV4cCI6MjEwMjgxNDEwN30._RPC-2UkJsDS70Sc-nWsVjhalShLHgH7qjrz-PnUvnI";
  const SUPABASE_CDN = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
  const AUTH_PROVIDERS = ["google", "github"];

  let authIdentitiesUserId = "";
  let authIdentities = [];
  let authIdentitiesLoading = false;
  let authIdentitiesError = "";

  const state = {
    filter: sectionId || "all",
    problemFilter: "all",
    problemPage: 1,
    problemTypeFilter: params.get("type") || "all",
    problemStatusFilter: params.get("status") || "all",
    problemModuleFilter: storage.resolveModuleId(params.get("module")) || "all",
    problemSectionFilter: params.get("section") || "all",
    problemSort: "relevance",
    problemShuffle: null,
    search: "",
    problemSearch: params.get("q") || "",
    globalSearch: params.get("q") || "",
    searchFilter: params.get("type") || "all",
    selectedModuleId: params.get("id") || "programming-essentials",
    plannerTab: "module",
    plannerSearch: "",
    appState: storage.loadState(),
  };

  const moduleLookup = new Map(content.modules.map((module) => [module.id, module]));
  const problemLookup = new Map(problemData.problems.map((problem) => [problem.id, problem]));

  const els = {
    navToggle: document.querySelector(".nav-toggle"),
    navLinks: document.querySelector("#site-menu"),
    dashboardGrid: document.querySelector("#dashboardGrid"),
    plannerLibrary: document.querySelector("#plannerLibrary"),
    plannerBoard: document.querySelector("#plannerBoard"),
    plannerSearch: document.querySelector("#plannerSearch"),
    plannerCount: document.querySelector("#plannerCount"),
    clearPlan: document.querySelector("#clearPlan"),
    moduleGrid: document.querySelector("#moduleGrid"),
    emptyState: document.querySelector("#emptyState"),
    moduleSearch: document.querySelector("#moduleSearch"),
    filterRow: document.querySelector("#filterRow"),
    sectionProgressCards: document.querySelector("#sectionProgressCards"),
    sectionRoadmap: document.querySelector("#sectionRoadmap"),
    moduleReader: document.querySelector("#moduleReader"),
    problemSearch: document.querySelector("#problemSearch"),
    problemTypeFilter: document.querySelector("#problemTypeFilter"),
    problemStatusFilter: document.querySelector("#problemStatusFilter"),
    problemDifficultyFilter: document.querySelector("#problemDifficultyFilter"),
    problemModuleFilter: document.querySelector("#problemModuleFilter"),
    problemSectionFilter: document.querySelector("#problemSectionFilter"),
    problemSort: document.querySelector("#problemSort"),
    problemTable: document.querySelector("#problemTable"),
    problemPager: document.querySelector("#problemPager"),
    problemPageInfo: document.querySelector("#problemPageInfo"),
    problemEmptyState: document.querySelector("#problemEmptyState"),
    globalSearch: document.querySelector("#globalSearch"),
    searchFilterRow: document.querySelector("#searchFilterRow"),
    searchResults: document.querySelector("#searchResults"),
    searchEmptyState: document.querySelector("#searchEmptyState"),
    resourceGrid: document.querySelector("#resourceGrid"),
    seasonTimeline: document.querySelector("#seasonTimeline"),
    checklist: document.querySelector("#contestChecklist"),
    scratchpadInput: document.querySelector("#scratchpadInput"),
    scratchpadSaved: document.querySelector("#scratchpadSaved"),
    sectionTitle: document.querySelector("#sectionTitle"),
    sectionDescription: document.querySelector("#sectionDescription"),
  };

  function orderedModules() {
    const ids = [];
    ordering.sections.forEach((id) => {
      ordering.sectionOrdering[id].chapters.forEach((chapter) => {
        chapter.items.forEach((moduleId) => ids.push(moduleId));
      });
    });
    return ids.map((id) => moduleLookup.get(id)).filter(Boolean);
  }

  const moduleOrder = orderedModules();

  function localPath(path) {
    return `${root}${path}`;
  }

  function navLink(path, label, pageId) {
    const active = page === pageId ? "active" : "";
    return `<a class="${active}" href="${localPath(path)}">${label}</a>`;
  }

  function navSearchLink() {
    const active = page === "search" ? "active" : "";
    return `
      <a class="nav-search ${active}" href="${localPath("search/")}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 21-4.35-4.35M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z" /></svg>
        <span>Search</span>
      </a>
    `;
  }

  // The planner stays reachable by direct link only; the dashboard is in the nav.
  const SHOW_DASHBOARD = true;
  const SHOW_PLANNER = false;

  function renderTopNav() {
    if (!els.navLinks) return;
    const guideActive = page === "planner" || page === "section";
    const resourcesActive = page === "resources" || page === "mock" || page === "official" || page === "glossary";
    els.navLinks.innerHTML = `
      ${SHOW_DASHBOARD ? navLink("dashboard/", "Dashboard", "dashboard") : ""}
      <details class="nav-menu ${guideActive ? "active" : ""}">
        <summary>Sections</summary>
        <div class="nav-menu-panel">
          ${SHOW_PLANNER ? navLink("planner/", "Planner", "planner") : ""}
          ${navLink("round1/", "Round 1", sectionId === "round1" ? "section" : "round1")}
          ${navLink("round2/", "Round 2", sectionId === "round2" ? "section" : "round2")}
          ${navLink("camp/", "Camp", sectionId === "camp" ? "section" : "camp")}
          ${navLink("advanced/", "Advanced", sectionId === "advanced" ? "section" : "advanced")}
        </div>
      </details>
      ${navLink("problems/", "Problems", "problems")}
      <details class="nav-menu ${resourcesActive ? "active" : ""}">
        <summary>Resources</summary>
        <div class="nav-menu-panel">
          ${navLink("mock/", "Timed Mock", "mock")}
          ${navLink("resources/", "Resource Shelf", "resources")}
          ${navLink("official/", "USAAIO Links", "official")}
          ${navLink("glossary/", "Glossary", "glossary")}
          ${SHOW_PLANNER ? navLink("planner/", "Planner", "planner") : ""}
        </div>
      </details>
      ${navLink("about/", "About", "about")}
      ${navLink("contact/", "Contact Us", "contact")}
      <span class="nav-divider" aria-hidden="true"></span>
      ${navSearchLink()}
      <span class="nav-auth" id="authNavSlot">
        <button class="nav-login-button" type="button" data-auth-open>Login</button>
      </span>
    `;
  }

  function loadSupabaseClient() {
    if (window.supabase && window.supabase.createClient) return Promise.resolve(window.supabase);
    if (window.AIO_SUPABASE_LOADING) return window.AIO_SUPABASE_LOADING;
    window.AIO_SUPABASE_LOADING = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SUPABASE_CDN;
      script.async = true;
      script.onload = () => {
        if (window.supabase && window.supabase.createClient) resolve(window.supabase);
        else reject(new Error("Supabase client did not load."));
      };
      script.onerror = () => reject(new Error("Could not load Supabase client."));
      document.head.appendChild(script);
    });
    return window.AIO_SUPABASE_LOADING;
  }

  function authRedirectUrl() {
    return new URL(root || "./", window.location.href).href;
  }

  const AUTH_CONTROL_SELECTOR = "#authNavSlot, [data-auth-open], [data-auth-login], [data-auth-logout], [data-auth-status]";

  function displayUser(user) {
    if (!user) return "";
    return (
      user.user_metadata?.user_name ||
      user.user_metadata?.preferred_username ||
      user.user_metadata?.full_name ||
      user.email ||
      "Signed in"
    );
  }

  function authProviderLabel(provider) {
    return provider === "google" ? "Google" : "GitHub";
  }

  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, (char) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      };
      return entities[char];
    });
  }

  function updateAuthUi(session, statusText) {
    const user = session && session.user;
    window.AIO_AUTH_SESSION = session || null;
    const navSlot = document.querySelector("#authNavSlot");
    if (navSlot) {
      const userLabel = escapeHtml(displayUser(user));
      navSlot.innerHTML = user
        ? `<span class="nav-user"><button class="nav-account-button" type="button" data-auth-open title="Open account settings for ${userLabel}">${userLabel}</button><button type="button" data-auth-logout>Logout</button></span>`
        : `<button class="nav-login-button" type="button" data-auth-open>Login</button>`;
    }

    document.querySelectorAll("[data-auth-when='signed-out']").forEach((item) => {
      item.hidden = Boolean(user);
    });
    document.querySelectorAll("[data-auth-when='signed-in']").forEach((item) => {
      item.hidden = !user;
    });
    document.querySelectorAll("[data-auth-user]").forEach((item) => {
      item.textContent = displayUser(user);
    });
    document.querySelectorAll("[data-auth-status]").forEach((item) => {
      item.textContent = statusText || (user ? "You are signed in." : "You are signed out.");
    });
    if (!user) {
      authIdentitiesUserId = "";
      authIdentities = [];
      authIdentitiesLoading = false;
      authIdentitiesError = "";
    }
    renderAuthIdentities();
  }

  async function getAuthClient() {
    if (window.AIO_AUTH) return window.AIO_AUTH;
    const supabaseLib = await loadSupabaseClient();
    window.AIO_AUTH = supabaseLib.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
    return window.AIO_AUTH;
  }

  function ensureAuthModal() {
    if (document.querySelector("#authModal")) return;
    const modal = document.createElement("section");
    modal.className = "auth-modal";
    modal.id = "authModal";
    modal.hidden = true;
    modal.setAttribute("aria-labelledby", "auth-modal-title");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("role", "dialog");
    modal.innerHTML = `
      <div class="auth-modal-backdrop" data-auth-close></div>
      <div class="auth-modal-card">
        <button class="auth-modal-close" type="button" data-auth-close aria-label="Close sign in">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
        <div class="auth-modal-copy">
          <h2 id="auth-modal-title">Sign In</h2>
          <p>
            Sign in to save your module status, problem progress, planner, and scratchpad across devices. Google and GitHub accounts with the same verified email are automatically connected.
          </p>
        </div>
        <div class="auth-modal-actions" data-auth-when="signed-out">
          <button class="auth-provider-button" type="button" data-auth-login="google">
            <span class="auth-provider-mark auth-provider-mark--google" aria-hidden="true">G</span>
            Continue with Google
          </button>
          <button class="auth-provider-button" type="button" data-auth-login="github">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.69c-2.78.61-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.04 1.53 1.04.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0 1 12 5.84c.85 0 1.7.11 2.5.33 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
            </svg>
            Continue with GitHub
          </button>
        </div>
        <div class="auth-modal-signed-in" data-auth-when="signed-in" hidden>
          <p>Signed in as <strong data-auth-user></strong>.</p>
          <div class="auth-identities" data-auth-identities></div>
          <p class="auth-link-help">
            Connect the other provider if its email is different. Once connected, either sign-in will open this same account.
          </p>
          <div class="auth-link-actions" data-auth-link-actions></div>
          <button class="button button-secondary dark-text" type="button" data-auth-logout>Log out</button>
        </div>
        <p class="auth-status" data-auth-status>Checking sign-in status...</p>
      </div>
    `;
    document.body.appendChild(modal);
  }

  function renderAuthIdentities() {
    const identityList = document.querySelector("[data-auth-identities]");
    const linkActions = document.querySelector("[data-auth-link-actions]");
    const user = window.AIO_AUTH_SESSION?.user;
    if (!identityList || !linkActions) return;
    if (!user) {
      identityList.innerHTML = "";
      linkActions.innerHTML = "";
      linkActions.hidden = true;
      return;
    }

    if (authIdentitiesLoading || authIdentitiesUserId !== user.id) {
      identityList.innerHTML = '<p class="auth-identities-status">Checking connected sign-ins...</p>';
      linkActions.innerHTML = "";
      linkActions.hidden = true;
      return;
    }

    if (authIdentitiesError) {
      identityList.innerHTML = `<p class="auth-identities-status">${escapeHtml(authIdentitiesError)}</p>`;
      linkActions.innerHTML = "";
      linkActions.hidden = true;
      return;
    }

    const connectedProviders = new Set(authIdentities.map((identity) => identity.provider));
    identityList.innerHTML = AUTH_PROVIDERS.map(
      (provider) => `
        <div class="auth-identity-row">
          <span>${authProviderLabel(provider)}</span>
          <span class="auth-identity-state ${connectedProviders.has(provider) ? "is-connected" : ""}">
            ${connectedProviders.has(provider) ? "Connected" : "Not connected"}
          </span>
        </div>
      `,
    ).join("");

    const missingProviders = AUTH_PROVIDERS.filter((provider) => !connectedProviders.has(provider));
    linkActions.innerHTML = missingProviders
      .map(
        (provider) => `
          <button class="auth-link-button" type="button" data-auth-link="${provider}">
            Connect ${authProviderLabel(provider)}
          </button>
        `,
      )
      .join("");
    linkActions.hidden = missingProviders.length === 0;
  }

  async function refreshAuthIdentities(session) {
    const user = session && session.user;
    if (!user) return;
    authIdentitiesLoading = true;
    authIdentitiesError = "";
    renderAuthIdentities();
    try {
      const client = await getAuthClient();
      const { data, error } = await client.auth.getUserIdentities();
      if (error) throw error;
      if (window.AIO_AUTH_SESSION?.user?.id !== user.id) return;
      authIdentities = data?.identities || [];
      authIdentitiesUserId = user.id;
    } catch (error) {
      if (window.AIO_AUTH_SESSION?.user?.id === user.id) {
        authIdentitiesUserId = user.id;
        authIdentitiesError = "Could not load connected sign-ins. You can still use either provider login.";
      }
    } finally {
      authIdentitiesLoading = false;
      renderAuthIdentities();
    }
  }

  function openAuthModal() {
    ensureAuthModal();
    const modal = document.querySelector("#authModal");
    if (!modal) return;
    modal.hidden = false;
    document.body.classList.add("auth-modal-open");
    const firstAction = modal.querySelector("[data-auth-login], [data-auth-link], [data-auth-logout], [data-auth-close]");
    if (firstAction) firstAction.focus();
  }

  function closeAuthModal() {
    const modal = document.querySelector("#authModal");
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("auth-modal-open");
  }

  async function initAuth() {
    // The module page has no login button, but progress set there has to reach
    // the reader's account, or the next page's sync overwrites it.
    if (page !== "module" && !document.querySelector(AUTH_CONTROL_SELECTOR)) return;
    ensureAuthModal();
    updateAuthUi(null, "Checking sign-in status...");
    try {
      const client = await getAuthClient();
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      window.AIO_AUTH_READY = true;
      updateAuthUi(data.session, data.session ? "You are signed in." : "You are signed out.");
      renderAll();
      void storage.syncWithSession(data.session);
      void refreshAuthIdentities(data.session);
      client.auth.onAuthStateChange((_event, session) => {
        window.AIO_AUTH_READY = true;
        updateAuthUi(session, session ? "You are signed in." : "You are signed out.");
        renderAll();
        void storage.syncWithSession(session);
        void refreshAuthIdentities(session);
      });
    } catch (error) {
      updateAuthUi(null, "Could not load login. Check your connection and Supabase settings.");
    }
  }

  function openModule(moduleId) {
    window.location.href = `${localPath("module/")}?id=${encodeURIComponent(moduleId)}`;
  }

  function getStats() {
    const modules = {
      total: content.modules.length,
      complete: 0,
      "in-progress": 0,
      skipped: 0,
      "not-started": 0,
    };
    content.modules.forEach((module) => {
      const status = state.appState.moduleStatus[module.id] || "not-started";
      modules[status] += 1;
    });

    const problems = {
      total: problemData.problems.length,
      complete: 0,
      "in-progress": 0,
      skipped: 0,
      "not-started": 0,
    };
    problemData.problems.forEach((problem) => {
      const status = state.appState.problemStatus[problem.id] || "not-started";
      problems[status] += 1;
    });

    return {
      modules: { ...modules, inProgress: modules["in-progress"] },
      problems,
    };
  }

  function filteredModules() {
    const query = state.search.trim().toLowerCase();
    return moduleOrder.filter((module) => {
      const matchesFilter = state.filter === "all" || module.section === state.filter;
      const haystack =
        `${module.title} ${module.summary} ${module.level} ${module.id}`.toLowerCase();
      return matchesFilter && (!query || haystack.includes(query));
    });
  }

  const DIFFICULTY_ORDER = ["Example", "Easy", "Medium", "Hard", "Very Hard", "Mixed"];

  function filteredProblems() {
    const query = state.problemSearch.trim().toLowerCase();
    const visible = problemData.problems.filter((problem) => {
      const module = moduleLookup.get(problem.moduleId);
      const matchesDifficulty = state.problemFilter === "all" || problem.difficulty === state.problemFilter;
      // "Coding" / "Theory" are the two exclusive type tags every problem carries.
      const matchesType = state.problemTypeFilter === "all" || problem.tags.includes(state.problemTypeFilter);
      const matchesModule = state.problemModuleFilter === "all" || problem.moduleId === state.problemModuleFilter;
      const matchesSection =
        state.problemSectionFilter === "all" || (module && module.section === state.problemSectionFilter);
      const status = state.appState.problemStatus[problem.id] || "not-started";
      const matchesStatus = state.problemStatusFilter === "all" || status === state.problemStatusFilter;
      const haystack = `${problem.title} ${problem.prompt} ${problem.source} ${problem.difficulty} ${problem.tags.join(" ")} ${
        module ? module.title : ""
      }`.toLowerCase();
      return (
        matchesDifficulty &&
        matchesType &&
        matchesModule &&
        matchesSection &&
        matchesStatus &&
        (!query || haystack.includes(query))
      );
    });
    return sortProblems(visible);
  }

  function sortProblems(problems) {
    // A shuffle overrides the sort dropdown until the next filter change.
    if (state.problemShuffle) {
      const order = state.problemShuffle;
      return [...problems].sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
    }
    if (state.problemSort === "title") {
      return [...problems].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (state.problemSort === "difficulty") {
      return [...problems].sort(
        (a, b) => DIFFICULTY_ORDER.indexOf(a.difficulty) - DIFFICULTY_ORDER.indexOf(b.difficulty),
      );
    }
    if (state.problemSort === "module") {
      return [...problems].sort((a, b) => {
        const titleA = moduleLookup.get(a.moduleId)?.title || a.moduleId;
        const titleB = moduleLookup.get(b.moduleId)?.title || b.moduleId;
        return titleA.localeCompare(titleB);
      });
    }
    return problems;
  }

  function scoreSearchResult(query, title, body) {
    if (!query) return 1;
    const normalizedTitle = title.toLowerCase();
    const normalizedBody = body.toLowerCase();
    if (normalizedTitle === query) return 100;
    if (normalizedTitle.includes(query)) return 60;
    if (normalizedBody.includes(query)) return 25;
    return 0;
  }

  // Flattening every lesson block on each keystroke is wasteful, so the plain
  // text of a section is computed once and cached on the section object.
  const lessonTextCache = new WeakMap();

  function blockText(block) {
    if (!block) return "";
    if (block.p) return block.p;
    if (block.heading) return block.heading;
    if (block.tex) return block.tex;
    if (Array.isArray(block.list)) return block.list.join(" ");
    if (Array.isArray(block.olist)) return block.olist.join(" ");
    if (Array.isArray(block.quote)) return block.quote.join(" ");
    if (block.table) {
      return [...(block.table.head || []), ...(block.table.rows || []).flat()].join(" ");
    }
    if (block.code) return Array.isArray(block.code.lines) ? block.code.lines.join(" ") : "";
    if (block.details) return block.details.blocks.map(blockText).join(" ");
    return "";
  }

  function lessonSectionText(section) {
    const cached = lessonTextCache.get(section);
    if (cached) return cached;
    const legacy = [
      Array.isArray(section.body) ? section.body.join(" ") : section.body || "",
      Array.isArray(section.keyIdeas) ? section.keyIdeas.join(" ") : "",
      Array.isArray(section.steps) ? section.steps.join(" ") : "",
      section.code && Array.isArray(section.code.lines) ? section.code.lines.join(" ") : "",
      section.note || "",
    ].join(" ");
    const text = `${section.title} ${(section.blocks || []).map(blockText).join(" ")} ${legacy}`.trim();
    lessonTextCache.set(section, text);
    return text;
  }

  // Search results show a plain-text preview, so the Markdown markers the
  // reader would turn into emphasis, code, and math are stripped instead.
  function plainText(text) {
    return String(text || "")
      .replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1")
      .replace(/[*`$]/g, "")
      .trim();
  }

  function lessonSectionExcerpt(section) {
    const firstParagraph = (section.blocks || []).find((block) => block && block.p);
    if (firstParagraph) return firstParagraph.p;
    return Array.isArray(section.body) ? section.body[0] || "" : section.body || "";
  }

  function buildSearchResults() {
    const query = state.globalSearch.trim().toLowerCase();
    const results = [];

    moduleOrder.forEach((module) => {
      const section = ordering.sectionOrdering[module.section];
      const body = `${module.summary} ${module.level} ${module.prerequisites.join(" ")}`;
      const score = scoreSearchResult(query, module.title, body);
      if (score) {
        results.push({
          type: "module",
          title: module.title,
          meta: `${section.label} - ${module.level}`,
          body: module.summary,
          href: `${localPath("module/")}?id=${encodeURIComponent(module.id)}`,
          score,
        });
      }
    });

    Object.entries(lessons).forEach(([moduleId, lesson]) => {
      const module = moduleLookup.get(moduleId);
      if (!module) return;
      lesson.sections.forEach((section) => {
        const body = `${lessonSectionText(section)} ${module.title}`;
        const score = scoreSearchResult(query, `${module.title}: ${section.title}`, body);
        if (score) {
          results.push({
            type: "lesson",
            title: section.title,
            meta: module.title,
            body: lessonSectionExcerpt(section),
            href: `${localPath("module/")}?id=${encodeURIComponent(module.id)}#lesson-${encodeURIComponent(section.id)}`,
            score: Math.max(1, score - 5),
          });
        }
      });
    });

    problemData.problems.forEach((problem) => {
      const module = moduleLookup.get(problem.moduleId);
      const body = `${problem.prompt} ${problem.answer} ${problem.source} ${problem.difficulty} ${problem.tags.join(" ")} ${
        module ? module.title : ""
      }`;
      const score = scoreSearchResult(query, problem.title, body);
      if (score) {
        results.push({
          type: "problem",
          title: problem.title,
          meta: `${problem.difficulty} - ${problem.source}`,
          body: problem.prompt,
          href: `${localPath("problems/")}?q=${encodeURIComponent(problem.title)}`,
          score,
        });
      }
    });

    siteData.resources.forEach((resource) => {
      const body = `${resource.summary} ${resource.type} ${resource.href}`;
      const score = scoreSearchResult(query, resource.title, body);
      if (score) {
        results.push({
          type: "resource",
          title: resource.title,
          meta: resource.type,
          body: resource.summary,
          href: resource.href,
          external: true,
          score: Math.max(1, score - 10),
        });
      }
    });

    return results
      .filter((result) => state.searchFilter === "all" || result.type === state.searchFilter)
      .sort((left, right) => right.score - left.score || left.title.localeCompare(right.title))
      .slice(0, 40);
  }

  function findNeighbors(moduleId) {
    const index = moduleOrder.findIndex((module) => module.id === moduleId);
    return {
      prev: index > 0 ? moduleOrder[index - 1] : null,
      next: index >= 0 && index < moduleOrder.length - 1 ? moduleOrder[index + 1] : null,
    };
  }

  function defaultLessonFor(module) {
    return {
      sections: [
        { id: "overview", title: "Overview", body: module.summary },
      ],
    };
  }

  function renderFilters() {
    if (els.filterRow) {
      els.filterRow.innerHTML = renderers.renderFilterChips(ordering, state.filter);
    }
    if (els.searchFilterRow) {
      els.searchFilterRow.innerHTML = renderers.renderSearchFilters(state.searchFilter);
    }
    if (els.problemStatusFilter) {
      els.problemStatusFilter.value = state.problemStatusFilter;
    }
    if (els.problemTypeFilter) {
      els.problemTypeFilter.value = state.problemTypeFilter;
    }
    if (els.problemDifficultyFilter) {
      const difficulties = [...new Set(problemData.problems.map((problem) => problem.difficulty))].sort(
        (a, b) => DIFFICULTY_ORDER.indexOf(a) - DIFFICULTY_ORDER.indexOf(b),
      );
      els.problemDifficultyFilter.innerHTML =
        `<option value="all">All difficulties</option>` +
        difficulties.map((item) => optionTag(item, item, state.problemFilter)).join("");
    }
    if (els.problemModuleFilter) {
      const moduleIds = [...new Set(problemData.problems.map((problem) => problem.moduleId))];
      const options = moduleIds
        .map((id) => ({ id, title: moduleLookup.get(id)?.title || id }))
        .sort((a, b) => a.title.localeCompare(b.title));
      els.problemModuleFilter.innerHTML =
        `<option value="all">All modules</option>` +
        options.map((item) => optionTag(item.id, item.title, state.problemModuleFilter)).join("");
    }
    if (els.problemSectionFilter) {
      els.problemSectionFilter.innerHTML =
        `<option value="all">All sections</option>` +
        ordering.sections
          .map((id) => optionTag(id, ordering.sectionOrdering[id].label, state.problemSectionFilter))
          .join("");
    }
    if (els.problemSort) {
      els.problemSort.value = state.problemSort;
    }
  }

  function optionTag(value, label, selected) {
    return `<option value="${renderers.escapeHtml(value)}" ${value === selected ? "selected" : ""}>${renderers.escapeHtml(
      label,
    )}</option>`;
  }

  function renderDashboard() {
    if (!els.dashboardGrid) return;
    const stats = getStats();
    const nextModules = moduleOrder
      .filter((module) => (state.appState.moduleStatus[module.id] || "not-started") !== "complete")
      .slice(0, 3);
    els.dashboardGrid.innerHTML = renderers.renderDashboard(
      stats,
      nextModules,
      state.appState,
      {
        moduleLookup,
        problemLookup,
        moduleOrder,
        root,
      },
    );
  }

  function renderModules() {
    if (!els.moduleGrid) return;
    const visible = filteredModules();
    els.moduleGrid.innerHTML = visible
      .map((module) => {
        const sectionLabel = ordering.sectionOrdering[module.section].label;
        return renderers.renderModuleCard(module, sectionLabel, state.appState);
      })
      .join("");
    if (els.emptyState) els.emptyState.hidden = visible.length > 0;
  }

  function renderSectionPage() {
    if (!sectionId || !ordering.sectionOrdering[sectionId]) return;
    const section = ordering.sectionOrdering[sectionId];
    if (els.sectionTitle) els.sectionTitle.textContent = section.label;
    if (els.sectionDescription) els.sectionDescription.textContent = section.description;
    if (els.sectionProgressCards) {
      els.sectionProgressCards.innerHTML = renderers.renderSectionProgress(
        sectionId,
        ordering,
        moduleLookup,
        problemData.problems,
        state.appState,
      );
    }
    if (els.sectionRoadmap) {
      els.sectionRoadmap.innerHTML = renderers.renderSectionTimeline(sectionId, ordering, moduleLookup, state.appState, root);
    }
    renderModules();
  }

  function plannerContext() {
    return {
      moduleLookup,
      problemLookup,
      moduleOrder,
      ordering,
      problems: problemData.problems,
      root,
    };
  }

  function renderPlannerLibrary() {
    if (!els.plannerLibrary) return;
    els.plannerLibrary.innerHTML = renderers.renderPlannerLibrary(
      state.plannerTab,
      state.plannerSearch,
      state.appState.plan,
      plannerContext(),
    );
  }

  function renderPlanner() {
    if (!els.plannerBoard) return;
    renderPlannerLibrary();
    els.plannerBoard.innerHTML = renderers.renderPlannerBoard(state.appState.plan, plannerContext());
    if (els.plannerCount) {
      const count = state.appState.plan.length;
      els.plannerCount.textContent = count ? `${count} block${count === 1 ? "" : "s"}` : "";
    }
    if (els.clearPlan) els.clearPlan.hidden = state.appState.plan.length === 0;
  }

  const READER_NAV_KEY = "usaaio-reader-nav-collapsed";

  function readerNavCollapsed() {
    try {
      return localStorage.getItem(READER_NAV_KEY) === "1";
    } catch (error) {
      return false;
    }
  }

  function typesetMath(container) {
    if (!window.katex || !container) return;
    const typeset = (selector, displayMode) => {
      container.querySelectorAll(selector).forEach((element) => {
        window.katex.render(element.getAttribute("data-tex"), element, {
          displayMode,
          throwOnError: false,
        });
      });
    };
    typeset(".reader-math-display[data-tex]", true);
    typeset(".reader-math-inline[data-tex]", false);
  }

  function renderReaderMath() {
    typesetMath(els.moduleReader);
  }

  /**
   * The sidebar is rebuilt from scratch on every render, and following a module
   * link is a real navigation, so without this the nav scrolls back to the top
   * on every click and you lose your place in a long chapter list. Remember the
   * offset per stage, since each stage's list is a different length.
   */
  const NAV_SCROLL_KEY = "aio-nav-scroll";

  function keepNavScroll(sectionId) {
    const nav = els.moduleReader?.querySelector(".reader-nav-scroll");
    if (!nav) return;
    const key = `${NAV_SCROLL_KEY}:${sectionId}`;
    try {
      const saved = Number(sessionStorage.getItem(key));
      if (saved > 0) nav.scrollTop = saved;
    } catch (error) {
      /* private browsing and blocked site data both throw here */
    }
    let queued = false;
    nav.addEventListener("scroll", () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        try {
          sessionStorage.setItem(key, String(nav.scrollTop));
        } catch (error) {
          /* nothing to do: the scroll position is a convenience, not state */
        }
      });
    });
  }

  // The progress a module's page shows, and what it showed when last drawn.
  let renderedReaderProgress = "";

  function readerProgress(moduleId) {
    const { moduleStatus, problemStatus, resourceStatus } = state.appState;
    return JSON.stringify([
      moduleId,
      moduleStatus[moduleId],
      problemData.problems
        .filter((problem) => problem.moduleId === moduleId)
        .map((problem) => problemStatus[problem.id]),
      (lessons[moduleId]?.resources || []).map((resource) => resourceStatus[resource.key || resource.url]),
    ]);
  }

  // Colors the sidebar by status. Done in place, so a status that arrives from
  // another tab or device doesn't rebuild the article.
  function markSidebarStatuses() {
    els.moduleReader.querySelectorAll(".reader-chapter a[data-open-module]").forEach((link) => {
      link.parentElement.dataset.status = state.appState.moduleStatus[link.dataset.openModule] || "not-started";
    });
  }

  function renderReader() {
    if (!els.moduleReader) return;
    const module = moduleLookup.get(state.selectedModuleId) || moduleOrder[0];
    state.selectedModuleId = module.id;
    // Opening a module starts it, unless the reader has already given it a
    // status. "Not Started" counts as one: they picked it.
    if (page === "module" && !state.appState.moduleStatus[module.id]) {
      state.appState = storage.setModuleStatus(module.id, "in-progress", { onlyIfUnset: true });
    }
    const sectionLabel = ordering.sectionOrdering[module.section].label;
    const lesson = lessons[module.id] || defaultLessonFor(module);
    // Sign-in events re-render the page, again each time the tab regains focus.
    // Rebuilding the article closes open answers, so only do it when the
    // progress it shows has changed.
    const progress = readerProgress(module.id);
    if (progress === renderedReaderProgress) {
      markSidebarStatuses();
      return;
    }
    renderedReaderProgress = progress;
    els.moduleReader.classList.toggle("nav-collapsed", readerNavCollapsed());
    els.moduleReader.innerHTML = renderers.renderModuleReader(module, lesson, {
      sectionLabel,
      appState: state.appState,
      problems: problemData.problems,
      ordering,
      moduleLookup,
      prev: findNeighbors(module.id).prev,
      next: findNeighbors(module.id).next,
      root,
    });
    markSidebarStatuses();
    renderReaderMath();
    keepNavScroll(module.section);
    window.AIO_GLOSSARY?.annotate(els.moduleReader.querySelector('.reader-article'));
    setPageMeta(`${module.title} | USAAIO Guide`, module.summary);
    if (typeof closeResourcePops === "function") closeResourcePops();
    scrollToResourceOnce();
  }

  // A copied resource permalink points into content this page renders after
  // load, so the browser's own jump to the fragment can miss it.
  let resourceHashHandled = false;
  function scrollToResourceOnce() {
    if (resourceHashHandled || !window.location.hash.startsWith("#resource-")) return;
    resourceHashHandled = true;
    const row = document.getElementById(window.location.hash.slice(1));
    if (row) row.scrollIntoView({ block: "center" });
  }

  /**
   * The 55 modules and every theory problem share one URL each
   * (/module/?id=... and /theory/?id=...), so the title and description in the
   * markup describe none of them. Update both, plus the social tags, once the
   * page knows which one it is rendering.
   */
  function setPageMeta(title, description) {
    document.title = title;
    const set = (selector, value) => {
      const el = document.head.querySelector(selector);
      if (el && value) el.setAttribute("content", value);
    };
    set('meta[name="description"]', description);
    // The markup's canonical points at /module/ with no query, which would tell
    // search engines all 55 modules are the same page. Point it at this one.
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", `https://usaaio.guide${window.location.pathname}${window.location.search}`);
    set('meta[property="og:url"]', `https://usaaio.guide${window.location.pathname}${window.location.search}`);
    set('meta[property="og:title"]', title);
    set('meta[property="og:description"]', description);
    set('meta[name="twitter:title"]', title);
    set('meta[name="twitter:description"]', description);
  }

  function notebookSource(lines) {
    return lines.map((line, index) => `${line}${index === lines.length - 1 ? "" : "\n"}`);
  }

  function moduleNotebookFilename(module) {
    const base = `${module.code || module.id}-problems`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return `${base || "module-problems"}.ipynb`;
  }

  function moduleProblemNotebook(module, problems) {
    const cells = [
      {
        cell_type: "markdown",
        metadata: {},
        source: notebookSource([
          `# ${module.code || ""}${module.code ? ": " : ""}${module.title} Problems`,
          "",
          "This notebook contains the practice problems attached to this USAAIO Guide module.",
        ]),
      },
    ];

    problems.forEach((problem, index) => {
      const lines = [
        `## Problem ${index + 1}: ${problem.title}`,
        "",
        `**Difficulty:** ${problem.difficulty}`,
        `**Source:** ${problem.source}`,
      ];
      if (problem.url && !problem.url.startsWith("/editor/")) lines.push(`**Link:** ${problem.url}`);
      if (problem.prompt) lines.push("", problem.prompt);
      cells.push({ cell_type: "markdown", metadata: {}, source: notebookSource(lines) });
      if (problem.tags.includes("Coding") || problem.tags.includes("Notebook") || problem.url?.includes("/editor/")) {
        cells.push({
          cell_type: "code",
          execution_count: null,
          metadata: {},
          outputs: [],
          source: notebookSource(["# Write your solution here"]),
        });
      }
    });

    return {
      cells,
      metadata: {
        kernelspec: {
          display_name: "Python 3",
          language: "python",
          name: "python3",
        },
        language_info: {
          name: "python",
          pygments_lexer: "ipython3",
        },
      },
      nbformat: 4,
      nbformat_minor: 5,
    };
  }

  function downloadModuleNotebook(moduleId) {
    const module = moduleLookup.get(moduleId);
    if (!module) return;
    const problems = problemData.problems.filter((problem) => problem.moduleId === module.id);
    if (!problems.length) return;
    const notebook = moduleProblemNotebook(module, problems);
    const blob = new Blob([JSON.stringify(notebook, null, 1)], { type: "application/x-ipynb+json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = moduleNotebookFilename(module);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 0);
  }

  const PROBLEM_PAGE_SIZE = 12;

  function renderProblems() {
    if (!els.problemTable) return;
    const visible = filteredProblems();
    const totalPages = Math.max(1, Math.ceil(visible.length / PROBLEM_PAGE_SIZE));
    state.problemPage = Math.min(Math.max(1, state.problemPage), totalPages);
    const start = (state.problemPage - 1) * PROBLEM_PAGE_SIZE;
    const pageItems = visible.slice(start, start + PROBLEM_PAGE_SIZE);
    els.problemTable.innerHTML = renderers.renderProblemCards(pageItems, moduleLookup, state.appState, root);
    if (els.problemPager) {
      els.problemPager.innerHTML = renderers.renderPager(state.problemPage, totalPages);
      els.problemPager.hidden = visible.length === 0;
    }
    if (els.problemPageInfo) {
      els.problemPageInfo.textContent = visible.length
        ? `Showing ${start + 1}–${Math.min(start + PROBLEM_PAGE_SIZE, visible.length)} of ${visible.length} problems`
        : "";
    }
    if (els.problemEmptyState) els.problemEmptyState.hidden = visible.length > 0;
  }

  // Jumps to the page holding a problem and flashes its card (used by "Random"
  // when the pick has no link to open).
  function highlightProblem(problemId, pool) {
    const index = pool.findIndex((problem) => problem.id === problemId);
    if (index < 0) return;
    state.problemPage = Math.floor(index / PROBLEM_PAGE_SIZE) + 1;
    renderProblems();
    const card = els.problemTable?.querySelector(`[data-problem-row="${problemId}"]`);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("flash");
    setTimeout(() => card.classList.remove("flash"), 1600);
  }

  function renderSearch() {
    if (!els.searchResults) return;
    const results = buildSearchResults();
    els.searchResults.innerHTML = renderers.renderSearchResults(results, root);
    typesetMath(els.searchResults);
    if (els.searchEmptyState) els.searchEmptyState.hidden = results.length > 0;
  }

  function renderStatic() {
    if (els.resourceGrid) els.resourceGrid.innerHTML = renderers.renderResources(siteData.resources);
    if (els.seasonTimeline) els.seasonTimeline.innerHTML = renderers.renderSeason(siteData.seasonPhases);
    if (els.checklist) els.checklist.innerHTML = renderers.renderChecklist(siteData.checklistItems);
    if (els.scratchpadInput) els.scratchpadInput.value = state.appState.scratchpad || "";
  }

  function renderAll() {
    renderTopNav();
    if (window.AIO_AUTH_READY) updateAuthUi(window.AIO_AUTH_SESSION);
    renderStatic();
    renderFilters();
    renderDashboard();
    renderPlanner();
    renderReader();
    renderSectionPage();
    renderModules();
    renderProblems();
    renderSearch();
  }

  function syncAppState(newState) {
    state.appState = newState || storage.loadState();
    renderAll();
  }

  document.addEventListener("aio-progress-sync", (event) => {
    state.appState = event.detail?.state || storage.loadState();
    renderAll();
  });

  function revealProblem(problemId) {
    const answer = document.querySelector(`#answer-${problemId}`);
    if (answer) answer.hidden = !answer.hidden;
  }

  // Opens the problem itself. Falls back to the filtered problem bank only when a
  // problem has no URL of its own.
  function focusProblem(problemId) {
    const problem = problemLookup.get(problemId);
    if (!problem) return;
    if (!problem.url) {
      window.location.href = `${localPath("problems/")}?q=${encodeURIComponent(problem.title)}`;
      return;
    }
    if (problem.url.startsWith("/editor/")) {
      window.location.href = `${root}${problem.url.slice(1)}`;
      return;
    }
    window.open(problem.url, "_blank", "noopener");
  }

  document.addEventListener("click", (event) => {
    const authOpen = event.target.closest("[data-auth-open]");
    if (authOpen) {
      event.preventDefault();
      openAuthModal();
      if (els.navLinks?.classList.contains("open")) {
        els.navLinks.classList.remove("open");
        els.navToggle?.setAttribute("aria-expanded", "false");
      }
      return;
    }

    const authClose = event.target.closest("[data-auth-close]");
    if (authClose) {
      event.preventDefault();
      closeAuthModal();
      return;
    }

    const authLogin = event.target.closest("[data-auth-login]");
    if (authLogin) {
      event.preventDefault();
      const provider = authLogin.dataset.authLogin || "github";
      const providerName = provider === "google" ? "Google" : "GitHub";
      updateAuthUi(null, `Opening ${providerName} sign-in...`);
      getAuthClient()
        .then((client) =>
          client.auth.signInWithOAuth({
            provider,
            options: {
              redirectTo: authRedirectUrl(),
            },
          }),
        )
        .then(({ error }) => {
          if (error) updateAuthUi(null, `Login failed: ${error.message}`);
        })
        .catch(() => updateAuthUi(null, "Login failed. Check your connection and Supabase settings."));
      return;
    }

    const authLink = event.target.closest("[data-auth-link]");
    if (authLink) {
      event.preventDefault();
      const session = window.AIO_AUTH_SESSION;
      const provider = authLink.dataset.authLink || "github";
      if (!session?.user) {
        updateAuthUi(null, "Sign in before connecting another provider.");
        return;
      }
      updateAuthUi(session, `Opening ${authProviderLabel(provider)} connection...`);
      getAuthClient()
        .then((client) => {
          if (typeof client.auth.linkIdentity !== "function") {
            throw new Error("Manual provider linking is not enabled in this Supabase project.");
          }
          return client.auth.linkIdentity({
            provider,
            options: {
              redirectTo: authRedirectUrl(),
            },
          });
        })
        .then(({ error }) => {
          if (error) throw error;
          updateAuthUi(session, `Connected ${authProviderLabel(provider)}. Refreshing account details...`);
          void refreshAuthIdentities(session);
        })
        .catch((error) => {
          updateAuthUi(session, `Could not connect ${authProviderLabel(provider)}: ${error.message}`);
          void refreshAuthIdentities(session);
        });
      return;
    }

    const authLogout = event.target.closest("[data-auth-logout]");
    if (authLogout) {
      event.preventDefault();
      updateAuthUi(null, "Signing out...");
      getAuthClient()
        .then((client) => client.auth.signOut())
        .then(({ error }) => {
          if (error) updateAuthUi(null, `Logout failed: ${error.message}`);
          else {
            updateAuthUi(null, "You are signed out.");
            void storage.syncWithSession(null);
            closeAuthModal();
          }
        })
        .catch(() => updateAuthUi(null, "Logout failed. Check your connection and Supabase settings."));
      return;
    }

    const readerNavToggle = event.target.closest("[data-reader-nav]");
    if (readerNavToggle && els.moduleReader) {
      const collapsed = els.moduleReader.classList.toggle("nav-collapsed");
      try {
        localStorage.setItem(READER_NAV_KEY, collapsed ? "1" : "0");
      } catch (error) {
        /* private browsing */
      }
      return;
    }

    const moduleNotebookButton = event.target.closest("[data-download-module-notebook]");
    if (moduleNotebookButton) {
      downloadModuleNotebook(moduleNotebookButton.dataset.downloadModuleNotebook);
      return;
    }

    // Copy a listing without its line numbers: the gutter lives in <b>, the
    // source in <code>, so reading the <code> elements gives paste-ready text.
    const copyButton = event.target.closest("[data-copy-code]");
    if (copyButton) {
      const block = copyButton.closest(".reader-code-block");
      const source = block ? [...block.querySelectorAll("pre code")].map((line) => line.textContent).join("\n") : "";
      const done = () => {
        copyButton.textContent = "Copied";
        window.setTimeout(() => {
          copyButton.textContent = "Copy";
        }, 1400);
      };
      // execCommand is the fallback for insecure origins and for browsers that
      // refuse the async clipboard without a permission grant.
      const legacyCopy = () => {
        const scratch = document.createElement("textarea");
        scratch.value = source;
        scratch.setAttribute("readonly", "");
        scratch.style.cssText = "position:fixed;top:-1000px;opacity:0";
        document.body.appendChild(scratch);
        scratch.select();
        let ok = false;
        try {
          ok = document.execCommand("copy");
        } catch (error) {
          ok = false;
        }
        scratch.remove();
        if (ok) done();
        else copyButton.textContent = "Press ⌘C";
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(source).then(done, legacyCopy);
      } else {
        legacyCopy();
      }
      return;
    }

    const moduleButton = event.target.closest("[data-open-module]");
    if (moduleButton) {
      event.preventDefault();
      openModule(moduleButton.dataset.openModule);
      return;
    }

    const filterButton = event.target.closest("[data-filter]");
    if (filterButton) {
      state.filter = filterButton.dataset.filter;
      renderFilters();
      renderModules();
      return;
    }

    const problemPageButton = event.target.closest("[data-problem-page]");
    if (problemPageButton && !problemPageButton.disabled) {
      state.problemPage = Number(problemPageButton.dataset.problemPage);
      renderProblems();
      if (els.problemTable) {
        els.problemTable.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    const statusDot = event.target.closest("[data-cycle-problem-status]");
    if (statusDot) {
      // Problems are either done (green) or not (empty) -- no intermediate states.
      const next = statusDot.dataset.status === "complete" ? "not-started" : "complete";
      syncAppState(storage.setProblemStatus(statusDot.dataset.cycleProblemStatus, next));
      return;
    }

    if (event.target.closest("#problemShuffle")) {
      const order = new Map();
      filteredProblems().forEach((problem) => order.set(problem.id, Math.random()));
      state.problemShuffle = order;
      state.problemPage = 1;
      renderProblems();
      return;
    }

    if (event.target.closest("#problemRandom")) {
      const pool = filteredProblems();
      if (pool.length) {
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const isInternalLink = Boolean(pick.url) && pick.url.startsWith("/");
        if (pick.url) {
          window.open(isInternalLink ? `${root}${pick.url.slice(1)}` : pick.url, isInternalLink ? "_self" : "_blank");
        } else {
          highlightProblem(pick.id, pool);
        }
      }
      return;
    }

    const searchFilterButton = event.target.closest("[data-search-filter]");
    if (searchFilterButton) {
      state.searchFilter = searchFilterButton.dataset.searchFilter;
      renderFilters();
      renderSearch();
      return;
    }

    const plannerTabButton = event.target.closest("[data-planner-tab]");
    if (plannerTabButton) {
      state.plannerTab = plannerTabButton.dataset.plannerTab;
      document.querySelectorAll("[data-planner-tab]").forEach((button) => {
        button.classList.toggle("active", button === plannerTabButton);
      });
      renderPlannerLibrary();
      return;
    }

    const planAddButton = event.target.closest("[data-plan-add]");
    if (planAddButton) {
      const block = planAddButton.closest("[data-plan-source]");
      if (block) addPlanItem(block.dataset.planType, block.dataset.planId, state.appState.plan.length);
      return;
    }

    const planRemoveButton = event.target.closest("[data-plan-remove]");
    if (planRemoveButton) {
      const plan = [...state.appState.plan];
      plan.splice(Number(planRemoveButton.dataset.planRemove), 1);
      syncAppState(storage.setPlan(plan));
      return;
    }

    const planMoveButton = event.target.closest("[data-plan-move]");
    if (planMoveButton) {
      const from = Number(planMoveButton.dataset.planTarget);
      const to = planMoveButton.dataset.planMove === "up" ? from - 1 : from + 1;
      const plan = [...state.appState.plan];
      if (to < 0 || to >= plan.length) return;
      const [moved] = plan.splice(from, 1);
      plan.splice(to, 0, moved);
      syncAppState(storage.setPlan(plan));
      return;
    }

    if (event.target.matches("#clearPlan")) {
      syncAppState(storage.setPlan([]));
      return;
    }

    const revealButton = event.target.closest("[data-reveal-problem]");
    if (revealButton) {
      revealProblem(revealButton.dataset.revealProblem);
      return;
    }

    const focusProblemButton = event.target.closest("[data-focus-problem]");
    if (focusProblemButton) {
      focusProblem(focusProblemButton.dataset.focusProblem);
      return;
    }

  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAuthModal();
  });

  /* ------------------------- module resources table ------------------------- */
  // The status list and the ⋮ menu are single popovers on <body>, moved under
  // whichever button opened them, the way usaco.guide's tooltips behave.
  const resourcePops = { status: null, more: null, anchor: null };

  function resourcePop(kind) {
    if (!resourcePops[kind]) {
      const holder = document.createElement("div");
      holder.innerHTML = kind === "status" ? renderers.renderResourceStatusMenu() : renderers.renderResourceMoreMenu();
      resourcePops[kind] = holder.firstElementChild;
      document.body.appendChild(resourcePops[kind]);
    }
    return resourcePops[kind];
  }

  function closeResourcePops() {
    ["status", "more"].forEach((kind) => {
      const pop = resourcePops[kind];
      if (pop && !pop.hidden) pop.hidden = true;
    });
    if (resourcePops.anchor) resourcePops.anchor.setAttribute("aria-expanded", "false");
    resourcePops.anchor = null;
  }

  function placeResourcePop(pop, anchor, align) {
    pop.hidden = false;
    const box = anchor.getBoundingClientRect();
    const width = pop.offsetWidth;
    const gutter = 8;
    let left = align === "end" ? box.right - width : box.left;
    left = Math.max(gutter, Math.min(left, document.documentElement.clientWidth - width - gutter));
    pop.style.top = `${box.bottom + window.scrollY + 10}px`;
    pop.style.left = `${left + window.scrollX}px`;
    const arrow = pop.querySelector(".ures-pop-arrow");
    if (arrow) arrow.style.left = `${box.left + box.width / 2 - left - 8}px`;
  }

  function highlightResourceOption(pop, option) {
    pop.querySelectorAll("[data-resource-status-option]").forEach((item) => item.classList.toggle("is-active", item === option));
  }

  function openResourceStatus(button) {
    const pop = resourcePop("status");
    closeResourcePops();
    const current = button.dataset.current || "not-started";
    pop.querySelectorAll("[data-resource-status-option]").forEach((item) => {
      item.setAttribute("aria-selected", String(item.dataset.resourceStatusOption === current));
    });
    highlightResourceOption(pop, pop.querySelector(`[data-resource-status-option="${current}"]`));
    resourcePops.anchor = button;
    button.setAttribute("aria-expanded", "true");
    placeResourcePop(pop, button, "start");
    pop.querySelector("ul").focus({ preventScroll: true });
  }

  function chooseResourceStatus(status) {
    const button = resourcePops.anchor;
    if (!button) return;
    const url = button.dataset.resourceStatus;
    state.appState = storage.setResourceStatus(url, status);
    const labels = renderers.RESOURCE_STATUS_LABELS;
    button.className = `ures-check is-${status}`;
    button.dataset.current = status;
    const title = button.closest("tr")?.querySelector(".ures-title a")?.textContent || "";
    button.setAttribute("aria-label", `${title}: ${labels[status]}`);
    renderedReaderProgress = readerProgress(state.selectedModuleId);
    closeResourcePops();
    button.focus({ preventScroll: true });
  }

  document.addEventListener("click", (event) => {
    const statusButton = event.target.closest("[data-resource-status]");
    if (statusButton) {
      event.preventDefault();
      if (resourcePops.anchor === statusButton) closeResourcePops();
      else openResourceStatus(statusButton);
      return;
    }
    const option = event.target.closest("[data-resource-status-option]");
    if (option) {
      chooseResourceStatus(option.dataset.resourceStatusOption);
      return;
    }
    const moreButton = event.target.closest("[data-resource-menu]");
    if (moreButton) {
      event.preventDefault();
      if (resourcePops.anchor === moreButton) {
        closeResourcePops();
        return;
      }
      const pop = resourcePop("more");
      closeResourcePops();
      pop.dataset.resourceId = moreButton.dataset.resourceMenu;
      resourcePops.anchor = moreButton;
      moreButton.setAttribute("aria-expanded", "true");
      placeResourcePop(pop, moreButton, "end");
      return;
    }
    const permalink = event.target.closest("[data-resource-permalink]");
    if (permalink) {
      const id = permalink.closest(".ures-more-pop").dataset.resourceId;
      const link = `${window.location.origin}${window.location.pathname}${window.location.search}#resource-${id}`;
      if (navigator.clipboard) navigator.clipboard.writeText(link).catch(() => {});
      closeResourcePops();
      return;
    }
    if (!event.target.closest(".ures-pop")) closeResourcePops();
  });

  document.addEventListener("mouseover", (event) => {
    const option = event.target.closest("[data-resource-status-option]");
    if (option) highlightResourceOption(option.closest(".ures-pop"), option);
  });

  document.addEventListener("keydown", (event) => {
    const pop = resourcePops.status;
    if (!resourcePops.anchor) return;
    if (event.key === "Escape") {
      const anchor = resourcePops.anchor;
      closeResourcePops();
      anchor.focus({ preventScroll: true });
      return;
    }
    if (!pop || pop.hidden) return;
    const options = [...pop.querySelectorAll("[data-resource-status-option]")];
    const index = options.findIndex((item) => item.classList.contains("is-active"));
    const moves = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: options.length - 1 };
    if (event.key in moves) {
      event.preventDefault();
      highlightResourceOption(pop, options[Math.max(0, Math.min(options.length - 1, moves[event.key]))]);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (options[index]) chooseResourceStatus(options[index].dataset.resourceStatusOption);
    }
  });

  window.addEventListener("resize", closeResourcePops);

  document.addEventListener("change", (event) => {
    if (event.target.matches("[data-module-status]")) {
      syncAppState(storage.setModuleStatus(event.target.dataset.moduleStatus, event.target.value));
      return;
    }
    if (event.target.matches("[data-problem-status]")) {
      syncAppState(storage.setProblemStatus(event.target.dataset.problemStatus, event.target.value));
      return;
    }
    if (event.target.matches("#problemStatusFilter")) {
      state.problemStatusFilter = event.target.value;
      state.problemPage = 1;
      renderProblems();
      return;
    }
    if (event.target.matches("#problemTypeFilter")) {
      state.problemTypeFilter = event.target.value;
      state.problemPage = 1;
      renderProblems();
      return;
    }
    const problemSelects = {
      "#problemDifficultyFilter": "problemFilter",
      "#problemModuleFilter": "problemModuleFilter",
      "#problemSectionFilter": "problemSectionFilter",
      "#problemSort": "problemSort",
    };
    const matched = Object.keys(problemSelects).find((selector) => event.target.matches(selector));
    if (matched) {
      state[problemSelects[matched]] = event.target.value;
      // Any explicit sort or filter change clears a pending shuffle.
      state.problemShuffle = null;
      state.problemPage = 1;
      renderProblems();
    }
  });

  if (els.moduleSearch) {
    els.moduleSearch.addEventListener("input", (event) => {
      state.search = event.target.value;
      renderModules();
    });
  }

  if (els.problemSearch) {
    els.problemSearch.value = state.problemSearch;
    els.problemSearch.addEventListener("input", (event) => {
      state.problemSearch = event.target.value;
      state.problemPage = 1;
      renderProblems();
    });
  }

  if (els.globalSearch) {
    els.globalSearch.value = state.globalSearch;
    els.globalSearch.addEventListener("input", (event) => {
      state.globalSearch = event.target.value;
      renderSearch();
      const nextParams = new URLSearchParams(window.location.search);
      if (state.globalSearch.trim()) {
        nextParams.set("q", state.globalSearch.trim());
      } else {
        nextParams.delete("q");
      }
      if (state.searchFilter !== "all") {
        nextParams.set("type", state.searchFilter);
      } else {
        nextParams.delete("type");
      }
      const queryString = nextParams.toString();
      window.history.replaceState(null, "", `${window.location.pathname}${queryString ? `?${queryString}` : ""}`);
    });
  }

  if (els.scratchpadInput) {
    els.scratchpadInput.addEventListener("input", (event) => {
      storage.saveScratchpad(event.target.value);
      if (els.scratchpadSaved) {
        els.scratchpadSaved.textContent = window.AIO_AUTH_SESSION?.user
          ? "Saved to your account."
          : "Saved locally in this browser.";
      }
    });
  }

  if (els.navToggle && els.navLinks) {
    els.navToggle.addEventListener("click", () => {
      const open = els.navLinks.classList.toggle("open");
      els.navToggle.setAttribute("aria-expanded", String(open));
    });
    els.navLinks.addEventListener("click", (event) => {
      if (event.target.matches("a")) {
        els.navLinks.classList.remove("open");
        els.navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.addEventListener("click", (event) => {
    document.querySelectorAll(".nav-menu[open], .reader-stage[open]").forEach((menu) => {
      if (!menu.contains(event.target)) menu.removeAttribute("open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    document.querySelectorAll(".nav-menu[open], .reader-stage[open]").forEach((menu) => menu.removeAttribute("open"));
    if (els.navLinks && els.navLinks.classList.contains("open")) {
      els.navLinks.classList.remove("open");
      if (els.navToggle) els.navToggle.setAttribute("aria-expanded", "false");
    }
  });

  if (els.plannerSearch) {
    els.plannerSearch.addEventListener("input", (event) => {
      state.plannerSearch = event.target.value;
      renderPlannerLibrary();
    });
  }

  function addPlanItem(type, id, index) {
    const exists = state.appState.plan.some((item) => item.type === type && item.id === id);
    if (exists) return;
    const plan = [...state.appState.plan];
    plan.splice(Math.max(0, Math.min(index, plan.length)), 0, { type, id });
    syncAppState(storage.setPlan(plan));
  }

  function planDropIndex(event) {
    const target = event.target.closest("[data-plan-index]");
    if (!target) return state.appState.plan.length;
    const rect = target.getBoundingClientRect();
    const after = event.clientY > rect.top + rect.height / 2;
    return Number(target.dataset.planIndex) + (after ? 1 : 0);
  }

  document.addEventListener("dragstart", (event) => {
    const sourceBlock = event.target.closest("[data-plan-source]");
    if (sourceBlock && els.plannerBoard) {
      event.dataTransfer.effectAllowed = "copy";
      event.dataTransfer.setData(
        "text/plain",
        JSON.stringify({ kind: "add", type: sourceBlock.dataset.planType, id: sourceBlock.dataset.planId }),
      );
      return;
    }
    const boardBlock = event.target.closest("[data-plan-index]");
    if (boardBlock) {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", JSON.stringify({ kind: "move", index: Number(boardBlock.dataset.planIndex) }));
      boardBlock.classList.add("dragging");
    }
  });

  document.addEventListener("dragover", (event) => {
    if (!els.plannerBoard) return;
    if (event.target.closest("#plannerBoard")) {
      event.preventDefault();
      els.plannerBoard.classList.add("drag-over");
    }
  });

  document.addEventListener("dragleave", (event) => {
    if (!els.plannerBoard) return;
    if (event.target === els.plannerBoard && !els.plannerBoard.contains(event.relatedTarget)) {
      els.plannerBoard.classList.remove("drag-over");
    }
  });

  document.addEventListener("dragend", () => {
    if (!els.plannerBoard) return;
    els.plannerBoard.classList.remove("drag-over");
    document.querySelectorAll(".plan-block.dragging").forEach((block) => block.classList.remove("dragging"));
  });

  document.addEventListener("drop", (event) => {
    if (!els.plannerBoard || !event.target.closest("#plannerBoard")) return;
    event.preventDefault();
    els.plannerBoard.classList.remove("drag-over");
    let payload;
    try {
      payload = JSON.parse(event.dataTransfer.getData("text/plain"));
    } catch (error) {
      return;
    }
    if (!payload) return;
    const insertIndex = planDropIndex(event);
    if (payload.kind === "add") {
      addPlanItem(payload.type, payload.id, insertIndex);
      return;
    }
    if (payload.kind === "move") {
      const plan = [...state.appState.plan];
      const from = payload.index;
      if (!(from >= 0 && from < plan.length)) return;
      const [moved] = plan.splice(from, 1);
      const to = from < insertIndex ? insertIndex - 1 : insertIndex;
      plan.splice(Math.max(0, Math.min(to, plan.length)), 0, moved);
      syncAppState(storage.setPlan(plan));
    }
  });

  function initHeroCanvas() {
    const canvas = document.querySelector("#heroCanvas");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;

    function seed() {
      const count = Math.max(28, Math.min(90, Math.floor((width * height) / 16000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: 1.2 + Math.random() * 1.8,
      }));
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const linkDistance = Math.min(150, width / 7);
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          if (distance < linkDistance) {
            ctx.strokeStyle = `rgba(184, 78, 48, ${(1 - distance / linkDistance) * 0.3})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.fillStyle = "rgba(184, 78, 48, 0.5)";
      particles.forEach((particle) => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function step() {
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < -20) particle.x = width + 20;
        if (particle.x > width + 20) particle.x = -20;
        if (particle.y < -20) particle.y = height + 20;
        if (particle.y > height + 20) particle.y = -20;
      });
    }

    function frame() {
      step();
      draw();
      rafId = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);
    if (reduceMotion) return;
    frame();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!rafId) {
        frame();
      }
    });
  }

  function initScrollReveal() {
    if (page !== "home" || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = document.querySelectorAll(
      ".page-shell .panel, .route-card, .section-link-grid a, .site-footer",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px" },
    );
    targets.forEach((element, index) => {
      element.classList.add("reveal");
      element.style.setProperty("--reveal-delay", `${(index % 5) * 70}ms`);
      observer.observe(element);
    });
  }

  renderAll();
  initAuth();
  initHeroCanvas();
  initScrollReveal();
})();
