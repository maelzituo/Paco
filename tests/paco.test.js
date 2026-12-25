"use strict";
/* Testes do Redes com Paco — rode com: node --test tests/
   Sem dependências: usa apenas o test runner nativo do Node. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const app = require("../app.js");
const root = path.join(__dirname, "..");

/* ---------- Conteúdo ---------- */
test("conteúdo: 10 módulos, 41 aulas, 164 questões, IDs únicos", () => {
  assert.equal(app.MODULES.length, 10);
  assert.equal(app.ALL_LESSONS.length, 41);
  assert.equal(Object.keys(app.questionIndex).length, 164);
  const ids = app.ALL_LESSONS.map((l) => l.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const lesson of app.ALL_LESSONS) {
    assert.equal(lesson.quiz.length, 4, lesson.id);
    assert.equal(lesson.deep.length, 4, lesson.id);
    assert.ok(lesson.mistake && lesson.practice, lesson.id);
    for (const q of lesson.quiz) {
      assert.ok(q.q && q.explain, lesson.id);
      assert.ok(q.answer >= 0 && q.answer < q.options.length, lesson.id);
      assert.equal(new Set(q.options).size, q.options.length, lesson.id);
    }
  }
});

test("desbloqueio sequencial", () => {
  const [first, second] = app.ALL_LESSONS;
  assert.equal(app.isUnlocked(first, {}), true);
  assert.equal(app.isUnlocked(second, {}), false);
  assert.equal(app.isUnlocked(second, { [first.id]: true }), true);
  assert.equal(app.isUnlocked(second, { [first.id]: false }), false);
});

/* ---------- Datas locais ---------- */
test("todayKey usa data local, não UTC", () => {
  const d = new Date(2026, 11, 14, 22, 30); // 14/12 22h30 local
  assert.equal(app.todayKey(d), "2026-12-14");
  assert.equal(app.addDays(1, "2026-12-14"), "2026-12-15");
  assert.equal(app.addDays(-1, "2026-01-01"), "2025-12-31");
  assert.equal(app.parseDayKey("2026-02-30"), null);
  assert.equal(app.parseDayKey("lixo"), null);
});

/* ---------- Persistência / sanitização / migração ---------- */
test("sanitizeState não trava com tipos errados e preserva o válido", () => {
  const s = app.sanitizeState({
    xp: "abc", streak: -5, completed: null, missions: null,
    certificates: {}, customLessons: "x", review: { "m1l1:0": null }
  });
  assert.equal(s.xp, 0);
  assert.equal(s.streak, 0);
  assert.deepEqual(s.completed, {});
  assert.deepEqual(s.certificates, []);
  assert.deepEqual(s.customLessons, []);
  assert.deepEqual(s.review, {});
  assert.equal(s.version, 2);
});

test("sanitizeState filtra IDs falsos e limita números", () => {
  const s = app.sanitizeState({
    xp: 999999999, name: "<script>alert(1)</script>",
    completed: { m1l1: true, falso: true, m1l2: false },
    quizBest: { m1l1: 99 },
    review: { "m1l1:0": { ease: 99, interval: 99999, reps: 1, lapses: 0, due: "2026-12-14", seen: 2, correct: 5 } }
  });
  assert.equal(s.xp, 1000000);
  assert.deepEqual(Object.keys(s.completed), ["m1l1"]);
  assert.equal(s.quizBest.m1l1, 4);
  assert.equal(s.review["m1l1:0"].ease, 2.8);
  assert.equal(s.review["m1l1:0"].interval, 365);
  assert.equal(s.review["m1l1:0"].correct, 2);
});

test("export/import: round-trip e rejeição de arquivo estranho", () => {
  app.setState({ xp: 120, completed: { m1l1: true }, name: "Ismael" });
  const text = app.serializeProgress();
  const back = app.parseProgressImport(text);
  assert.equal(back.xp, 120);
  assert.equal(back.completed.m1l1, true);
  assert.equal(back.name, "Ismael");
  assert.throws(() => app.parseProgressImport('{"app":"outro","state":{}}'));
  assert.throws(() => app.parseProgressImport("não é json"));
});

/* ---------- Gamificação idempotente ---------- */
test("awardXP respeita teto diário por fonte", () => {
  app.setState({ xp: 0, dailyCaps: { date: app.todayKey(), lab: 0, subnet: 0, review: 0 } });
  assert.equal(app.awardXP("lab", 10), 10);
  assert.equal(app.awardXP("lab", 10), 0);
  assert.equal(app.awardXP("subnet", 5), 5);
  assert.equal(app.awardXP("subnet", 100), 20);
  assert.equal(app.getState().xp, 35);
});

test("addXP ignora valores inválidos/negativos", () => {
  app.setState({ xp: 50 });
  assert.equal(app.addXP(-30), 0);
  assert.equal(app.addXP("abc"), 0);
  assert.equal(app.getState().xp, 50);
});

test("streak efetivo decai após um dia sem estudar", () => {
  app.setState({ streak: 30, lastStudy: "2020-01-01" });
  assert.equal(app.effectiveStreak(), 0);
  app.setState({ streak: 3, lastStudy: app.todayKey() });
  assert.equal(app.effectiveStreak(), 3);
  app.setState({ streak: 3, lastStudy: app.addDays(-1) });
  assert.equal(app.effectiveStreak(), 3);
});

/* ---------- Revisão SM-2 ---------- */
test("SM-2: intervalos crescem, erro volta hoje, teto de 365 dias", () => {
  let item = app.nextReviewItem(null, true, false, "2026-12-14");
  assert.equal(item.interval, 1);
  assert.equal(item.due, "2026-12-15");
  item = app.nextReviewItem(item, true, false, "2026-12-15");
  assert.equal(item.interval, 3);
  item = app.nextReviewItem(item, false, false, "2026-12-18");
  assert.equal(item.interval, 0);
  assert.equal(item.due, "2026-12-18");
  assert.equal(item.reps, 0);
  let big = { ease: 2.8, interval: 300, reps: 9, lapses: 0, due: "2026-12-14", seen: 9, correct: 9 };
  big = app.nextReviewItem(big, true, false, "2026-12-14");
  assert.equal(big.interval, 365);
});

/* ---------- Subnetting ---------- */
test("parseIPv4 estrito", () => {
  assert.equal(app.isValidIPv4("192.168.1.10"), true);
  for (const bad of ["999.1.1.1", "256.0.0.1", "abc", "", "1.2.3", "1.2.3.4.5", "0xC0.168.1.10", "01.2.3.4", "1.2.3.-1"]) {
    assert.equal(app.isValidIPv4(bad), false, bad);
  }
});

test("subnetInfo: rede, broadcast, hosts e limites", () => {
  const a = app.subnetInfo("192.168.1.10", 24);
  assert.deepEqual(
    { mask: a.mask, network: a.network, broadcast: a.broadcast, hosts: a.hosts, first: a.first, last: a.last },
    { mask: "255.255.255.0", network: "192.168.1.0", broadcast: "192.168.1.255", hosts: 254, first: "192.168.1.1", last: "192.168.1.254" }
  );
  assert.equal(app.subnetInfo("192.168.1.200", 25).network, "192.168.1.128");
  assert.equal(app.subnetInfo("10.0.0.1", 8).hosts, 16777214);
  assert.equal(app.subnetInfo("0.0.0.0", 0).broadcast, "255.255.255.255");
  assert.equal(app.subnetInfo("192.168.1.10", 30).hosts, 2);
  assert.equal(app.subnetInfo("192.168.1.10", 31).hosts, 0);
  assert.equal(app.subnetInfo("192.168.1.10", 31).first, null);
  assert.equal(app.subnetInfo("192.168.1.10", 32).first, null);
  assert.equal(app.subnetInfo("999.1.1.1", 24), null);
  assert.equal(app.subnetInfo("192.168.1.10", 33), null);
  assert.equal(app.subnetInfo("192.168.1.10", -1), null);
  assert.equal(app.subnetInfo("192.168.1.10", 24.5), null);
});

test("prefixFromMask só aceita máscara contígua válida", () => {
  assert.equal(app.prefixFromMask("255.255.255.0"), 24);
  assert.equal(app.prefixFromMask("255.255.255.128"), 25);
  assert.equal(app.prefixFromMask("0.0.0.0"), 0);
  assert.equal(app.prefixFromMask("255.255.255.255"), 32);
  for (const bad of ["255.255.0.255", "255.255.255", "256.0.0.0", "abc", ""]) {
    assert.equal(app.prefixFromMask(bad), null, bad);
  }
});

/* ---------- Laboratório ---------- */
function labBaseline() {
  return [
    { id: 1, type: "PC", icon: "💻", name: "PC-1", ip: "192.168.1.10", mask: "255.255.255.0", gateway: "192.168.1.1", vlan: 10, connect: "Switch-1" },
    { id: 2, type: "Switch", icon: "⭐", name: "Switch-1", ip: "", mask: "", gateway: "", vlan: 10, connect: "Roteador-1" },
    { id: 3, type: "Roteador", icon: "🚦", name: "Roteador-1", ip: "192.168.1.1", mask: "255.255.255.0", gateway: "", vlan: 10, connect: "Switch-1" },
    { id: 4, type: "PC", icon: "💻", name: "PC-2", ip: "192.168.1.20", mask: "255.255.255.0", gateway: "192.168.1.1", vlan: 10, connect: "Switch-1" }
  ];
}
test("lab: ping válido na topologia padrão", () => {
  const devices = labBaseline();
  app.setLabDevices(devices);
  assert.deepEqual(app.labPingProblems(devices[0], devices[3]), []);
  assert.ok(app.labPath(devices[0], devices[3]).length >= 3);
});

test("lab: ping falha sem caminho, com IP inválido, duplicado ou VLAN errada", () => {
  let devices = labBaseline();
  devices[3].connect = "";
  devices[3].name = "PC-2";
  app.setLabDevices(devices);
  assert.ok(app.labPingProblems(devices[0], devices[3]).length > 0, "destino desconectado");

  devices = labBaseline();
  devices[0].ip = "abc";
  app.setLabDevices(devices);
  assert.ok(app.labPingProblems(devices[0], devices[3]).some((p) => p.includes("IP inválido")));

  devices = labBaseline();
  devices[3].ip = devices[0].ip;
  app.setLabDevices(devices);
  assert.ok(app.labPingProblems(devices[0], devices[3]).some((p) => p.includes("duplicado")));

  devices = labBaseline();
  devices[3].vlan = 20;
  app.setLabDevices(devices);
  assert.ok(app.labPingProblems(devices[0], devices[3]).some((p) => p.includes("VLAN")));

  devices = labBaseline();
  devices[0].ip = "192.168.1.255";
  app.setLabDevices(devices);
  assert.ok(app.labPingProblems(devices[0], devices[3]).some((p) => p.includes("broadcast")));
});

test("lab: remoto exige gateway roteador alcançável", () => {
  const devices = labBaseline();
  devices[3] = { id: 4, type: "PC", icon: "💻", name: "PC-2", ip: "10.0.0.20", mask: "255.255.255.0", gateway: "10.0.0.1", vlan: 10, connect: "Switch-1" };
  app.setLabDevices(devices);
  const problems = app.labPingProblems(devices[0], devices[3]);
  assert.ok(problems.length > 0, "sem roteador na rede de destino deve falhar");
});

test("lab: validação ao salvar", () => {
  app.setLabDevices(labBaseline());
  assert.ok(app.validateLabDevice({ name: "PC-1", ip: "", mask: "", gateway: "", vlan: 10, connect: "" }, 99).length > 0);
  assert.ok(app.validateLabDevice({ name: "Novo", ip: "999.1.1.1", mask: "255.255.255.0", gateway: "", vlan: 10, connect: "" }, 99).length > 0);
  assert.ok(app.validateLabDevice({ name: "Novo", ip: "192.168.1.30", mask: "255.255.0.255", gateway: "", vlan: 9999, connect: "Fantasma" }, 99).length >= 3);
  assert.deepEqual(app.validateLabDevice({ name: "Novo", ip: "192.168.1.30", mask: "255.255.255.0", gateway: "192.168.1.1", vlan: 10, connect: "Switch-1" }, 99), []);
});

/* ---------- Tutor ---------- */
test("tutor: acentos, sinônimos e sem falso positivo de substring", () => {
  assert.match(app.tutorAnswer("mascara de rede"), /Subnetting/);
  assert.match(app.tutorAnswer("site nao abre"), /DNS/);
  assert.match(app.tutorAnswer("o que é subrede?"), /Subnetting/);
  assert.match(app.tutorAnswer("o que é arp?"), /ARP/);
  assert.match(app.tutorAnswer("porta 443 https"), /Portas/);
  assert.doesNotMatch(app.tutorAnswer("que tipo de cabo uso?"), /Endereço IP, a casa/);
  assert.doesNotMatch(app.tutorAnswer("minha equipe precisa de ajuda"), /Endereço IP, a casa/);
  assert.match(app.tutorAnswer("pergunta totalmente desconhecida xyz"), /palavras-chave/);
});

test("tutor: escapa HTML da pergunta no fluxo (resposta não injeta)", () => {
  const answer = app.tutorAnswer("<script>alert(1)</script> dns");
  assert.doesNotMatch(answer, /<script>/);
});

/* ---------- Segurança / escape ---------- */
test("esc neutraliza HTML", () => {
  assert.equal(app.esc('<img src=x onerror="a">'), "&lt;img src=x onerror=&quot;a&quot;&gt;");
});

/* ---------- PWA / arquivos ---------- */
test("PWA: manifest válido, assets do SW existem, caminhos relativos", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.webmanifest"), "utf8"));
  assert.equal(manifest.start_url, ".");
  assert.equal(manifest.scope, ".");
  assert.ok(manifest.icons.length >= 1);
  for (const icon of manifest.icons) {
    assert.ok(fs.existsSync(path.join(root, icon.src)), icon.src);
  }
  const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  for (const asset of ["index.html", "styles.css", "app.js", "manifest.webmanifest", "icon.svg"]) {
    assert.ok(sw.includes(asset), asset);
    assert.ok(fs.existsSync(path.join(root, asset)), asset);
  }
  assert.match(sw, /SKIP_WAITING/);
  const installBlock = sw.slice(sw.indexOf('"install"'), sw.indexOf('"message"'));
  assert.doesNotMatch(installBlock, /self\.skipWaiting\(\)/);
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.doesNotMatch(html, /(src|href)="https?:\/\//);
  assert.doesNotMatch(html, /(src|href)="\/(?!\/)/);
});

test("sem segredos nem dependências externas no código", () => {
  for (const file of ["app.js", "index.html", "sw.js", "styles.css"]) {
    const text = fs.readFileSync(path.join(root, file), "utf8");
    assert.doesNotMatch(text, /(api[_-]?key\s*[:=]|sk-[a-z0-9]{10,}|ghp_[a-z0-9]{10,}|BEGIN [A-Z ]*PRIVATE KEY)/i, file);
    assert.doesNotMatch(text, /https?:\/\/(?!maelzituo\.github\.io|www\.gravatar\.com\/avatar\/)/, file);
  }
});

test("avatar: iniciais, cor estável e MD5 do Gravatar", () => {
  assert.equal(app.avatarInitials("Ismael Duarte", ""), "ID");
  assert.equal(app.avatarInitials("", "ismael.duarte@gmail.com"), "ID");
  assert.equal(app.avatarInitials("Paco", ""), "P");
  assert.equal(app.avatarInitials("", ""), "");
  assert.equal(app.normalizeEmail("  Ismael@Exemplo.COM "), "ismael@exemplo.com");
  assert.equal(app.md5Hex("test@example.com"), "55502f40dc8b7c769880b10874abc9d0");
  assert.equal(app.avatarColor("ismael@exemplo.com"), app.avatarColor("ismael@exemplo.com"));
});

/* ---------- Didática ---------- */
test("didática: checkpoint de recuperação em todas as 41 aulas", () => {
  for (const lesson of app.ALL_LESSONS) {
    const cp = app.CHECKPOINTS[lesson.id];
    assert.ok(cp, lesson.id);
    assert.ok(cp.q && cp.explain, lesson.id);
    assert.ok(cp.answer >= 0 && cp.answer < cp.options.length, lesson.id);
    assert.equal(new Set(cp.options).size, cp.options.length, lesson.id);
  }
  assert.equal(Object.keys(app.CHECKPOINTS).length, 41);
});

test("didática: revisão intercalada mistura aulas sem perder questões", () => {
  const qids = ["m1l1:0", "m1l1:1", "m1l1:2", "m1l2:0", "m1l2:1", "m2l1:0"];
  const out = app.interleaveReviewQueue(qids);
  assert.deepEqual([...out].sort(), [...qids].sort());
  const lessons = out.map((q) => q.split(":")[0]);
  for (let i = 1; i < lessons.length; i++) {
    assert.notEqual(lessons[i], lessons[i - 1], `repetiu aula em ${i}: ${lessons.join(",")}`);
  }
  assert.deepEqual(app.interleaveReviewQueue([]), []);
  assert.deepEqual(app.interleaveReviewQueue(["m1l1:0"]), ["m1l1:0"]);
  /* Só uma aula na fila: mantém todas, sem travar. */
  assert.equal(app.interleaveReviewQueue(["m1l1:0", "m1l1:1"]).length, 2);
});

test("didática: calibração de confiança registra e resume", () => {
  app.setState({});
  app.recordCalibration("sure", true);
  app.recordCalibration("sure", false);
  app.recordCalibration("unsure", true);
  app.recordCalibration("lixo", true);
  const c = app.getState().calibration;
  assert.deepEqual(c, { total: 3, sure: 2, sureCorrect: 1, unsure: 1, unsureCorrect: 1 });
  const s = app.calibrationSummary();
  assert.equal(s.surePct, 50);
  assert.equal(s.unsurePct, 100);
  /* Sanitização limita contadores incoerentes. */
  const dirty = app.sanitizeState({ calibration: { total: 1, sure: 2, sureCorrect: 9, unsure: -3, unsureCorrect: 5 } });
  assert.equal(dirty.calibration.sureCorrect, 2);
  assert.equal(dirty.calibration.unsure, 0);
  assert.equal(dirty.calibration.unsureCorrect, 0);
  assert.ok(dirty.calibration.total >= dirty.calibration.sure);
});

test("didática: domínio do módulo combina aulas e consolidação", () => {
  const mod = app.MODULES[0];
  const none = app.moduleMastery(mod, {}, {});
  assert.equal(none.pct, 0);
  assert.equal(none.label, "Não iniciado");
  const completed = Object.fromEntries(mod.lessons.map((l) => [l.id, true]));
  const review = {};
  for (const l of mod.lessons) l.quiz.forEach((_, i) => { review[`${l.id}:${i}`] = { interval: 21 }; });
  const full = app.moduleMastery(mod, completed, review);
  assert.equal(full.pct, 100);
  assert.equal(full.label, "Dominado");
  const half = app.moduleMastery(mod, completed, {});
  assert.equal(half.pct, 50);
});

test("cenas animadas: integridade de aulas, nós, passos e duração", () => {
  const lessonIds = new Set(app.ALL_LESSONS.map((l) => l.id));
  const entries = Object.entries(app.PACO_SCENES);
  assert.ok(entries.length >= 4, "pelo menos 4 aulas com cena");
  let sceneCount = 0;
  for (const [lessonId, value] of entries) {
    assert.ok(lessonIds.has(lessonId), `aula inexistente: ${lessonId}`);
    const scenes = Array.isArray(value) ? value : [value];
    for (const scene of scenes) {
      sceneCount++;
      assert.ok(scene.title, lessonId);
      assert.ok(scene.nodes.length >= 2, lessonId);
      const nodeIds = new Set(scene.nodes.map((n) => n.id));
      assert.equal(nodeIds.size, scene.nodes.length, lessonId);
      for (const n of scene.nodes) {
        assert.ok(n.label && n.emoji, lessonId);
        assert.ok(n.x >= 40 && n.x <= 630 && n.y >= 40 && n.y <= 190, `${lessonId}/${n.id} fora da área`);
      }
      assert.ok(scene.steps.length >= 5 && scene.steps.length <= 9, lessonId);
      let total = 0;
      for (const step of scene.steps) {
        assert.ok(step.text && step.text.length >= 30, lessonId);
        assert.ok(step.dur >= 3000 && step.dur <= 6000, lessonId);
        total += step.dur;
        if (step.at) assert.ok(nodeIds.has(step.at), `${lessonId}: nó ${step.at}`);
        else {
          assert.ok(nodeIds.has(step.from), `${lessonId}: nó ${step.from}`);
          assert.ok(nodeIds.has(step.to), `${lessonId}: nó ${step.to}`);
          assert.notEqual(step.from, step.to, lessonId);
        }
      }
      assert.ok(total >= 20000 && total <= 45000, `${lessonId}: duração total ${total}`);
    }
  }
  assert.ok(sceneCount >= 5, "m1l1 + TCP + DNS + DHCP + roteamento");
});

test("CCNA v2.0: mapa cobre 5 domínios, 29 tópicos e 10 módulos", () => {
  const { domains, overall } = app.ccnaCoverage();
  assert.equal(domains.length, 5);
  assert.equal(domains.reduce((a, d) => a + d.weight, 0), 100);
  assert.equal(domains.reduce((a, d) => a + d.topics.length, 0), 29);
  assert.ok(overall > 0 && overall < 100);
  const moduleIds = new Set();
  for (const d of domains) {
    assert.ok(d.pct >= 0 && d.pct <= 100, d.code);
    for (const t of d.topics) {
      assert.ok(["covered", "partial", "gap"].includes(t.status), t.code);
      assert.ok(t.title && t.note, t.code);
      for (const id of t.lessons) {
        assert.ok(app.lessonById[id], `${t.code} -> ${id}`);
        moduleIds.add(app.lessonById[id].moduleId);
      }
      if (t.status === "gap") assert.equal(t.lessons.length, 0, t.code);
    }
  }
  for (const d of domains) for (const id of d.modules) moduleIds.add(id);
  assert.equal(moduleIds.size, 10);
});

test("CCNA v2.0: aulas das lacunas nomeadas existem e estão íntegras", () => {
  for (const id of ["m4l4", "m6l4", "m8l3", "m10l3"]) {
    const lesson = app.lessonById[id];
    assert.ok(lesson, id);
    assert.equal(lesson.quiz.length, 4, id);
    assert.equal(lesson.deep.length, 4, id);
    assert.ok(lesson.analogy && lesson.theory.length > 600 && lesson.example && lesson.summary, id);
    assert.ok(app.CHECKPOINTS[id], id);
  }
  assert.match(app.lessonById.m4l4.theory, /AAAA/);
  assert.match(app.lessonById.m4l4.theory, /CNAME/);
  assert.match(app.lessonById.m6l4.theory, /OSPFv3/);
  assert.match(app.lessonById.m8l3.theory, /TACACS\+/);
  assert.match(app.lessonById.m8l3.theory, /RADIUS/);
  assert.match(app.lessonById.m10l3.theory, /agentes de IA|IA generativa/);
});

/* ---------- Conteúdo novo 2026-12-20: lacunas, IOS, cenários, diagramas ---------- */
test("lacunas CCNA fechadas: 6 aulas novas íntegras e mapa sem lacuna", () => {
  for (const id of ["m5l3","m9l3","m6l5","m6l6","m9l4","m10l4"]) {
    const lesson = app.lessonById[id];
    assert.ok(lesson, id);
    assert.equal(lesson.quiz.length, 4, id);
    assert.equal(lesson.deep.length, 4, id);
    assert.ok(lesson.analogy && lesson.theory.length > 600 && lesson.example && lesson.summary, id);
    assert.ok(app.CHECKPOINTS[id], id);
    assert.ok(app.LESSON_DIAGRAMS[id], `diagrama ${id}`);
  }
  const { domains, overall } = app.ccnaCoverage();
  assert.equal(domains.reduce((a,d)=>a+d.gaps,0), 0, "nenhuma lacuna");
  assert.equal(overall, 72);
  assert.match(app.lessonById.m5l3.theory, /hipervisor/i);
  assert.match(app.lessonById.m9l3.theory, /LLDP/);
  assert.match(app.lessonById.m6l5.theory, /root bridge|raiz/i);
  assert.match(app.lessonById.m6l6.theory, /HSRP/);
  assert.match(app.lessonById.m9l4.theory, /SNMPv3|MIB/);
  assert.match(app.lessonById.m10l4.theory, /playbook/i);
});

test("diagramas: SVG inline acessível, sem recurso externo", () => {
  const entries = Object.entries(app.LESSON_DIAGRAMS);
  assert.equal(entries.length, 41);
  for (const lesson of app.ALL_LESSONS) assert.ok(app.LESSON_DIAGRAMS[lesson.id], `toda aula tem diagrama: ${lesson.id}`);
  for (const [id, dg] of entries) {
    assert.ok(app.lessonById[id], id);
    assert.ok(dg.title && dg.caption && dg.alt, id);
    assert.match(dg.svg, /<svg[^>]*viewBox="0 0 640 360"/, id);
    assert.match(dg.svg, /role="img"/, id);
    assert.doesNotMatch(dg.svg, /https?:\/\/|<image|href=/, id);
  }
});

test("terminal IOS: missões fecham pelo caminho feliz e erro ensina", () => {
  assert.equal(app.IOS_MISSIONS.length, 9);
  const scripts = {
    ios1:["enable","show ip interface brief","show ip route","show version"],
    ios2:["enable","configure terminal","hostname PACO-R1","end","write memory"],
    ios3:["enable","configure terminal","interface gi0/0","ip address 192.168.1.1 255.255.255.0","no shutdown","end","show ip interface brief"],
    ios4:["enable","configure terminal","vlan 10","name ALUNOS","exit","interface gi0/1","switchport mode access","switchport access vlan 10","end","show vlan brief"],
    ios5:["enable","configure terminal","ip route 10.0.2.0 255.255.255.0 192.168.1.2","end","show ip route"],
    ios6:["enable","ping 192.168.1.2","traceroute 8.8.8.8","show cdp neighbors"],
    ios7:["enable","configure terminal","access-list 10 permit 192.168.10.0 0.0.0.255","interface gi0/0","ip access-group 10 in","end","show access-lists"],
    ios8:["enable","configure terminal","interface gi0/0","ip nat inside","interface gi0/1","ip nat outside","exit","access-list 1 permit 192.168.10.0 0.0.0.255","ip nat inside source list 1 interface gigabitethernet0/1 overload","end","show ip nat translations"],
    ios9:["enable","configure terminal","interface gi0/1","switchport mode access","switchport port-security","switchport port-security maximum 2","switchport port-security violation restrict","end","show port-security"]
  };
  for (const m of app.IOS_MISSIONS) {
    assert.ok(app.lessonById[m.lesson], `${m.id} -> ${m.lesson}`);
    const dev = app.createIosDevice(m.device);
    app.applyIosMissionSetup(dev, m);
    for (const cmd of scripts[m.id]) app.iosExec(dev, cmd);
    for (const step of m.steps) {
      assert.ok(app.IOS_CHECKS[step.check](dev), `${m.id}/${step.check}`);
    }
  }
  const dev = app.createIosDevice("router");
  const bad = app.iosExec(dev, "comando-inventado");
  assert.equal(bad.ok, false);
  assert.match(bad.output + (bad.hint||""), /[Dd]ica|não reconhecido|nao reconhecido/);
  const wrongMode = app.iosExec(dev, "hostname X");
  assert.equal(wrongMode.ok, false);
  assert.equal(app.iosPrompt(dev), "Roteador>");
});

test("cenários de troubleshooting: estrutura e caminho bom existe", () => {
  assert.equal(app.TROUBLE_SCENARIOS.length, 7);
  for (const sc of app.TROUBLE_SCENARIOS) {
    assert.ok(sc.id && sc.title && sc.intro, sc.id);
    assert.ok(app.lessonById[sc.lesson], `${sc.id} -> ${sc.lesson}`);
    assert.ok(sc.steps.length >= 3, sc.id);
    for (const step of sc.steps) {
      assert.ok(step.prompt, sc.id);
      assert.equal(step.options.length, 3, sc.id);
      assert.equal(step.options.filter(o=>o.good).length, 1, `${sc.id}: exatamente uma opção boa`);
      for (const o of step.options) assert.ok(o.text && o.feedback, sc.id);
    }
  }
});

test("estado: iosDone e scenarioDone sanitizados", () => {
  const s = app.sanitizeState({ iosDone:{ios1:true,"<script>":true,ios2:"sim"}, scenarioDone:{ts1:true} });
  assert.deepEqual(s.iosDone, {ios1:true});
  assert.deepEqual(s.scenarioDone, {ts1:true});
});

/* ---------- Enriquecimento F2 2026-12-25: imagens e conteúdo bom ---------- */
test("F2: 5 aulas novas íntegras (ACL, NAT, L2, ping/SIP, syslog)", () => {
  for (const id of ["m8l4","m6l7","m8l5","m9l5","m10l5"]) {
    const lesson = app.lessonById[id];
    assert.ok(lesson, id);
    assert.equal(lesson.quiz.length, 4, id);
    assert.equal(lesson.deep.length, 4, id);
    assert.ok(lesson.analogy && lesson.theory.length > 600 && lesson.example && lesson.summary, id);
    assert.ok(app.CHECKPOINTS[id], id);
    assert.ok(app.LESSON_DIAGRAMS[id], `diagrama ${id}`);
  }
  assert.match(app.lessonById.m8l4.theory, /deny implícito/i);
  assert.match(app.lessonById.m6l7.theory, /overload/i);
  assert.match(app.lessonById.m8l5.theory, /snooping/i);
  assert.match(app.lessonById.m9l5.theory, /host de destino inacessível/i);
  assert.match(app.lessonById.m10l5.theory, /severidade/i);
});

test("F2: caso SIP anonimizado, sem identificadores reais no app", () => {
  const src = fs.readFileSync(path.join(root, "app.js"), "utf8");
  for (const forbidden of ["192.168.60.", "45.167.", "10.254."]) {
    assert.ok(!src.includes(forbidden), `identificador real vazou: ${forbidden}`);
  }
  const ts5 = app.TROUBLE_SCENARIOS.find((sc) => sc.id === "ts5");
  assert.ok(ts5 && ts5.lesson === "m9l5");
});

test("F2: cenas novas, flashcards, glossário e cheat sheet íntegros", () => {
  const sceneCount = Object.values(app.PACO_SCENES).reduce((n, v) => n + (Array.isArray(v) ? v.length : 1), 0);
  assert.equal(sceneCount, 8);
  for (const id of ["m8l4", "m6l7", "m6l1"]) assert.ok(app.PACO_SCENES[id], `cena ${id}`);
  assert.equal(app.FLASHCARDS.length, 24);
  for (const card of app.FLASHCARDS) {
    assert.ok(card.front && card.back, card.front);
    assert.ok(app.lessonById[card.lesson], `flashcard -> ${card.lesson}`);
  }
  assert.equal(app.GLOSSARY.length, 24);
  for (const g of app.GLOSSARY) assert.ok(g.term && g.def, g.term);
  assert.equal(app.CHEAT_SHEET.length, 4);
  for (const group of app.CHEAT_SHEET) {
    assert.ok(group.items.length >= 6, group.group);
    for (const item of group.items) assert.ok(item.cmd && item.what, item.cmd);
  }
});

test("F2: tutor conhece ACL, NAT, syslog e ramal SIP", () => {
  assert.match(app.tutorAnswer("o que é ACL e deny implícito?"), /porteiro/);
  assert.match(app.tutorAnswer("como configuro NAT overload?"), /inside/);
  assert.match(app.tutorAnswer("severidade do syslog"), /emergência|incêndio/);
  assert.match(app.tutorAnswer("meu ramal sip não registra"), /whitelist|IP autorizado/);
});

test("F2: progresso antigo preservado com aulas novas no meio da trilha", () => {
  const s = app.sanitizeState({ completed: { m8l3: true, m9l1: true }, quizBest: { m8l3: 3 }, review: { "m8l3:0": { ease: 2.5, interval: 1, reps: 1, lapses: 0, due: "2026-12-26", seen: 1, correct: 1 } } });
  assert.equal(s.completed.m8l3, true);
  assert.equal(s.completed.m9l1, true);
  assert.equal(app.isUnlocked(app.lessonById.m9l1, s.completed), true, "aula já concluída continua desbloqueada");
  assert.ok(s.review["m8l3:0"], "revisão antiga intacta");
});
