/* Lógica PURA do easter egg: sequência, código, configuração, estado e eventos. */
import { suite, test, assert } from "./harness.js";
import { createSequenceMatcher } from "../assets/js/easter-egg/sequence.js";
import { sanitizeInput, normalizeCode, isSecretCode } from "../assets/js/easter-egg/code.js";
import {
  SECRET_SEQUENCE, SECRET_CODE, DIRECTIONS, STATES, TRANSITIONS, NUDGE, SECRET_TRANSITION,
} from "../assets/js/easter-egg/config.js";
import { createGameState, PHASES } from "../assets/js/game/state.js";
import { createEmitter } from "../assets/js/game/events.js";

suite("sequência");

test("a sequência correta completa", () => {
  const m = createSequenceMatcher(SECRET_SEQUENCE);
  const results = SECRET_SEQUENCE.map((d) => m.push(d));
  assert.equal(results.at(-1).status, "complete");
  assert.ok(results.slice(0, -1).every((r) => r.status === "progress"));
});

test("entrada errada descarta o progresso", () => {
  const m = createSequenceMatcher(SECRET_SEQUENCE);
  m.push("up");
  m.push("up");
  assert.equal(m.push("left").status, "reset");
  assert.equal(m.progress, 0);
});

test("entrada errada que é o início conta como 1º passo da nova tentativa", () => {
  const m = createSequenceMatcher(SECRET_SEQUENCE);
  m.push("up");
  m.push("up");
  const r = m.push("up"); // esperava "down", mas "up" já é o começo de uma nova tentativa
  assert.equal(r.status, "reset");
  assert.equal(r.progress, 1);
});

test("permite completar duas vezes seguidas e reset() zera", () => {
  const m = createSequenceMatcher(SECRET_SEQUENCE);
  for (let i = 0; i < 2; i++) assert.equal(SECRET_SEQUENCE.map((d) => m.push(d)).at(-1).status, "complete");
  m.push("up");
  m.reset();
  assert.equal(m.progress, 0);
});

test("todas as direções da sequência existem em DIRECTIONS", () => {
  for (const dir of SECRET_SEQUENCE) assert.ok(dir in DIRECTIONS, `direção desconhecida: ${dir}`);
});

suite("código");

test("sanitizeInput mantém só letras, no máximo 2", () => {
  assert.equal(sanitizeInput("b1a!"), "ba");
  assert.equal(sanitizeInput("bax"), "ba");
  assert.equal(sanitizeInput("  "), "");
  assert.equal(sanitizeInput(null), "");
  assert.equal(sanitizeInput(undefined), "");
  assert.equal(sanitizeInput("bã"), "b");
});

test("normalizeCode é texto, sem espaços, em maiúsculas", () => {
  assert.equal(normalizeCode(" ba "), "BA");
  assert.equal(normalizeCode(42), "42");
});

test("isSecretCode aceita BA em qualquer caixa e rejeita o resto", () => {
  for (const ok of ["BA", "ba", "Ba", "bA", " ba "]) assert.ok(isSecretCode(ok), ok);
  for (const bad of ["", "B", "A", "AB", "BAA", "b a", "B1", null, undefined, {}, [], "bã"]) {
    assert.ok(!isSecretCode(bad), `não deveria aceitar ${JSON.stringify(bad)}`);
  }
  assert.equal(SECRET_CODE, "BA");
});

suite("configuração");

test("toda transição aponta para estados que existem", () => {
  const states = new Set(Object.values(STATES));
  for (const [from, targets] of Object.entries(TRANSITIONS)) {
    assert.ok(states.has(from), `origem inválida ${from}`);
    for (const to of targets) assert.ok(states.has(to), `destino inválido ${to}`);
  }
});

test("o modo secreto só sai para idle (usuário) ou disabled (tela reduzida)", () => {
  assert.deepEqual(TRANSITIONS[STATES.SECRET], [STATES.IDLE, STATES.DISABLED]);
  // nenhum estado intermediário pode saltar direto para SECRET sem passar pelo campo de código
  for (const [from, targets] of Object.entries(TRANSITIONS)) {
    if (targets.includes(STATES.SECRET)) assert.equal(from, STATES.CODE);
  }
  // e todo estado pode ser desabilitado (resistência a redimensionar a tela)
  for (const from of Object.values(STATES)) {
    if (from !== STATES.DISABLED) assert.ok(TRANSITIONS[from].includes(STATES.DISABLED), `${from} → disabled`);
  }
});

test("a animação das setas tem duração positiva e as fases (ir, segurar, voltar) ficam em ordem", () => {
  assert.ok(NUDGE.duration >= 300 && NUDGE.duration <= 2000, `duração fora do razoável: ${NUDGE.duration} ms`);
  assert.ok(NUDGE.outAt > 0 && NUDGE.outAt < NUDGE.backAt && NUDGE.backAt < 1);
});

test("tempos da transição são positivos", () => {
  assert.ok(SECRET_TRANSITION.feedbackMs > 0);
  assert.ok(SECRET_TRANSITION.pulses.every((ms) => ms > 0));
  assert.ok(SECRET_TRANSITION.third.expandMs > 0 && SECRET_TRANSITION.exit.expandMs > 0);
});

suite("estado e eventos do jogo");

test("createGameState avisa só quando algo muda e reflete a fase em <html>", () => {
  const state = createGameState({ phase: PHASES.INTRO, lives: 3 });
  const seen = [];
  const off = state.subscribe((now, before) => seen.push([before.lives, now.lives]));
  state.set({ lives: 3 }); // sem mudança
  state.set({ lives: 2 });
  assert.deepEqual(seen, [[3, 2]]);
  assert.equal(document.documentElement.dataset.gamePhase, "intro");
  off();
  state.set({ lives: 1 });
  assert.equal(seen.length, 1, "assinatura cancelada continuou ativa");
  state.destroy();
  assert.equal(document.documentElement.dataset.gamePhase, undefined);
});

test("createEmitter entrega, cancela e limpa", () => {
  const emitter = createEmitter();
  const calls = [];
  const off = emitter.on("x", (d) => calls.push(d.n));
  emitter.emit("x", { n: 1 });
  off();
  emitter.emit("x", { n: 2 });
  emitter.on("x", (d) => calls.push(d.n));
  emitter.clear();
  emitter.emit("x", { n: 3 });
  assert.deepEqual(calls, [1]);
});
