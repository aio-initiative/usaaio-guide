(function () {
  const STORAGE_KEY = "usaaio-guide-state-v2";
  const REMOTE_USER_KEY = "usaaio-guide-remote-user-v1";
  const REMOTE_TABLE = "user_progress";

  const DEFAULT_STATE = {
    moduleStatus: {},
    problemStatus: {},
    // Where a reader is with each module resource, keyed by the resource's URL.
    resourceStatus: {},
    scratchpad: "",
    plan: [],
    activityLog: [],
    lastModuleId: null,
  };

  // Module ids from the USAAIO Guide before it merged into this site. Progress
  // saved under an old id moves to the module(s) that now hold that material,
  // and old links redirect to the first one.
  const MODULE_ALIASES = {
    "why-pytorch-not-tensorflow": ["pytorch-essentials"],
    "pytorch-tensors-autograd": ["pytorch-essentials"],
    "training-loop-in-pytorch": ["pytorch-essentials"],
    "linear-logistic-regression": ["linear-regression", "logistic-regression"],
    "decision-trees-knn": ["decision-trees", "k-nearest-neighbours"],
    "tree-based-models-ensembles": ["ensembles-bagging-boosting"],
    clustering: ["k-means-clustering"],
    "clustering-methods": ["hierarchical-clustering", "gaussian-mixture-models", "density-based-clustering"],
    "neural-network-regularization-dropout-batchnorm": ["neural-network-regularization", "normalization"],
    "forward-propagation": ["neural-networks-perceptrons-mlps-activations"],
    "bias-variance-cross-validation": ["bias-variance-model-selection"],
    "nonlinear-dimensionality-reduction": ["manifold-learning-tsne"],
    "advanced-optimization": ["convex-optimization"],
    "advanced-optimization-methods": ["stochastic-nonconvex-optimization"],
    "vision-setup": ["convolutional-neural-networks"],
    "vision-convolution": ["convolutional-neural-networks"],
    "vision-classify": ["computer-vision-classification-augmentation", "transfer-learning"],
    "hierarchical-vision-models": ["hierarchical-vision-architectures"],
    "modern-vision-architectures-resnet-efficientnet-transfer": ["residual-networks", "transfer-learning"],
    "transformer-setup": ["transformer-fundamentals"],
    "transformer-qkv": ["transformer-fundamentals"],
    "transformer-weighted-sum": ["transformer-fundamentals"],
    "transformer-residual-and-layernorm": ["transformer-block"],
    "transformer-predict": ["transformer-architectures-gpt-autoregressive"],
    "gpt-causal-lm": ["transformer-architectures-gpt-autoregressive"],
    "information-theory-core": ["entropy-kl-divergence"],
    "natural-language-processing-tokenization-embeddings": ["tokenization", "word-embeddings"],
    "pre-training-fine-tuning": ["pretraining-objectives", "fine-tuning-adaptation"],
    "sequence-models-transfer-learning": ["recurrent-neural-networks", "lstm-gru"],
    "relative-position-rope-positional-methods": ["positional-encoding-rope"],
    "autoregressive-generative-models": ["generative-model-families"],
    "generative-setup": ["generative-model-families"],
    "generative-adding-noise": ["diffusion-models", "diffusion-sampling-guidance"],
    "sciml-setup": ["physics-informed-neural-networks"],
    "sciml-derivatives": ["physics-informed-neural-networks"],
    "sciml-training-and-checking": ["physics-informed-neural-networks"],
    "efficient-attention-long-context": ["sparse-long-context-attention", "low-rank-hashing-attention"],
    "efficient-setup": ["kv-caching"],
    "efficient-kv-cache": ["kv-caching", "gqa-mla-attention-complexity"],
    "efficient-flashattention": ["flash-attention", "linear-attention"],
    "sparse-attention-sinks-and-eviction": ["sparse-long-context-attention"],
    "reinforcement-learning": ["markov-decision-processes", "temporal-difference-learning"],
    "policy-gradients": ["policy-gradient-methods"],
    "preference-optimization-rlhf-and-dpo": ["rlhf-preference-optimization"],
  };

  // Old modules with no counterpart here. Links still land somewhere close,
  // but their progress does not stand in for a module that teaches other things.
  const MODULE_REDIRECTS = {
    "loss-functions": "logistic-regression",
    "time-series": "data-processing-features",
    "evaluating-generative-models": "generative-model-families",
    "mixture-of-experts": "transformer-block",
  };

  function resolveModuleId(id) {
    if (!id) return id;
    if (MODULE_ALIASES[id]) return MODULE_ALIASES[id][0];
    return MODULE_REDIRECTS[id] || id;
  }

  // A module several old ones folded into counts as complete only when all of
  // them were, and as in progress when any of them was started. A status the
  // reader has already set on the new id always wins.
  function migrateModuleIds(state) {
    const sourcesByTarget = {};
    Object.entries(MODULE_ALIASES).forEach(([oldId, targets]) => {
      targets.forEach((target) => {
        (sourcesByTarget[target] = sourcesByTarget[target] || []).push(oldId);
      });
    });
    const statuses = state.moduleStatus;
    Object.entries(sourcesByTarget).forEach(([target, sources]) => {
      const seen = sources.map((id) => statuses[id]).filter(Boolean);
      if (!seen.length || statuses[target]) return;
      const all = sources.map((id) => statuses[id] || "not-started");
      if (all.every((status) => status === "complete")) statuses[target] = "complete";
      else if (all.every((status) => status === "skipped")) statuses[target] = "skipped";
      else if (seen.some((status) => status === "complete" || status === "in-progress")) statuses[target] = "in-progress";
    });
    Object.keys(MODULE_ALIASES).forEach((oldId) => delete statuses[oldId]);
    state.lastModuleId = resolveModuleId(state.lastModuleId);
    const planned = new Set();
    state.plan = state.plan
      .map((item) => (item.type === "module" ? { ...item, id: resolveModuleId(item.id) } : item))
      .filter((item) => {
        const key = `${item.type}:${item.id}`;
        if (planned.has(key)) return false;
        planned.add(key);
        return true;
      });
  }

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function normalizeState(rawState) {
    const state = { ...cloneDefaultState(), ...(rawState || {}) };
    state.moduleStatus = state.moduleStatus || {};
    state.problemStatus = state.problemStatus || {};
    state.resourceStatus =
      state.resourceStatus && typeof state.resourceStatus === "object" ? state.resourceStatus : {};
    state.plan = Array.isArray(state.plan)
      ? state.plan.filter(
          (item) => item && (item.type === "module" || item.type === "problem") && typeof item.id === "string",
        )
      : [];
    state.activityLog = Array.isArray(state.activityLog) ? state.activityLog : [];
    state.lastModuleId = state.lastModuleId || null;
    migrateModuleIds(state);
    return state;
  }

  function loadState() {
    try {
      return normalizeState(JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"));
    } catch (error) {
      return cloneDefaultState();
    }
  }

  function saveState(state) {
    const normalized = normalizeState(state);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    queueRemoteSave(normalized);
    return normalized;
  }

  function saveLocalState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeState(state)));
  }

  let remoteWriteQueue = Promise.resolve();
  // Whose account copy this page has read: "" once it knows the reader is
  // signed out, null until it knows either way.
  let readUserId = null;
  let readsInFlight = 0;
  // A save replaces the whole account copy, so saves are held until the first
  // attempt to read it is over. Sooner, and the account would be overwritten
  // with whatever this browser last had.
  let holdSaves = true;
  // Changes made while an account copy is on its way. The copy replaces this
  // browser's, so they are made again on top of it.
  let newChanges = [];

  function queueRemoteSave(state) {
    const session = window.AIO_AUTH_SESSION;
    const client = window.AIO_AUTH;
    const userId = session && session.user && session.user.id;
    if (!client || !userId || holdSaves) return;
    const payload = normalizeState(state);
    remoteWriteQueue = remoteWriteQueue
      .then(() => client.from(REMOTE_TABLE).upsert({
        user_id: userId,
        progress: payload,
        updated_at: new Date().toISOString(),
      }))
      .then(({ error }) => {
        if (error) throw error;
      })
      .catch((error) => {
        // Local state remains the source of truth if the network is unavailable.
        console.warn("Could not sync USAAIO Guide progress.", error);
      });
  }

  function clearLocalState() {
    saveLocalState(cloneDefaultState());
  }

  function remoteUserId() {
    try {
      return localStorage.getItem(REMOTE_USER_KEY) || "";
    } catch (error) {
      return "";
    }
  }

  function setRemoteUserId(userId) {
    try {
      if (userId) localStorage.setItem(REMOTE_USER_KEY, userId);
      else localStorage.removeItem(REMOTE_USER_KEY);
    } catch (error) {
      // Private browsing can block storage; the session still works in memory.
    }
  }

  async function syncWithSession(session) {
    const userId = session && session.user && session.user.id;
    if (!userId || !window.AIO_AUTH) {
      if (!userId) {
        readUserId = "";
        holdSaves = false;
        newChanges = [];
        if (remoteUserId()) {
          clearLocalState();
          setRemoteUserId("");
        }
        document.dispatchEvent(new CustomEvent("aio-progress-sync", { detail: { state: loadState() } }));
      }
      return loadState();
    }

    const previousUserId = remoteUserId();
    if (previousUserId && previousUserId !== userId) clearLocalState();
    setRemoteUserId(userId);
    if (readUserId !== userId) {
      readUserId = null;
      holdSaves = true;
    }
    readsInFlight += 1;

    try {
      await remoteWriteQueue;
      const { data, error } = await window.AIO_AUTH
        .from(REMOTE_TABLE)
        .select("progress")
        .eq("user_id", userId)
        .maybeSingle();
      if (error) throw error;

      const localState = loadState();
      const remoteState = data && data.progress && typeof data.progress === "object"
        ? normalizeState(data.progress)
        : null;
      // Existing account data wins field-by-field; a first-time account adopts
      // any anonymous progress already in this browser.
      const merged = remoteState
        ? normalizeState({ ...localState, ...remoteState })
        : localState;
      const copy = JSON.stringify(merged);
      newChanges.forEach((change) => change(merged));
      const needsSave = !remoteState || JSON.stringify(merged) !== copy;
      readUserId = userId;
      holdSaves = false;
      saveLocalState(merged);
      if (needsSave) queueRemoteSave(merged);
      document.dispatchEvent(new CustomEvent("aio-progress-sync", { detail: { state: merged } }));
      return merged;
    } catch (error) {
      console.warn("Could not load USAAIO Guide progress.", error);
      holdSaves = false;
      return loadState();
    } finally {
      readsInFlight -= 1;
      if (!readsInFlight && readUserId !== null) newChanges = [];
    }
  }

  function updateState(updater) {
    const state = loadState();
    updater(state);
    saveState(state);
    return state;
  }

  function updateProgress(change) {
    if (readUserId === null || readsInFlight) newChanges.push(change);
    return updateState(change);
  }

  function recordActivity(state, entry) {
    if (!entry || entry.status === "not-started") return;
    state.activityLog = [
      {
        ...entry,
        at: new Date().toISOString(),
      },
      ...(state.activityLog || []),
    ].slice(0, 500);
  }

  function completedSetFromStatuses(moduleStatus) {
    return new Set(
      Object.entries(moduleStatus)
        .filter(([, status]) => status === "complete")
        .map(([id]) => id),
    );
  }

  function loadCompleted() {
    return completedSetFromStatuses(loadState().moduleStatus);
  }

  function saveCompleted(completed) {
    updateState((state) => {
      Object.keys(state.moduleStatus).forEach((moduleId) => {
        if (state.moduleStatus[moduleId] === "complete" && !completed.has(moduleId)) {
          state.moduleStatus[moduleId] = "not-started";
        }
      });
      completed.forEach((moduleId) => {
        state.moduleStatus[moduleId] = "complete";
      });
    });
  }

  function toggle(completed, id) {
    if (completed.has(id)) {
      completed.delete(id);
    } else {
      completed.add(id);
    }
    saveCompleted(completed);
    return completed;
  }

  // The dashboard's "last opened module".
  function setLastModule(moduleId) {
    return updateProgress((state) => {
      state.lastModuleId = moduleId;
    });
  }

  function setModuleStatus(moduleId, status) {
    return updateProgress((state) => {
      const previous = state.moduleStatus[moduleId] || "not-started";
      state.moduleStatus[moduleId] = status;
      state.lastModuleId = moduleId;
      if (previous !== status) {
        recordActivity(state, { type: "module", id: moduleId, status });
      }
    });
  }

  function setProblemStatus(problemId, status) {
    return updateProgress((state) => {
      const previous = state.problemStatus[problemId] || "not-started";
      state.problemStatus[problemId] = status;
      if (previous !== status) {
        recordActivity(state, { type: "problem", id: problemId, status });
      }
    });
  }

  // Resources are reading, not solving, so they stay out of the activity log
  // that feeds the streak and the heatmap.
  function setResourceStatus(url, status) {
    return updateProgress((state) => {
      if (!status || status === "not-started") delete state.resourceStatus[url];
      else state.resourceStatus[url] = status;
    });
  }

  function setPlan(plan) {
    return updateState((state) => {
      state.plan = Array.isArray(plan) ? plan : [];
    });
  }

  function saveScratchpad(value) {
    return updateState((state) => {
      state.scratchpad = value;
    });
  }

  window.AIO_PROGRESS = {
    loadState,
    saveState,
    updateState,
    loadCompleted,
    saveCompleted,
    toggle,
    setLastModule,
    setModuleStatus,
    setProblemStatus,
    setResourceStatus,
    setPlan,
    saveScratchpad,
    syncWithSession,
    resolveModuleId,
  };
})();
