"use strict";
/* Testes da sincronização Firebase — sem rede e sem projeto real.
   Um Firebase falso em memória imita Auth REST + Firestore REST,
   incluindo pré-condição de updateTime e erros relevantes. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const app = require("../app.js");
const sync = require("../sync.js");
const root = path.join(__dirname, "..");

const CONFIG = {
  apiKey: "AIzaSyFakePublicKeyForTestsOnly123456",
  authDomain: "paco-teste.firebaseapp.com",
  projectId: "paco-teste",
  appId: "1:1234567890:web:abcdef123456",
  continueUrl: "https://maelzituo.github.io/Paco/"
};

function response(status, data) {
  return {
    ok: status >= 200 && status < 300,
    status,
    text: async () => data == null ? "" : JSON.stringify(data)
  };
}
function authError(code) {
  return response(400, { error: { code: 400, message: code } });
}
function firestoreError(status, code) {
  return response(status, { error: { code: status, message: code, status: code } });
}

class FakeFirebase {
  constructor() {
    this.users = new Map(); /* email -> {uid,email,password} */
    this.docs = new Map();  /* uid -> {fields,updateTime} */
    this.calls = [];
    this.offline = false;
    this.conflictOnce = false;
    this.firestoreFailure = null;
    this.seq = 0;
    this.oob = [];
  }
  addUser(email, password) {
    const uid = "uid-" + (++this.seq);
    this.users.set(email, { uid, email, password });
    return uid;
  }
  seedDoc(uid, state, revision = 1) {
    const built = sync.buildFirestoreWrite(CONFIG, uid, app.sanitizeState(state), revision, "seed-device", null);
    const fields = built.body.writes[0].update.fields;
    fields.updated_at = { timestampValue: "2026-12-15T10:00:00.000Z" };
    const doc = { fields, updateTime: "2026-12-15T10:00:0" + revision + ".000000Z" };
    this.docs.set(uid, doc);
    return doc;
  }
  docState(uid) {
    const doc = this.docs.get(uid);
    if (!doc) return null;
    return sync.parseRemoteDocument(
      { fields: doc.fields, updateTime: doc.updateTime }, app.sanitizeState);
  }
  tokenUid(headers) {
    const auth = (headers && headers.Authorization) || "";
    const match = /^Bearer id:([^:]+):/.exec(auth);
    return match ? match[1] : "";
  }
  async fetch(url, options = {}) {
    const parsed = new URL(url);
    const method = options.method || "GET";
    this.calls.push({ url, method });
    if (this.offline) throw new TypeError("fetch failed");
    const body = options.body && String(options.body).startsWith("{")
      ? JSON.parse(options.body) : null;

    if (parsed.hostname === "securetoken.googleapis.com") {
      const params = new URLSearchParams(String(options.body || ""));
      const refresh = params.get("refresh_token") || "";
      const uid = refresh.startsWith("refresh:") ? refresh.slice(8) : "";
      const user = [...this.users.values()].find((u) => u.uid === uid);
      if (!user) return authError("TOKEN_EXPIRED");
      return response(200, {
        id_token: `id:${uid}:${++this.seq}`,
        refresh_token: refresh,
        expires_in: "3600",
        user_id: uid
      });
    }

    if (parsed.hostname === "identitytoolkit.googleapis.com") {
      const action = decodeURIComponent(parsed.pathname.split("accounts:")[1] || "");
      if (action === "signUp") {
        if (this.users.has(body.email)) return authError("EMAIL_EXISTS");
        const uid = this.addUser(body.email, body.password);
        return response(200, {
          localId: uid, email: body.email,
          idToken: `id:${uid}:${++this.seq}`,
          refreshToken: `refresh:${uid}`, expiresIn: "3600"
        });
      }
      if (action === "signInWithPassword") {
        const user = this.users.get(body.email);
        if (!user || user.password !== body.password) return authError("INVALID_LOGIN_CREDENTIALS");
        return response(200, {
          localId: user.uid, email: user.email, registered: true,
          idToken: `id:${user.uid}:${++this.seq}`,
          refreshToken: `refresh:${user.uid}`, expiresIn: "3600"
        });
      }
      if (action === "sendOobCode") {
        this.oob.push(body);
        if (body.requestType === "PASSWORD_RESET" && !this.users.has(body.email)) {
          return authError("EMAIL_NOT_FOUND");
        }
        return response(200, { email: body.email || "" });
      }
      if (action === "delete") {
        const match = /^id:([^:]+):/.exec(body.idToken || "");
        const uid = match ? match[1] : "";
        const user = [...this.users.values()].find((u) => u.uid === uid);
        if (!user) return authError("USER_NOT_FOUND");
        this.users.delete(user.email);
        return response(200, {});
      }
      return authError("OPERATION_NOT_ALLOWED");
    }

    if (parsed.hostname === "firestore.googleapis.com") {
      if (this.firestoreFailure) {
        const failure = this.firestoreFailure;
        this.firestoreFailure = null;
        return firestoreError(failure.status, failure.code);
      }
      const uid = this.tokenUid(options.headers);
      if (parsed.pathname.endsWith("/documents:commit")) {
        const write = body.writes[0];
        const docUid = write.update.name.split("/users/")[1];
        if (!uid || uid !== docUid) return firestoreError(403, "PERMISSION_DENIED");
        const existing = this.docs.get(docUid);
        const pre = write.currentDocument || {};
        if (this.conflictOnce && existing) {
          this.conflictOnce = false;
          existing.fields.revision = {
            integerValue: String(Number(existing.fields.revision.integerValue) + 1)
          };
          existing.updateTime = "2026-12-15T11:00:00.000000Z";
          return firestoreError(409, "FAILED_PRECONDITION");
        }
        if (pre.exists === false && existing) return firestoreError(409, "FAILED_PRECONDITION");
        if (pre.updateTime && (!existing || existing.updateTime !== pre.updateTime)) {
          return firestoreError(409, "FAILED_PRECONDITION");
        }
        const fields = Object.assign({}, write.update.fields, {
          updated_at: { timestampValue: new Date(Date.UTC(2026, 11, 15, 12, 0, ++this.seq)).toISOString() }
        });
        const updateTime = "2026-12-15T12:00:" + String(this.seq).padStart(2, "0") + ".000000Z";
        this.docs.set(docUid, { fields, updateTime });
        return response(200, {
          writeResults: [{ updateTime, transformResults: [{ timestampValue: fields.updated_at.timestampValue }] }],
          commitTime: fields.updated_at.timestampValue
        });
      }
      const docMatch = /\/documents\/users\/([^/]+)$/.exec(decodeURIComponent(parsed.pathname));
      if (docMatch) {
        const docUid = docMatch[1];
        if (!uid || uid !== docUid) return firestoreError(403, "PERMISSION_DENIED");
        if (method === "GET") {
          const doc = this.docs.get(docUid);
          if (!doc) return firestoreError(404, "NOT_FOUND");
          return response(200, {
            name: `projects/${CONFIG.projectId}/databases/(default)/documents/users/${docUid}`,
            fields: doc.fields, updateTime: doc.updateTime
          });
        }
        if (method === "DELETE") {
          this.docs.delete(docUid);
          return response(200, {});
        }
      }
      return firestoreError(404, "NOT_FOUND");
    }
    throw new Error("URL inesperada no teste: " + url);
  }
}

function harness(fake, initialState, opts = {}) {
  const store = new Map();
  const timers = new Map();
  let timerSeq = 0;
  let current = app.sanitizeState(initialState || {});
  const events = { backups: [], resets: 0, statuses: [] };
  const engine = sync.createSyncEngine({
    config: opts.config || CONFIG,
    fetchFn: (url, options) => fake.fetch(url, options),
    storage: {
      get: (k) => store.has(k) ? store.get(k) : null,
      set: (k, v) => { store.set(k, v); return true; },
      remove: (k) => store.delete(k)
    },
    sanitizeState: app.sanitizeState,
    getState: () => current,
    applyState: (next) => { current = app.sanitizeState(next); },
    backupLocalState: (previous) => events.backups.push(previous),
    resetLocalState: () => { events.resets++; current = app.defaultState(); },
    onStatus: (status) => events.statuses.push(status),
    now: () => Date.UTC(2026, 11, 15, 12, 0, 0),
    setTimeoutFn: (fn, delay) => {
      const id = ++timerSeq;
      timers.set(id, { fn, delay });
      return { id, unref() {} };
    },
    clearTimeoutFn: (timer) => { if (timer) timers.delete(timer.id); },
    isOnline: () => !fake.offline,
    debounceMs: 10,
    retryBaseMs: 10,
    requestTimeoutMs: 0,
    deviceId: opts.deviceId || "device-test"
  });
  return {
    engine, store, timers, events,
    get state() { return current; },
    set state(next) { current = app.sanitizeState(next); },
    async runTimers() {
      const pending = [...timers.values()];
      timers.clear();
      for (const timer of pending) await timer.fn();
      await new Promise((resolve) => setImmediate(resolve));
    }
  };
}

/* ---------- Configuração e projeção ---------- */
test("configuração placeholder mantém conta desligada; parcial não liga", () => {
  // A configuração real do projeto já está colada em sync.js.
  assert.equal(sync.isFirebaseConfigured(sync.FIREBASE_CONFIG), true);
  assert.equal(sync.isFirebaseConfigured({ apiKey: "COLE_AQUI_X",
    authDomain: "COLE_AQUI", projectId: "COLE_AQUI", appId: "COLE_AQUI" }), false);
  assert.equal(sync.isFirebaseConfigured({ ...CONFIG, apiKey: "COLE_AQUI_X" }), false);
  assert.equal(sync.isFirebaseConfigured({ ...CONFIG, projectId: "" }), false);
  assert.equal(sync.isFirebaseConfigured(CONFIG), true);
});

test("projeção sincronizável exclui tema, aulas extras e installDismissed", () => {
  const projected = sync.syncableState(app.sanitizeState({
    xp: 10, customLessons: [{ title: "Local", body: "Só aqui" }],
    installDismissed: true
  }));
  assert.equal(projected.xp, 10);
  assert.equal("customLessons" in projected, false);
  assert.equal("installDismissed" in projected, false);
  assert.equal("theme" in projected, false);
});

test("sem configuração: app segue local e nenhuma rede é chamada", async () => {
  const fake = new FakeFirebase();
  const h = harness(fake, { xp: 70, completed: { m1l1: true } },
    { config: { apiKey: "COLE_AQUI_X", authDomain: "COLE_AQUI",
      projectId: "COLE_AQUI", appId: "COLE_AQUI" } });
  const status = h.engine.init();
  assert.equal(status.mode, "unconfigured");
  assert.equal(status.syncState, "local");
  h.engine.notifyLocalChange(h.state);
  await assert.rejects(() => h.engine.signIn("a@b.com", "senha12345"),
    /ainda não foi configurada/);
  assert.equal(fake.calls.length, 0);
  assert.equal(h.state.xp, 70);
});

/* ---------- Merge ---------- */
test("merge a favor do progresso: união, maior quizBest, XP sem somar, SM-2 sem regredir", () => {
  const local = app.sanitizeState({
    name: "Ismael", xp: 300, streak: 4, lastStudy: "2026-12-15",
    completed: { m1l1: true, m1l2: true },
    quizBest: { m1l1: 3, m1l2: 2 },
    review: { "m1l1:0": { ease: 2.5, interval: 3, reps: 2, lapses: 0, due: "2026-12-18", seen: 3, correct: 3 } },
    certificates: [{ id: "cert-m1", module: "Fundamentos", date: "2026-12-14", hours: 8, name: "Ismael", code: "PACO-1" }],
    missions: { date: "2026-12-15", lesson: true, review: false, lab: false },
    dailyCaps: { date: "2026-12-15", lab: 10, subnet: 0, review: 20 },
    customLessons: [{ title: "Local", body: "Fica" }],
    installDismissed: true
  });
  const remote = app.sanitizeState({
    name: "Ismael D.", xp: 450, streak: 2, lastStudy: "2026-12-14",
    completed: { m1l1: true, m1l3: true },
    quizBest: { m1l1: 2, m1l3: 3 },
    review: {
      "m1l1:0": { ease: 2.3, interval: 0, reps: 0, lapses: 1, due: "2026-12-14", seen: 2, correct: 1 },
      "m1l3:1": { ease: 2.5, interval: 1, reps: 1, lapses: 0, due: "2026-12-16", seen: 1, correct: 1 }
    },
    certificates: [{ id: "cert-m2", module: "OSI", date: "2026-12-15", hours: 4, name: "Ismael", code: "PACO-2" }],
    missions: { date: "2026-12-15", lesson: false, review: true, lab: false },
    dailyCaps: { date: "2026-12-15", lab: 0, subnet: 25, review: 5 },
    customLessons: [{ title: "Remota", body: "Não vem" }]
  });
  const merged = sync.mergeStates(local, remote, app.sanitizeState,
    { localUpdatedAt: 2000, remoteUpdatedAt: 1000 });
  assert.equal(merged.xp, 450); /* maior, não 750 */
  assert.deepEqual(Object.keys(merged.completed).sort(), ["m1l1", "m1l2", "m1l3"]);
  assert.deepEqual(merged.quizBest, { m1l1: 3, m1l2: 2, m1l3: 3 });
  assert.equal(merged.review["m1l1:0"].seen, 3);
  assert.equal(merged.review["m1l1:0"].due, "2026-12-18");
  assert.ok(merged.review["m1l3:1"]);
  assert.deepEqual(merged.certificates.map((c) => c.id), ["cert-m1", "cert-m2"]);
  assert.equal(merged.streak, 4);
  assert.equal(merged.lastStudy, "2026-12-15");
  assert.deepEqual(merged.missions, { date: "2026-12-15", lesson: true, review: true, lab: false });
  assert.deepEqual(merged.dailyCaps, { date: "2026-12-15", lab: 10, subnet: 25, review: 20 });
  assert.equal(merged.name, "Ismael");
  assert.equal(merged.customLessons[0].title, "Local");
  assert.equal(merged.installDismissed, true);
});

test("merge: data mais recente vence em streak, missões e tetos", () => {
  const merged = sync.mergeStates(
    app.sanitizeState({
      streak: 9, lastStudy: "2026-12-10",
      missions: { date: "2026-12-10", lesson: true, review: true, lab: true },
      dailyCaps: { date: "2026-12-10", lab: 10, subnet: 25, review: 50 }
    }),
    app.sanitizeState({
      streak: 1, lastStudy: "2026-12-15",
      missions: { date: "2026-12-15", lesson: false, review: false, lab: true },
      dailyCaps: { date: "2026-12-15", lab: 0, subnet: 0, review: 0 }
    }),
    app.sanitizeState);
  assert.equal(merged.streak, 1);
  assert.deepEqual(merged.missions, { date: "2026-12-15", lesson: false, review: false, lab: true });
  assert.deepEqual(merged.dailyCaps, { date: "2026-12-15", lab: 0, subnet: 0, review: 0 });
});

test("documento remoto adulterado é sanitizado; inválido e futuro são recusados sem sobrescrever", () => {
  const tampered = sync.buildFirestoreWrite(CONFIG, "uid-1", app.sanitizeState({ xp: 10 }), 3, "dev", null);
  const fields = tampered.body.writes[0].update.fields;
  fields.state_json = { stringValue: JSON.stringify({
    app: "redes-com-paco", kind: "progresso", version: 2,
    state: {
      xp: 999999999, name: "<script>alert(1)</script>",
      completed: { m1l1: true, falso: true },
      customLessons: [{ title: "X", body: "Y" }]
    }
  }) };
  fields.updated_at = { timestampValue: "2026-12-15T10:00:00.000Z" };
  const parsed = sync.parseRemoteDocument({ fields, updateTime: "t" }, app.sanitizeState);
  assert.equal(parsed.state.xp, 1000000);
  assert.deepEqual(Object.keys(parsed.state.completed), ["m1l1"]);
  assert.equal(parsed.revision, 3);

  const bad = JSON.parse(JSON.stringify(fields));
  bad.state_json = { stringValue: "não é json" };
  assert.throws(() => sync.parseRemoteDocument({ fields: bad }, app.sanitizeState),
    /formato estranho/);
  const future = JSON.parse(JSON.stringify(fields));
  future.state_version = { integerValue: "99" };
  assert.throws(() => sync.parseRemoteDocument({ fields: future }, app.sanitizeState),
    /versão mais nova/);
});

test("escrita Firestore usa pré-condição, revisão e relógio do servidor", () => {
  const create = sync.buildFirestoreWrite(CONFIG, "uid-9", app.sanitizeState({ xp: 5 }), 1, "dev-1", null);
  const write = create.body.writes[0];
  assert.deepEqual(write.currentDocument, { exists: false });
  assert.deepEqual(write.updateTransforms,
    [{ fieldPath: "updated_at", setToServerValue: "REQUEST_TIME" }]);
  assert.equal(write.update.fields.revision.integerValue, "1");
  assert.match(write.update.name, /documents\/users\/uid-9$/);

  const update = sync.buildFirestoreWrite(CONFIG, "uid-9", app.sanitizeState({ xp: 6 }), 2, "dev-1",
    { updateTime: "2026-12-15T10:00:00.000000Z" });
  assert.deepEqual(update.body.writes[0].currentDocument,
    { updateTime: "2026-12-15T10:00:00.000000Z" });
});

/* ---------- Conta e primeiro login ---------- */
test("cadastro sobe o progresso local do convidado e envia confirmação de e-mail", async () => {
  const fake = new FakeFirebase();
  const h = harness(fake, { xp: 120, completed: { m1l1: true }, name: "Ismael" });
  h.engine.init();
  const result = await h.engine.signUp("ismael@exemplo.com", "senha-forte-1");
  assert.equal(result.ok, true);
  assert.equal(result.verificationEmailSent, true);
  assert.equal(h.engine.status().mode, "signed-in");
  assert.equal(h.engine.status().syncState, "synced");
  const uid = h.engine.status().uid;
  const remote = fake.docState(uid);
  assert.equal(remote.state.xp, 120);
  assert.equal(remote.state.completed.m1l1, true);
  assert.equal(remote.revision, 1);
  assert.ok(fake.oob.some((o) => o.requestType === "VERIFY_EMAIL"));
});

test("primeiro login com nuvem existente junta local e nuvem", async () => {
  const fake = new FakeFirebase();
  const uid = fake.addUser("ismael@exemplo.com", "senha-forte-1");
  fake.seedDoc(uid, { xp: 500, completed: { m1l1: true, m1l2: true } }, 4);
  const h = harness(fake, { xp: 200, completed: { m1l1: true } });
  h.engine.init();
  await h.engine.signIn("ismael@exemplo.com", "senha-forte-1");
  assert.equal(h.state.xp, 500);
  assert.deepEqual(Object.keys(h.state.completed).sort(), ["m1l1", "m1l2"]);
  assert.equal(fake.docState(uid).revision, 4); /* merge igual à nuvem: sem escrita */
});

test("erros de login viram linguagem simples, sem código cru", async () => {
  const fake = new FakeFirebase();
  fake.addUser("ismael@exemplo.com", "senha-forte-1");
  const h = harness(fake, {});
  h.engine.init();
  await assert.rejects(() => h.engine.signIn("ismael@exemplo.com", "errada-123"),
    (err) => {
      assert.match(err.userMessage, /não conferem/);
      assert.doesNotMatch(err.userMessage, /INVALID/);
      return true;
    });
  await assert.rejects(() => h.engine.signUp("ismael@exemplo.com", "senha-forte-1"),
    /já tem conta/);
});

test("recuperação de senha responde igual exista ou não a conta", async () => {
  const fake = new FakeFirebase();
  fake.addUser("ismael@exemplo.com", "senha-forte-1");
  const h = harness(fake, {});
  h.engine.init();
  const known = await h.engine.sendPasswordReset("ismael@exemplo.com");
  const unknown = await h.engine.sendPasswordReset("ninguem@exemplo.com");
  assert.equal(known.message, unknown.message);
  assert.match(known.message, /Se esse e-mail tiver conta/);
});

/* ---------- Dois aparelhos, conflito e offline ---------- */
test("dois aparelhos convergem sem perder aula nem duplicar XP", async () => {
  const fake = new FakeFirebase();
  const uid = fake.addUser("ismael@exemplo.com", "senha-forte-1");
  const phone = harness(fake, { xp: 100, completed: { m1l1: true } }, { deviceId: "celular" });
  const pc = harness(fake, { xp: 100, completed: { m1l1: true } }, { deviceId: "pc" });
  phone.engine.init(); pc.engine.init();
  await phone.engine.signIn("ismael@exemplo.com", "senha-forte-1");
  await pc.engine.signIn("ismael@exemplo.com", "senha-forte-1");

  phone.state = { xp: 180, completed: { m1l1: true, m1l2: true } };
  phone.engine.notifyLocalChange(phone.state);
  await phone.engine.syncNow("manual");

  pc.state = { xp: 150, completed: { m1l1: true, m1l3: true } };
  pc.engine.notifyLocalChange(pc.state);
  await pc.engine.syncNow("manual");

  assert.equal(pc.state.xp, 180);
  assert.deepEqual(Object.keys(pc.state.completed).sort(), ["m1l1", "m1l2", "m1l3"]);
  assert.equal(fake.docState(uid).state.xp, 180);

  await phone.engine.syncNow("manual");
  assert.deepEqual(Object.keys(phone.state.completed).sort(), ["m1l1", "m1l2", "m1l3"]);
});

test("conflito de escrita simultânea baixa, junta e tenta de novo", async () => {
  const fake = new FakeFirebase();
  const uid = fake.addUser("ismael@exemplo.com", "senha-forte-1");
  fake.seedDoc(uid, { xp: 100, completed: { m1l1: true } }, 1);
  const h = harness(fake, { xp: 100, completed: { m1l1: true } });
  h.engine.init();
  await h.engine.signIn("ismael@exemplo.com", "senha-forte-1");
  h.state = { xp: 160, completed: { m1l1: true, m1l2: true } };
  h.engine.notifyLocalChange(h.state);
  fake.conflictOnce = true;
  const result = await h.engine.syncNow("manual");
  assert.equal(result.ok, true);
  assert.equal(fake.docState(uid).state.xp, 160);
  assert.ok(fake.docState(uid).revision >= 3);
});

test("offline enfileira com debounce e sincroniza ao voltar", async () => {
  const fake = new FakeFirebase();
  const uid = fake.addUser("ismael@exemplo.com", "senha-forte-1");
  const h = harness(fake, { xp: 10 });
  h.engine.init();
  await h.engine.signIn("ismael@exemplo.com", "senha-forte-1");

  fake.offline = true;
  h.state = { xp: 90, completed: { m1l1: true } };
  h.engine.notifyLocalChange(h.state);
  assert.equal(h.engine.status().syncState, "offline");
  assert.equal(h.engine.status().pending, true);
  const offlineResult = await h.engine.syncNow("manual");
  assert.equal(offlineResult.ok, false);
  assert.equal(fake.docState(uid).state.xp, 10);
  const persisted = JSON.parse(h.store.get(sync.SYNC_META_KEY));
  assert.equal(persisted.pending, true);

  fake.offline = false;
  await h.runTimers(); /* debounce/retry agendado */
  if (h.engine.status().pending) await h.engine.syncNow("online");
  assert.equal(h.engine.status().syncState, "synced");
  assert.equal(fake.docState(uid).state.xp, 90);
});

test("cota/permissão da nuvem não apaga local e deixa pendência visível", async () => {
  const fake = new FakeFirebase();
  fake.addUser("ismael@exemplo.com", "senha-forte-1");
  const h = harness(fake, { xp: 10 });
  h.engine.init();
  await h.engine.signIn("ismael@exemplo.com", "senha-forte-1");
  h.state = { xp: 80, completed: { m1l1: true } };
  h.engine.notifyLocalChange(h.state);
  fake.firestoreFailure = { status: 429, code: "RESOURCE_EXHAUSTED" };
  const result = await h.engine.syncNow("manual");
  assert.equal(result.ok, false);
  assert.equal(h.state.xp, 80);
  assert.equal(h.engine.status().pending, true);
  assert.match(h.engine.status().message, /cota gratuita/);
});

test("sessão expirada pede login de novo e preserva progresso e pendência", async () => {
  const fake = new FakeFirebase();
  fake.addUser("ismael@exemplo.com", "senha-forte-1");
  const h = harness(fake, { xp: 10 });
  h.engine.init();
  await h.engine.signIn("ismael@exemplo.com", "senha-forte-1");
  const meta = JSON.parse(h.store.get(sync.SYNC_META_KEY));
  meta.refreshToken = "refresh:invalido";
  meta.idToken = "";
  meta.expiresAt = 0;
  h.store.set(sync.SYNC_META_KEY, JSON.stringify(meta));
  h.engine.handleStorageEvent(sync.SYNC_META_KEY);
  h.state = { xp: 60, completed: { m1l1: true } };
  h.engine.notifyLocalChange(h.state);
  const result = await h.engine.syncNow("manual");
  assert.equal(result.ok, false);
  assert.equal(h.engine.status().mode, "session-expired");
  assert.equal(h.state.xp, 60);
  assert.equal(h.engine.status().pending, true);
});

/* ---------- Troca de conta, logout e exclusão ---------- */
test("troca de conta não mistura sem decisão; cancelar restaura a anterior", async () => {
  const fake = new FakeFirebase();
  const uidA = fake.addUser("a@exemplo.com", "senha-forte-1");
  const uidB = fake.addUser("b@exemplo.com", "senha-forte-1");
  fake.seedDoc(uidB, { xp: 900, completed: { m1l1: true, m1l2: true } }, 2);
  const h = harness(fake, { xp: 100, completed: { m1l1: true } });
  h.engine.init();
  await h.engine.signIn("a@exemplo.com", "senha-forte-1");
  assert.equal(fake.docState(uidA).state.xp, 100);

  const attempt = await h.engine.signIn("b@exemplo.com", "senha-forte-1");
  assert.equal(attempt.needsAccountSwitchDecision, true);
  assert.equal(h.state.xp, 100); /* nada misturado ainda */
  assert.equal(fake.docState(uidB).state.xp, 900);

  const cancelled = await h.engine.resolveAccountSwitch("cancel");
  assert.equal(cancelled.cancelled, true);
  assert.equal(h.engine.status().email, "a@exemplo.com");
  assert.equal(h.state.xp, 100);
});

test("troca de conta juntando progressos sobe o merge para a nova conta", async () => {
  const fake = new FakeFirebase();
  fake.addUser("a@exemplo.com", "senha-forte-1");
  const uidB = fake.addUser("b@exemplo.com", "senha-forte-1");
  fake.seedDoc(uidB, { xp: 900, completed: { m1l2: true } }, 2);
  const h = harness(fake, { xp: 100, completed: { m1l1: true } });
  h.engine.init();
  await h.engine.signIn("a@exemplo.com", "senha-forte-1");
  await h.engine.signIn("b@exemplo.com", "senha-forte-1");
  const resolved = await h.engine.resolveAccountSwitch("merge");
  assert.equal(resolved.ok, true);
  assert.equal(h.engine.status().email, "b@exemplo.com");
  assert.equal(h.state.xp, 900);
  assert.deepEqual(Object.keys(h.state.completed).sort(), ["m1l1", "m1l2"]);
  assert.equal(fake.docState(uidB).state.xp, 900);
});

test("troca de conta usando só a nuvem faz backup local antes", async () => {
  const fake = new FakeFirebase();
  fake.addUser("a@exemplo.com", "senha-forte-1");
  const uidB = fake.addUser("b@exemplo.com", "senha-forte-1");
  fake.seedDoc(uidB, { xp: 900, completed: { m1l2: true } }, 2);
  const h = harness(fake, { xp: 100, completed: { m1l1: true } });
  h.engine.init();
  await h.engine.signIn("a@exemplo.com", "senha-forte-1");
  await h.engine.signIn("b@exemplo.com", "senha-forte-1");
  const resolved = await h.engine.resolveAccountSwitch("replace");
  assert.equal(resolved.ok, true);
  assert.equal(h.events.backups.length, 1);
  assert.equal(h.events.backups[0].xp, 100);
  assert.equal(h.state.xp, 900);
  assert.deepEqual(Object.keys(h.state.completed), ["m1l2"]);
});

test("logout preserva progresso local e dono, sem apagar nada", async () => {
  const fake = new FakeFirebase();
  fake.addUser("ismael@exemplo.com", "senha-forte-1");
  const h = harness(fake, { xp: 100, completed: { m1l1: true } });
  h.engine.init();
  await h.engine.signIn("ismael@exemplo.com", "senha-forte-1");
  h.engine.logout();
  assert.equal(h.engine.status().mode, "guest");
  assert.equal(h.state.xp, 100);
  const meta = JSON.parse(h.store.get(sync.SYNC_META_KEY));
  assert.equal(meta.refreshToken, "");
  assert.ok(meta.ownerUid);
});

test("excluir conta exige senha, apaga documento e usuário, preserva local por padrão", async () => {
  const fake = new FakeFirebase();
  const uid = fake.addUser("ismael@exemplo.com", "senha-forte-1");
  const h = harness(fake, { xp: 100, completed: { m1l1: true } });
  h.engine.init();
  await h.engine.signIn("ismael@exemplo.com", "senha-forte-1");
  assert.ok(fake.docs.has(uid));

  await assert.rejects(() => h.engine.deleteAccount("errada-123", {}),
    /não conferem/);
  assert.ok(fake.users.has("ismael@exemplo.com"));
  assert.ok(fake.docs.has(uid));

  const result = await h.engine.deleteAccount("senha-forte-1", { eraseLocal: false });
  assert.equal(result.ok, true);
  assert.equal(fake.users.has("ismael@exemplo.com"), false);
  assert.equal(fake.docs.has(uid), false);
  assert.equal(h.state.xp, 100); /* convidado neste aparelho */
  assert.equal(h.engine.status().mode, "guest");
});

test("excluir conta também pode apagar o progresso deste aparelho", async () => {
  const fake = new FakeFirebase();
  fake.addUser("ismael@exemplo.com", "senha-forte-1");
  const h = harness(fake, { xp: 100, completed: { m1l1: true } });
  h.engine.init();
  await h.engine.signIn("ismael@exemplo.com", "senha-forte-1");
  await h.engine.deleteAccount("senha-forte-1", { eraseLocal: true });
  assert.equal(h.events.resets, 1);
  assert.equal(h.state.xp, 0);
});

/* ---------- Arquivos, regras e PWA ---------- */
test("firestore.rules: só o dono, sem listagem, campos e revisão validados", () => {
  const rules = fs.readFileSync(path.join(root, "firestore.rules"), "utf8");
  assert.match(rules, /request\.auth\.uid == userId/);
  assert.match(rules, /allow list: if false/);
  assert.match(rules, /keys\(\)\.hasOnly/);
  assert.match(rules, /state_json\.size\(\) <= 262144/);
  assert.match(rules, /revision == resource\.data\.revision \+ 1/);
  assert.match(rules, /updated_at == request\.time/);
  assert.match(rules, /match \/\{document=\*\*\} \{\s*allow read, write: if false;/);
  assert.doesNotMatch(rules, /allow (read|write|get|create|update|delete)[^;]*if true/);
});

test("PWA carrega sync.js local, cache v13 e não cacheia Firebase", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.match(html, /<script src="\.\/sync\.js\?v=13" defer><\/script>\s*<script src="\.\/app\.js\?v=13" defer><\/script>/);
  assert.doesNotMatch(html, /(src|href)="https?:\/\//);
  const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  assert.match(sw, /redes-com-paco-v13/);
  assert.match(sw, /"\.\/sync\.js\?v=13"/);
  assert.match(sw, /url\.origin !== self\.location\.origin/);
});

test("sync.js só fala com hosts Firebase esperados e não traz segredo", () => {
  const text = fs.readFileSync(path.join(root, "sync.js"), "utf8");
  const hosts = [...text.matchAll(/https:\/\/([a-z0-9.-]+)/gi)].map((m) => m[1]);
  assert.deepEqual([...new Set(hosts)].sort(), [
    "firestore.googleapis.com",
    "identitytoolkit.googleapis.com",
    "maelzituo.github.io",
    "securetoken.googleapis.com"
  ]);
  assert.doesNotMatch(text, /BEGIN [A-Z ]*PRIVATE KEY|service_account|private_key|ghp_[a-z0-9]{10,}/i);
  // Configuração pública do projeto real já colada (identifica o projeto;
  // quem protege os dados são login + firestore.rules).
  assert.match(text, /projectId: "redes-com-paco-e7d82"/);
  assert.doesNotMatch(text, /apiKey: "COLE_AQUI/);
  assert.equal(sync.isFirebaseConfigured(), true);
});

test("merge: calibração de confiança fica com o maior contador, sem somar", () => {
  const merged = sync.mergeStates(
    app.sanitizeState({ calibration: { total: 10, sure: 6, sureCorrect: 5, unsure: 4, unsureCorrect: 2 } }),
    app.sanitizeState({ calibration: { total: 8, sure: 7, sureCorrect: 4, unsure: 1, unsureCorrect: 1 } }),
    app.sanitizeState);
  assert.deepEqual(merged.calibration,
    { total: 11, sure: 7, sureCorrect: 5, unsure: 4, unsureCorrect: 2 } /* total sobe para sure+unsure na sanitização */);
  const projected = sync.syncableState(merged);
  assert.deepEqual(projected.calibration, merged.calibration);
  /* Estado antigo, sem o campo, não quebra a projeção nem o merge. */
  const old = app.sanitizeState({ xp: 5 });
  assert.deepEqual(old.calibration, { total: 0, sure: 0, sureCorrect: 0, unsure: 0, unsureCorrect: 0 });
});
