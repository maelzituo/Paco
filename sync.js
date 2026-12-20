/* Redes com Paco — sincronização opcional via Firebase (REST puro).
 *
 * Por que REST e não o SDK via CDN?
 * - O app continua vanilla, sem build e sem dependência externa para abrir.
 * - Nada é baixado de CDN: offline, o Paco abre exatamente como antes.
 * - Só falamos com Firebase Auth/Firestore quando há conta e rede.
 * - O cache offline do Firestore não briga com o localStorage, que segue
 *   sendo a fonte imediata da verdade neste aparelho.
 *
 * Segurança: a configuração abaixo é PÚBLICA (identifica o projeto).
 * Quem protege os dados são o login + firestore.rules. Nunca coloque
 * aqui chave de conta de serviço, segredo do Admin SDK ou senha.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.PacoSync = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  /* ================================================================
   * CONFIGURAÇÃO PÚBLICA DO FIREBASE — ÚNICO LUGAR PARA COLAR
   * ================================================================
   * Projeto "Redes com Paco" (redes-com-paco-e7d82), plano Spark,
   * criado em 15/12/2026. Veja FIREBASE.md para a ativação completa.
   * Se um dia trocar de projeto, substitua os quatro valores abaixo
   * pelos do objeto firebaseConfig do novo app Web. */
  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyCd2_rteTPkub3wUGEIPDbirq1Ic8fvAYM",
    authDomain: "redes-com-paco-e7d82.firebaseapp.com",
    projectId: "redes-com-paco-e7d82",
    appId: "1:966102414687:web:d43e166d0672cded0232ea",
    /* Para onde os e-mails de senha/confirmação trazem a pessoa de volta.
       O domínio maelzituo.github.io precisa estar em Authentication →
       Settings → Authorized domains. */
    continueUrl: "https://maelzituo.github.io/Paco/"
  };

  const SYNC_META_KEY = "redes-com-paco:sync:v1";
  const STATE_VERSION = 2;
  const MAX_STATE_JSON_CHARS = 240000;
  const SYNCABLE_FIELDS = [
    "version", "name", "xp", "streak", "lastStudy", "completed",
    "quizBest", "review", "certificates", "missions", "dailyCaps", "calibration",
    "iosDone", "scenarioDone"
  ];
  const FIRESTORE_FIELDS = [
    "schema", "state_json", "state_version", "revision",
    "updated_at", "last_device_id"
  ];

  const isPlainObject = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  const clone = (v) => JSON.parse(JSON.stringify(v));
  const cleanString = (v, max) => typeof v === "string" ? v.slice(0, max) : "";

  class SyncError extends Error {
    constructor(code, userMessage, opts) {
      super(userMessage);
      this.name = "SyncError";
      this.code = code || "unknown";
      this.userMessage = userMessage;
      this.retryable = !!(opts && opts.retryable);
      this.httpStatus = (opts && opts.httpStatus) || 0;
    }
  }

  function isPlaceholder(value) {
    return typeof value !== "string" || !value.trim() ||
      value.indexOf("COLE_AQUI") === 0 || /^(SEU_|SUA_|TODO|XXX)/i.test(value.trim());
  }

  function isFirebaseConfigured(config) {
    const c = config || FIREBASE_CONFIG;
    if (!isPlainObject(c)) return false;
    if (isPlaceholder(c.apiKey) || c.apiKey.trim().length < 20) return false;
    if (isPlaceholder(c.authDomain) || !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(c.authDomain.trim())) return false;
    if (isPlaceholder(c.projectId) || !/^[a-z][a-z0-9-]{5,29}$/.test(c.projectId.trim())) return false;
    if (isPlaceholder(c.appId) || c.appId.trim().length < 10) return false;
    return true;
  }

  function canonical(value) {
    if (Array.isArray(value)) return "[" + value.map(canonical).join(",") + "]";
    if (isPlainObject(value)) {
      return "{" + Object.keys(value).sort().map((k) =>
        JSON.stringify(k) + ":" + canonical(value[k])).join(",") + "}";
    }
    return JSON.stringify(value);
  }

  function hashString(text) {
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
  }

  /* Projeção que sobe para a nuvem. Tema é por aparelho; aulas extras do
     admin local e installDismissed também ficam só neste aparelho. */
  function syncableState(state) {
    const out = {};
    for (const field of SYNCABLE_FIELDS) out[field] = clone(state[field] ?? null);
    out.version = STATE_VERSION;
    return out;
  }

  function stateHash(state) {
    return hashString(canonical(syncableState(state)));
  }

  function hasMeaningfulProgress(state) {
    if (!isPlainObject(state)) return false;
    return (state.xp || 0) > 0 ||
      Object.keys(state.completed || {}).length > 0 ||
      Object.keys(state.review || {}).length > 0 ||
      (state.certificates || []).length > 0 ||
      !!cleanString(state.name, 80).trim();
  }

  function pickReview(a, b) {
    if (!a) return clone(b);
    if (!b) return clone(a);
    if ((a.seen || 0) !== (b.seen || 0)) return clone((a.seen || 0) > (b.seen || 0) ? a : b);
    if ((a.due || "") !== (b.due || "")) return clone((a.due || "") > (b.due || "") ? a : b);
    if ((a.reps || 0) !== (b.reps || 0)) return clone((a.reps || 0) > (b.reps || 0) ? a : b);
    if ((a.correct || 0) !== (b.correct || 0)) return clone((a.correct || 0) > (b.correct || 0) ? a : b);
    if ((a.interval || 0) !== (b.interval || 0)) return clone((a.interval || 0) > (b.interval || 0) ? a : b);
    return clone((a.ease || 0) >= (b.ease || 0) ? a : b);
  }

  function pickDated(localValue, remoteValue, mergeSameDate) {
    const localDate = isPlainObject(localValue) ? (localValue.date || "") : "";
    const remoteDate = isPlainObject(remoteValue) ? (remoteValue.date || "") : "";
    if (localDate && remoteDate && localDate === remoteDate) return mergeSameDate(localValue, remoteValue);
    if (remoteDate > localDate) return clone(remoteValue);
    return clone(localValue);
  }

  /* Merge por campo, sempre a favor do progresso. Função pura: recebe
     estados já sanitizados e devolve um estado completo sanitizado,
     preservando os campos locais que não sincronizam. */
  function mergeStates(localRaw, remoteRaw, sanitizeState, opts) {
    const options = opts || {};
    const local = sanitizeState(localRaw);
    const remote = sanitizeState(remoteRaw);
    const out = clone(local);
    out.version = STATE_VERSION;

    const localName = cleanString(local.name, 80).trim();
    const remoteName = cleanString(remote.name, 80).trim();
    if (localName && remoteName && localName !== remoteName) {
      const localAt = Number(options.localUpdatedAt) || 0;
      const remoteAt = Number(options.remoteUpdatedAt) || 0;
      out.name = remoteAt > localAt ? remote.name : local.name;
    } else {
      out.name = local.name || remote.name;
    }

    /* XP: maior valor, nunca soma — somar duplicaria recompensa que já
       subiu de um aparelho e também existia no outro. */
    out.xp = Math.max(local.xp || 0, remote.xp || 0);

    if ((remote.lastStudy || "") > (local.lastStudy || "")) {
      out.lastStudy = remote.lastStudy;
      out.streak = remote.streak || 0;
    } else if ((local.lastStudy || "") > (remote.lastStudy || "")) {
      out.lastStudy = local.lastStudy;
      out.streak = local.streak || 0;
    } else {
      out.lastStudy = local.lastStudy || remote.lastStudy || "";
      out.streak = Math.max(local.streak || 0, remote.streak || 0);
    }

    out.completed = {};
    for (const id of Object.keys(local.completed || {})) if (local.completed[id] === true) out.completed[id] = true;
    for (const id of Object.keys(remote.completed || {})) if (remote.completed[id] === true) out.completed[id] = true;

    for (const field of ["iosDone", "scenarioDone"]) {
      out[field] = {};
      for (const id of Object.keys(local[field] || {})) if (local[field][id] === true) out[field][id] = true;
      for (const id of Object.keys(remote[field] || {})) if (remote[field][id] === true) out[field][id] = true;
    }

    out.quizBest = {};
    for (const id of new Set([...Object.keys(local.quizBest || {}), ...Object.keys(remote.quizBest || {})])) {
      out.quizBest[id] = Math.max(local.quizBest[id] || 0, remote.quizBest[id] || 0);
    }

    out.review = {};
    for (const qid of new Set([...Object.keys(local.review || {}), ...Object.keys(remote.review || {})])) {
      out.review[qid] = pickReview(local.review[qid], remote.review[qid]);
    }

    const certs = new Map();
    for (const cert of [...(local.certificates || []), ...(remote.certificates || [])]) {
      const existing = certs.get(cert.id);
      if (!existing) { certs.set(cert.id, clone(cert)); continue; }
      /* Mesmo certificado emitido em dois aparelhos: fica o mais antigo,
         de forma determinística, sem reescrever a emissão. */
      const a = canonical(existing), b = canonical(cert);
      if ((cert.date || "") < (existing.date || "") ||
          ((cert.date || "") === (existing.date || "") && b < a)) certs.set(cert.id, clone(cert));
    }
    out.certificates = [...certs.values()].sort((a, b) =>
      String(a.date).localeCompare(String(b.date)) || String(a.id).localeCompare(String(b.id)));

    out.missions = pickDated(local.missions, remote.missions, (a, b) => ({
      date: a.date,
      lesson: a.lesson === true || b.lesson === true,
      review: a.review === true || b.review === true,
      lab: a.lab === true || b.lab === true
    }));
    out.dailyCaps = pickDated(local.dailyCaps, remote.dailyCaps, (a, b) => ({
      date: a.date,
      lab: Math.max(a.lab || 0, b.lab || 0),
      subnet: Math.max(a.subnet || 0, b.subnet || 0),
      review: Math.max(a.review || 0, b.review || 0)
    }));

    /* Calibração de confiança: contadores crescem, então o merge fica
       com o maior valor de cada campo (nunca soma, para não duplicar). */
    out.calibration = {};
    for (const field of ["total", "sure", "sureCorrect", "unsure", "unsureCorrect"]) {
      out.calibration[field] = Math.max(
        (local.calibration && local.calibration[field]) || 0,
        (remote.calibration && remote.calibration[field]) || 0
      );
    }

    /* Campos só deste aparelho nunca vêm da nuvem. */
    out.customLessons = clone(local.customLessons || []);
    out.installDismissed = local.installDismissed === true;
    return sanitizeState(out);
  }

  function serializeRemoteState(state) {
    return JSON.stringify({
      app: "redes-com-paco",
      kind: "progresso",
      version: STATE_VERSION,
      state: syncableState(state)
    });
  }

  function parseRemoteDocument(doc, sanitizeState) {
    if (!isPlainObject(doc) || !isPlainObject(doc.fields)) {
      throw new SyncError("remote-invalid", "O progresso guardado na nuvem veio em formato estranho. Não sobrescrevi nada; seu progresso neste aparelho está seguro.");
    }
    const f = doc.fields;
    const stateJson = f.state_json && f.state_json.stringValue;
    const stateVersion = Number(f.state_version && f.state_version.integerValue);
    const revision = Number(f.revision && f.revision.integerValue);
    if (typeof stateJson !== "string" || !stateJson || stateJson.length > MAX_STATE_JSON_CHARS + 20000) {
      throw new SyncError("remote-invalid", "O progresso guardado na nuvem veio em formato estranho. Não sobrescrevi nada; seu progresso neste aparelho está seguro.");
    }
    if (Number.isFinite(stateVersion) && stateVersion > STATE_VERSION) {
      throw new SyncError("remote-future", "Sua conta tem progresso de uma versão mais nova do Paco. Atualize o app neste aparelho para sincronizar sem perder nada.");
    }
    let parsed;
    try { parsed = JSON.parse(stateJson); } catch (e) {
      throw new SyncError("remote-invalid", "O progresso guardado na nuvem veio em formato estranho. Não sobrescrevi nada; seu progresso neste aparelho está seguro.");
    }
    const rawState = isPlainObject(parsed) && isPlainObject(parsed.state) ? parsed.state : parsed;
    if (!isPlainObject(rawState) ||
        (isPlainObject(parsed) && parsed.app && parsed.app !== "redes-com-paco")) {
      throw new SyncError("remote-invalid", "O progresso guardado na nuvem veio em formato estranho. Não sobrescrevi nada; seu progresso neste aparelho está seguro.");
    }
    return {
      state: sanitizeState(rawState),
      revision: Number.isFinite(revision) && revision > 0 ? Math.floor(revision) : 0,
      updateTime: cleanString(doc.updateTime, 80),
      updatedAt: cleanString(f.updated_at && f.updated_at.timestampValue, 80),
      deviceId: cleanString(f.last_device_id && f.last_device_id.stringValue, 120)
    };
  }

  function documentName(config, uid) {
    return "projects/" + config.projectId + "/databases/(default)/documents/users/" + uid;
  }

  function buildFirestoreWrite(config, uid, state, revision, deviceId, current) {
    const stateJson = serializeRemoteState(state);
    if (stateJson.length > MAX_STATE_JSON_CHARS) {
      throw new SyncError("state-too-large", "Seu progresso ficou grande demais para sincronizar com segurança. Exporte um backup na aba Mais e avise o desenvolvedor.");
    }
    const write = {
      update: {
        name: documentName(config, uid),
        fields: {
          schema: { stringValue: "redes-com-paco-progresso" },
          state_json: { stringValue: stateJson },
          state_version: { integerValue: String(STATE_VERSION) },
          revision: { integerValue: String(revision) },
          last_device_id: { stringValue: cleanString(deviceId, 120) }
        }
      },
      updateMask: { fieldPaths: FIRESTORE_FIELDS.slice() },
      /* updated_at é o relógio do servidor, não o do aparelho. */
      updateTransforms: [{ fieldPath: "updated_at", setToServerValue: "REQUEST_TIME" }],
      currentDocument: current && current.updateTime
        ? { updateTime: current.updateTime }
        : { exists: false }
    };
    return {
      url: "https://firestore.googleapis.com/v1/projects/" +
        encodeURIComponent(config.projectId) + "/databases/(default)/documents:commit",
      body: { writes: [write] }
    };
  }

  function friendlyAuthError(code) {
    const c = String(code || "").split(":")[0].trim();
    const messages = {
      EMAIL_EXISTS: "Esse e-mail já tem conta. Toque em Entrar, ou use “Esqueci minha senha”.",
      INVALID_EMAIL: "Confira o e-mail: ele parece incompleto.",
      MISSING_EMAIL: "Digite seu e-mail para continuar.",
      MISSING_PASSWORD: "Digite sua senha para continuar.",
      WEAK_PASSWORD: "A senha precisa ter pelo menos 8 caracteres nesta versão do Paco.",
      EMAIL_NOT_FOUND: "E-mail ou senha não conferem. Confira e tente de novo.",
      INVALID_PASSWORD: "E-mail ou senha não conferem. Confira e tente de novo.",
      INVALID_LOGIN_CREDENTIALS: "E-mail ou senha não conferem. Confira e tente de novo.",
      USER_DISABLED: "Esta conta foi desativada. Fale com o responsável pelo app.",
      USER_NOT_FOUND: "Esta conta não foi encontrada. Entre de novo para continuar.",
      OPERATION_NOT_ALLOWED: "O login por e-mail e senha ainda não foi ativado no Firebase do Paco.",
      TOO_MANY_ATTEMPTS_TRY_LATER: "Muitas tentativas seguidas. Espere um pouco e tente de novo.",
      TOKEN_EXPIRED: "Sua sessão expirou. Entre de novo; seu progresso neste aparelho não se perde.",
      INVALID_ID_TOKEN: "Sua sessão expirou. Entre de novo; seu progresso neste aparelho não se perde.",
      INVALID_REFRESH_TOKEN: "Sua sessão expirou. Entre de novo; seu progresso neste aparelho não se perde.",
      CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "Por segurança, confirme sua senha atual e tente de novo.",
      ADMIN_ONLY_OPERATION: "A exclusão de conta está bloqueada nas configurações do Firebase. Avise o responsável pelo app."
    };
    return messages[c] || "Não consegui falar com a conta agora. Confira a internet e tente de novo.";
  }

  function friendlyFirestoreError(code, httpStatus) {
    const c = String(code || "").toUpperCase();
    if (c.indexOf("PERMISSION_DENIED") >= 0 || httpStatus === 403) {
      return "A nuvem recusou o acesso ao seu progresso. Isso costuma ser regra do Firestore ou configuração do projeto; seu progresso local está seguro.";
    }
    if (c.indexOf("RESOURCE_EXHAUSTED") >= 0 || httpStatus === 429) {
      return "A cota gratuita de sincronização de hoje acabou. Seu progresso fica guardado neste aparelho e sincroniza depois.";
    }
    if (c.indexOf("UNAUTHENTICATED") >= 0 || httpStatus === 401) {
      return "Sua sessão expirou. Entre de novo; seu progresso neste aparelho não se perde.";
    }
    if (c.indexOf("FAILED_PRECONDITION") >= 0 || c.indexOf("ABORTED") >= 0 || httpStatus === 409) {
      return "Outro aparelho sincronizou ao mesmo tempo. Vou juntar os progressos e tentar de novo.";
    }
    if (httpStatus >= 500) return "O serviço de sincronização tropeçou. Seu progresso local está seguro e eu tento de novo depois.";
    return "Não consegui sincronizar agora. Seu progresso local está seguro e eu tento de novo depois.";
  }

  function defaultStorage() {
    return {
      get(key) {
        try { return typeof localStorage !== "undefined" ? localStorage.getItem(key) : null; }
        catch (e) { return null; }
      },
      set(key, value) {
        try {
          if (typeof localStorage === "undefined") return false;
          localStorage.setItem(key, value);
          return true;
        } catch (e) { return false; }
      },
      remove(key) {
        try { if (typeof localStorage !== "undefined") localStorage.removeItem(key); }
        catch (e) { /* sem armazenamento: segue em memória */ }
      }
    };
  }

  function randomId() {
    try {
      if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
    } catch (e) { /* cai para o identificador simples abaixo */ }
    return "dev-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12);
  }

  function createSyncEngine(deps) {
    const d = deps || {};
    const config = d.config || FIREBASE_CONFIG;
    const configured = isFirebaseConfigured(config);
    const fetchFn = d.fetchFn || (typeof fetch !== "undefined" ? fetch.bind(typeof window !== "undefined" ? window : null) : null);
    const storage = d.storage || defaultStorage();
    const sanitizeState = d.sanitizeState;
    const getState = d.getState;
    const applyState = d.applyState;
    const onStatus = typeof d.onStatus === "function" ? d.onStatus : function () {};
    const now = typeof d.now === "function" ? d.now : () => Date.now();
    const setTimeoutFn = d.setTimeoutFn || setTimeout;
    const clearTimeoutFn = d.clearTimeoutFn || clearTimeout;
    const isOnline = typeof d.isOnline === "function" ? d.isOnline
      : () => typeof navigator === "undefined" || navigator.onLine !== false;
    const debounceMs = d.debounceMs == null ? 3000 : d.debounceMs;
    const retryBaseMs = d.retryBaseMs == null ? 5000 : d.retryBaseMs;
    const requestTimeoutMs = d.requestTimeoutMs == null ? 15000 : d.requestTimeoutMs;

    if (typeof sanitizeState !== "function" || typeof getState !== "function" || typeof applyState !== "function") {
      throw new Error("createSyncEngine precisa de sanitizeState, getState e applyState");
    }

    let meta = loadMeta();
    let mode = !configured ? "unconfigured"
      : (meta.refreshToken && meta.ownerUid ? "signed-in" : "guest");
    let syncState = !configured ? "local"
      : mode === "signed-in" ? (meta.pending ? "pending" : "synced") : "local";
    let lastMessage = "";
    let timer = null;
    let inFlight = null;
    let pendingSwitch = null;

    function loadMeta() {
      let raw = null;
      try { raw = JSON.parse(storage.get(SYNC_META_KEY) || "null"); } catch (e) { raw = null; }
      const m = isPlainObject(raw) ? raw : {};
      return {
        ownerUid: cleanString(m.ownerUid, 160),
        email: cleanString(m.email, 254),
        refreshToken: cleanString(m.refreshToken, 4096),
        idToken: cleanString(m.idToken, 8192),
        expiresAt: Number(m.expiresAt) || 0,
        deviceId: cleanString(m.deviceId, 120) || (d.deviceId || randomId()),
        revision: Math.max(0, Math.floor(Number(m.revision) || 0)),
        remoteUpdateTime: cleanString(m.remoteUpdateTime, 80),
        pending: m.pending === true,
        attempts: Math.max(0, Math.floor(Number(m.attempts) || 0)),
        lastSyncedHash: cleanString(m.lastSyncedHash, 64),
        lastLocalHash: cleanString(m.lastLocalHash, 64),
        lastLocalChangeAt: Number(m.lastLocalChangeAt) || 0,
        lastSyncAt: Number(m.lastSyncAt) || 0
      };
    }

    function persistMeta() {
      storage.set(SYNC_META_KEY, JSON.stringify(meta));
    }

    function status() {
      return {
        configured,
        mode,
        email: pendingSwitch ? pendingSwitch.session.email : meta.email,
        uid: pendingSwitch ? pendingSwitch.session.uid : meta.ownerUid,
        syncState,
        pending: meta.pending,
        lastSyncAt: meta.lastSyncAt,
        message: lastMessage
      };
    }

    function emit(message) {
      if (message != null) lastMessage = message;
      try { onStatus(status()); } catch (e) { /* UI não pode quebrar a sincronização */ }
      return status();
    }

    function setSyncState(next, message) {
      syncState = next;
      return emit(message == null ? lastMessage : message);
    }

    function schedule(delay) {
      if (timer) clearTimeoutFn(timer);
      timer = setTimeoutFn(() => {
        timer = null;
        syncNow("agendado").catch(() => {});
      }, Math.max(0, delay));
      if (timer && typeof timer.unref === "function") timer.unref();
    }

    function cancelSchedule() {
      if (timer) clearTimeoutFn(timer);
      timer = null;
    }

    async function requestJson(url, options) {
      if (!fetchFn) throw new SyncError("network", "Este navegador não conseguiu falar com a nuvem. Seu progresso local está seguro.", { retryable: true });
      const opts = Object.assign({}, options || {});
      let controller = null;
      let timeout = null;
      if (typeof AbortController !== "undefined" && requestTimeoutMs > 0) {
        controller = new AbortController();
        opts.signal = controller.signal;
        timeout = setTimeoutFn(() => controller.abort(), requestTimeoutMs);
        if (timeout && typeof timeout.unref === "function") timeout.unref();
      }
      let response;
      try {
        response = await fetchFn(url, opts);
      } catch (e) {
        throw new SyncError("network", isOnline()
          ? "Não consegui falar com a nuvem agora. Seu progresso local está seguro e eu tento de novo depois."
          : "Você está offline. Seu progresso fica neste aparelho e sincroniza quando a internet voltar.",
        { retryable: true });
      } finally {
        if (timeout) clearTimeoutFn(timeout);
      }
      let data = null;
      const text = typeof response.text === "function" ? await response.text() : "";
      if (text) {
        try { data = JSON.parse(text); } catch (e) { data = null; }
      }
      return { ok: !!response.ok, status: response.status || 0, data };
    }

    function authUrl(action) {
      return "https://identitytoolkit.googleapis.com/v1/accounts:" + action +
        "?key=" + encodeURIComponent(config.apiKey);
    }

    function continueUrl() {
      const url = cleanString(config.continueUrl, 500).trim();
      return /^https:\/\//i.test(url) ? url : "";
    }

    async function authRequest(action, body, extraHeaders) {
      const result = await requestJson(authUrl(action), {
        method: "POST",
        headers: Object.assign({ "Content-Type": "application/json" }, extraHeaders || {}),
        body: JSON.stringify(body)
      });
      if (!result.ok) {
        const code = result.data && result.data.error && result.data.error.message;
        throw new SyncError(String(code || "auth-error").split(":")[0],
          friendlyAuthError(code), { httpStatus: result.status, retryable: result.status >= 500 });
      }
      return result.data || {};
    }

    function sessionFromAuth(data, fallbackEmail) {
      return {
        uid: cleanString(data.localId, 160),
        email: cleanString(data.email || fallbackEmail, 254),
        idToken: cleanString(data.idToken, 8192),
        refreshToken: cleanString(data.refreshToken, 4096),
        expiresAt: now() + Math.max(60, Number(data.expiresIn) || 3600) * 1000
      };
    }

    function persistSession(session) {
      meta.ownerUid = session.uid;
      meta.email = session.email;
      meta.idToken = session.idToken;
      meta.refreshToken = session.refreshToken;
      meta.expiresAt = session.expiresAt;
      mode = "signed-in";
      persistMeta();
    }

    function clearTokens(nextMode) {
      meta.idToken = "";
      meta.refreshToken = "";
      meta.expiresAt = 0;
      mode = nextMode || "guest";
      persistMeta();
    }

    async function refreshSession() {
      if (!meta.refreshToken) {
        throw new SyncError("TOKEN_EXPIRED", friendlyAuthError("TOKEN_EXPIRED"));
      }
      const body = new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: meta.refreshToken
      });
      const result = await requestJson(
        "https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(config.apiKey),
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: body.toString()
        });
      if (!result.ok) {
        const code = result.data && result.data.error && result.data.error.message;
        throw new SyncError(String(code || "TOKEN_EXPIRED").split(":")[0],
          friendlyAuthError(code || "TOKEN_EXPIRED"),
          { httpStatus: result.status, retryable: result.status >= 500 });
      }
      const data = result.data || {};
      if (data.user_id && meta.ownerUid && data.user_id !== meta.ownerUid) {
        throw new SyncError("TOKEN_EXPIRED", friendlyAuthError("TOKEN_EXPIRED"));
      }
      meta.idToken = cleanString(data.id_token, 8192);
      meta.refreshToken = cleanString(data.refresh_token || meta.refreshToken, 4096);
      meta.expiresAt = now() + Math.max(60, Number(data.expires_in) || 3600) * 1000;
      persistMeta();
      return meta.idToken;
    }

    async function ensureIdToken(forceRefresh) {
      if (!forceRefresh && meta.idToken && meta.expiresAt - now() > 60000) return meta.idToken;
      return refreshSession();
    }

    async function firestoreRequest(path, options, retried) {
      const token = await ensureIdToken(false);
      const result = await requestJson(
        "https://firestore.googleapis.com/v1/projects/" +
          encodeURIComponent(config.projectId) + "/databases/(default)/documents" + path,
        Object.assign({}, options || {}, {
          headers: Object.assign({
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
          }, (options && options.headers) || {})
        }));
      if (result.status === 401 && !retried) {
        await ensureIdToken(true);
        return firestoreRequest(path, options, true);
      }
      return result;
    }

    function firestoreError(result) {
      const err = result.data && result.data.error;
      const code = err && (err.status || err.message);
      return new SyncError(String(code || "firestore-error"),
        friendlyFirestoreError(code, result.status),
        { httpStatus: result.status, retryable: result.status === 429 || result.status >= 500 });
    }

    async function fetchRemote() {
      const result = await firestoreRequest("/users/" + encodeURIComponent(meta.ownerUid), { method: "GET" });
      if (result.status === 404) return null;
      if (!result.ok) throw firestoreError(result);
      return parseRemoteDocument(result.data, sanitizeState);
    }

    async function writeRemote(state, remote, retried) {
      const revision = (remote ? remote.revision : 0) + 1;
      const built = buildFirestoreWrite(config, meta.ownerUid, state, revision, meta.deviceId, remote);
      const result = await requestJson(built.url, {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + await ensureIdToken(!!retried),
          "Content-Type": "application/json"
        },
        body: JSON.stringify(built.body)
      });
      if (result.status === 401 && !retried) return writeRemote(state, remote, true);
      if (!result.ok) throw firestoreError(result);
      const writeResult = result.data && Array.isArray(result.data.writeResults)
        ? result.data.writeResults[0] : null;
      return {
        revision,
        updateTime: cleanString(writeResult && writeResult.updateTime, 80)
      };
    }

    function markSynced(hash, revision, updateTime) {
      meta.pending = false;
      meta.attempts = 0;
      meta.lastSyncedHash = hash;
      meta.lastLocalHash = hash;
      meta.revision = revision || meta.revision;
      if (updateTime) meta.remoteUpdateTime = updateTime;
      meta.lastSyncAt = now();
      persistMeta();
      setSyncState("synced", "Progresso sincronizado com a sua conta.");
    }

    async function syncCycle(options) {
      const replaceLocal = !!(options && options.replaceLocalWithRemote);
      for (let attempt = 0; attempt < 3; attempt++) {
        const localBefore = sanitizeState(getState());
        const remote = await fetchRemote();
        let merged;
        if (replaceLocal) {
          merged = remote
            ? mergeStates(
                Object.assign({}, sanitizeState({}), {
                  customLessons: localBefore.customLessons,
                  installDismissed: localBefore.installDismissed
                }),
                remote.state, sanitizeState,
                { remoteUpdatedAt: Date.parse(remote.updatedAt) || 0 })
            : sanitizeState(Object.assign({}, sanitizeState({}), {
                customLessons: localBefore.customLessons,
                installDismissed: localBefore.installDismissed
              }));
        } else {
          merged = remote
            ? mergeStates(localBefore, remote.state, sanitizeState, {
                localUpdatedAt: meta.lastLocalChangeAt,
                remoteUpdatedAt: Date.parse(remote.updatedAt) || 0
              })
            : localBefore;
        }

        const mergedHash = stateHash(merged);
        if (canonical(syncableState(merged)) !== canonical(syncableState(localBefore))) {
          applyState(merged, { source: "sync" });
        }
        meta.lastLocalHash = mergedHash;

        if (remote && canonical(syncableState(merged)) === canonical(syncableState(remote.state))) {
          markSynced(mergedHash, remote.revision, remote.updateTime);
          return { ok: true, wrote: false, revision: remote.revision };
        }

        try {
          const written = await writeRemote(merged, remote);
          const currentHash = stateHash(sanitizeState(getState()));
          if (currentHash !== mergedHash) {
            meta.pending = true;
            meta.lastSyncedHash = mergedHash;
            meta.revision = written.revision;
            meta.remoteUpdateTime = written.updateTime;
            meta.lastSyncAt = now();
            persistMeta();
            setSyncState("pending", "Progresso novo neste aparelho; sincronizo em instantes.");
            schedule(debounceMs);
            return { ok: true, wrote: true, revision: written.revision, pending: true };
          }
          markSynced(mergedHash, written.revision, written.updateTime);
          return { ok: true, wrote: true, revision: written.revision };
        } catch (e) {
          const conflict = e && (e.httpStatus === 409 ||
            /FAILED_PRECONDITION|ABORTED/i.test(String(e.code || "")));
          if (conflict && attempt < 2) continue;
          throw e;
        }
      }
      throw new SyncError("conflict", "Outro aparelho está sincronizando ao mesmo tempo. Seu progresso local está seguro; tento de novo em instantes.", { retryable: true });
    }

    async function runSync(options) {
      if (!configured) return { ok: false, reason: "unconfigured" };
      if (mode !== "signed-in" || !meta.refreshToken) return { ok: false, reason: "guest" };
      if (!isOnline()) {
        meta.pending = true;
        persistMeta();
        setSyncState("offline", "Você está offline. Seu progresso fica neste aparelho e sincroniza quando a internet voltar.");
        return { ok: false, reason: "offline" };
      }
      setSyncState("syncing", "Sincronizando seu progresso…");
      try {
        return await syncCycle(options);
      } catch (e) {
        const err = e instanceof SyncError ? e
          : new SyncError("unknown", "Não consegui sincronizar agora. Seu progresso local está seguro.", { retryable: true });
        meta.pending = true;
        if (/TOKEN_EXPIRED|INVALID_ID_TOKEN|INVALID_REFRESH_TOKEN|USER_NOT_FOUND|USER_DISABLED|UNAUTHENTICATED/.test(err.code)) {
          clearTokens("session-expired");
          persistMeta();
          setSyncState("auth-required", err.userMessage);
          return { ok: false, reason: "auth-required", error: err };
        }
        meta.attempts += 1;
        persistMeta();
        const offline = err.code === "network" && !isOnline();
        setSyncState(offline ? "offline" : "error", err.userMessage);
        if (err.retryable || err.code === "network") {
          const delay = Math.min(300000, retryBaseMs * Math.pow(2, Math.min(6, meta.attempts - 1)));
          schedule(delay);
        }
        return { ok: false, reason: offline ? "offline" : "error", error: err };
      }
    }

    function syncNow(reason, options) {
      if (inFlight) return inFlight;
      const run = async () => {
        if (typeof d.lockFn === "function") return d.lockFn(() => runSync(options));
        if (typeof navigator !== "undefined" && navigator.locks && navigator.locks.request) {
          return navigator.locks.request("redes-com-paco-sync", () => runSync(options));
        }
        return runSync(options);
      };
      inFlight = run().finally(() => { inFlight = null; });
      return inFlight;
    }

    function notifyLocalChange(state) {
      const clean = sanitizeState(state || getState());
      const hash = stateHash(clean);
      if (hash === meta.lastLocalHash && !meta.pending) return status();
      meta.lastLocalHash = hash;
      meta.lastLocalChangeAt = now();
      if (configured && mode === "signed-in" && hash !== meta.lastSyncedHash) {
        meta.pending = true;
        persistMeta();
        setSyncState(isOnline() ? "pending" : "offline",
          isOnline() ? "Progresso novo neste aparelho; sincronizo em instantes."
                     : "Você está offline. Seu progresso fica neste aparelho e sincroniza quando a internet voltar.");
        schedule(debounceMs);
      } else {
        persistMeta();
        emit();
      }
      return status();
    }

    function validateCredentials(email, password, creating) {
      const cleanEmail = cleanString(email, 254).trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        throw new SyncError("INVALID_EMAIL", friendlyAuthError("INVALID_EMAIL"));
      }
      if (typeof password !== "string" || !password) {
        throw new SyncError("MISSING_PASSWORD", friendlyAuthError("MISSING_PASSWORD"));
      }
      if (creating && password.length < 8) {
        throw new SyncError("WEAK_PASSWORD", friendlyAuthError("WEAK_PASSWORD"));
      }
      return cleanEmail;
    }

    async function finishSignIn(session, creating) {
      const local = sanitizeState(getState());
      const differentOwner = meta.ownerUid && meta.ownerUid !== session.uid;
      if (differentOwner && hasMeaningfulProgress(local)) {
        pendingSwitch = { session, previousMeta: clone(meta), previousMode: mode };
        mode = "switch-pending";
        setSyncState("pending",
          "Este aparelho tem progresso de outra conta. Escolha juntar com esta conta, usar só o progresso da nuvem ou cancelar — nada foi misturado ainda.");
        return { ok: true, needsAccountSwitchDecision: true, email: session.email };
      }
      if (differentOwner) {
        meta.revision = 0;
        meta.remoteUpdateTime = "";
        meta.lastSyncedHash = "";
      }
      persistSession(session);
      meta.pending = true;
      persistMeta();
      let verificationEmailSent = false;
      if (creating) {
        try {
          const body = { requestType: "VERIFY_EMAIL", idToken: session.idToken };
          const url = continueUrl();
          if (url) body.continueUrl = url;
          await authRequest("sendOobCode", body, { "X-Firebase-Locale": "pt-BR" });
          verificationEmailSent = true;
        } catch (e) { /* conta criada; confirmação pode ser reenviada depois */ }
      }
      const sync = await syncNow(creating ? "cadastro" : "login");
      emit(sync.ok
        ? (creating
            ? "Conta criada e progresso sincronizado." +
              (verificationEmailSent ? " Enviamos um e-mail para confirmar seu endereço." : "")
            : "Você entrou e seu progresso foi sincronizado.")
        : lastMessage);
      return { ok: true, email: session.email, sync, verificationEmailSent };
    }

    async function signUp(email, password) {
      if (!configured) throw new SyncError("unconfigured", "A conta ainda não foi configurada neste app. Seu progresso continua salvo neste aparelho.");
      const cleanEmail = validateCredentials(email, password, true);
      const data = await authRequest("signUp", {
        email: cleanEmail, password, returnSecureToken: true
      });
      return finishSignIn(sessionFromAuth(data, cleanEmail), true);
    }

    async function signIn(email, password) {
      if (!configured) throw new SyncError("unconfigured", "A conta ainda não foi configurada neste app. Seu progresso continua salvo neste aparelho.");
      const cleanEmail = validateCredentials(email, password, false);
      const data = await authRequest("signInWithPassword", {
        email: cleanEmail, password, returnSecureToken: true
      });
      return finishSignIn(sessionFromAuth(data, cleanEmail), false);
    }

    async function resolveAccountSwitch(choice) {
      if (!pendingSwitch) return { ok: false, reason: "no-pending-switch" };
      const pending = pendingSwitch;
      if (choice === "cancel") {
        meta = pending.previousMeta;
        mode = pending.previousMode;
        pendingSwitch = null;
        persistMeta();
        setSyncState(mode === "signed-in" ? (meta.pending ? "pending" : "synced") : "local",
          "Troca de conta cancelada. Nada foi misturado nem apagado.");
        return { ok: true, cancelled: true };
      }
      if (choice !== "merge" && choice !== "replace") {
        throw new SyncError("invalid-choice", "Escolha juntar os progressos, usar só o da nuvem ou cancelar.");
      }
      /* Só troca a sessão depois de saber que dá para baixar a nuvem no
         modo "replace"; no merge, a pendência protege o progresso. */
      const previousMeta = clone(meta);
      meta.revision = 0;
      meta.remoteUpdateTime = "";
      meta.lastSyncedHash = "";
      persistSession(pending.session);
      meta.pending = true;
      persistMeta();
      if (choice === "replace" && typeof d.backupLocalState === "function") {
        d.backupLocalState(sanitizeState(getState()));
      }
      const sync = await syncNow("troca-de-conta", { replaceLocalWithRemote: choice === "replace" });
      if (!sync.ok && choice === "replace") {
        /* Não substituiu nada: volta para a decisão, sem perder o local. */
        meta = previousMeta;
        mode = "switch-pending";
        pendingSwitch = pending;
        persistMeta();
        emit(lastMessage || "Não consegui baixar o progresso da nuvem. Nada foi substituído.");
        return { ok: false, needsAccountSwitchDecision: true, sync };
      }
      pendingSwitch = null;
      emit(sync.ok
        ? (choice === "merge"
            ? "Progressos juntados sem apagar aulas nem duplicar XP."
            : "Agora este aparelho usa o progresso desta conta. O progresso anterior ficou em backup neste aparelho.")
        : lastMessage);
      return { ok: true, sync };
    }

    async function sendPasswordReset(email) {
      if (!configured) throw new SyncError("unconfigured", "A conta ainda não foi configurada neste app.");
      const cleanEmail = validateCredentials(email, "senha-temporaria", false);
      const body = { requestType: "PASSWORD_RESET", email: cleanEmail };
      const url = continueUrl();
      if (url) body.continueUrl = url;
      try {
        await authRequest("sendOobCode", body, { "X-Firebase-Locale": "pt-BR" });
      } catch (e) {
        if (e && /INVALID_CONTINUE_URI|UNAUTHORIZED_DOMAIN/.test(e.code)) {
          delete body.continueUrl;
          await authRequest("sendOobCode", body, { "X-Firebase-Locale": "pt-BR" });
        } else if (!e || e.code !== "EMAIL_NOT_FOUND") {
          throw e;
        }
        /* EMAIL_NOT_FOUND vira a mesma resposta genérica, para não revelar
           se um e-mail tem conta. */
      }
      const message = "Se esse e-mail tiver conta no Paco, enviamos um link para criar uma senha nova. Confira também o spam.";
      emit(message);
      return { ok: true, message };
    }

    function logout() {
      cancelSchedule();
      if (pendingSwitch) {
        meta = pendingSwitch.previousMeta;
        mode = pendingSwitch.previousMode;
        pendingSwitch = null;
      }
      clearTokens("guest");
      setSyncState("local", meta.pending
        ? "Você saiu. O progresso continua neste aparelho; há alterações esperando a próxima entrada nesta conta para sincronizar."
        : "Você saiu. O progresso continua neste aparelho, como convidado.");
      return status();
    }

    async function deleteAccount(password, options) {
      if (!configured || mode !== "signed-in" || !meta.email) {
        throw new SyncError("auth-required", "Entre na conta antes de excluí-la.");
      }
      if (typeof password !== "string" || !password) {
        throw new SyncError("MISSING_PASSWORD", "Digite sua senha atual para confirmar a exclusão.");
      }
      cancelSchedule();
      const data = await authRequest("signInWithPassword", {
        email: meta.email, password, returnSecureToken: true
      });
      const session = sessionFromAuth(data, meta.email);
      if (session.uid !== meta.ownerUid) {
        throw new SyncError("auth-required", "A senha não confere com a conta que está aberta neste aparelho.");
      }
      persistSession(session);

      const docResult = await firestoreRequest(
        "/users/" + encodeURIComponent(meta.ownerUid), { method: "DELETE" });
      if (!docResult.ok && docResult.status !== 404) throw firestoreError(docResult);

      await authRequest("delete", { idToken: await ensureIdToken(false) });

      const eraseLocal = !!(options && options.eraseLocal);
      meta.ownerUid = "";
      meta.email = "";
      meta.revision = 0;
      meta.remoteUpdateTime = "";
      meta.pending = false;
      meta.attempts = 0;
      meta.lastSyncedHash = "";
      clearTokens("guest");
      if (eraseLocal && typeof d.resetLocalState === "function") d.resetLocalState();
      meta.lastLocalHash = stateHash(sanitizeState(getState()));
      persistMeta();
      setSyncState("local", eraseLocal
        ? "Conta, progresso da nuvem e progresso deste aparelho foram apagados."
        : "Conta e progresso da nuvem foram apagados. O progresso deste aparelho continua aqui, como convidado.");
      return { ok: true, erasedLocal: eraseLocal };
    }

    function init() {
      const localHash = stateHash(sanitizeState(getState()));
      if (!meta.lastLocalHash) {
        meta.lastLocalHash = localHash;
        meta.lastLocalChangeAt = meta.lastLocalChangeAt || now();
        persistMeta();
      } else if (configured && mode === "signed-in" && localHash !== meta.lastSyncedHash) {
        meta.pending = true;
        persistMeta();
      }
      emit(!configured
        ? "Conta ainda não configurada: progresso salvo só neste aparelho."
        : mode === "signed-in"
          ? (meta.pending ? "Há progresso esperando sincronização." : "Conta conectada neste aparelho.")
          : "Você está como convidado: progresso salvo neste aparelho.");
      if (configured && mode === "signed-in") schedule(1200);
      return status();
    }

    function handleStorageEvent(key) {
      if (key !== SYNC_META_KEY) return status();
      const previousUid = meta.ownerUid;
      meta = loadMeta();
      if (pendingSwitch) return status();
      mode = !configured ? "unconfigured"
        : (meta.refreshToken && meta.ownerUid ? "signed-in" : "guest");
      syncState = !configured || mode !== "signed-in" ? "local"
        : (meta.pending ? "pending" : "synced");
      emit(previousUid !== meta.ownerUid
        ? "A conta deste aparelho mudou em outra aba."
        : lastMessage);
      return status();
    }

    return {
      init,
      status,
      notifyLocalChange,
      syncNow,
      signUp,
      signIn,
      resolveAccountSwitch,
      sendPasswordReset,
      logout,
      deleteAccount,
      handleStorageEvent,
      _meta: () => clone(meta)
    };
  }

  return {
    FIREBASE_CONFIG,
    SYNC_META_KEY,
    STATE_VERSION,
    MAX_STATE_JSON_CHARS,
    SyncError,
    isFirebaseConfigured,
    syncableState,
    mergeStates,
    hasMeaningfulProgress,
    serializeRemoteState,
    parseRemoteDocument,
    buildFirestoreWrite,
    friendlyAuthError,
    friendlyFirestoreError,
    createSyncEngine
  };
});
