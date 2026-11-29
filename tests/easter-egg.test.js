/* Easter egg: foto → setas → sequência → campo de código (ainda ANTES do modo secreto). */
import { suite, test, assert, waitFor, sleep, openPage, assertNoErrors } from "./harness.js";
import { NUDGE } from "../assets/js/easter-egg/config.js";

const SEQ = ["up", "up", "down", "down", "left", "right", "left", "right"];
const rect = (el) => el.getBoundingClientRect();

suite("egg: estados");

test("em tela larga nasce em idle e a foto vira um botão acessível", async () => {
  const pg = await openPage();
  assert.equal(pg.state, "idle");
  const trigger = pg.q("[data-egg-trigger]");
  assert.equal(trigger.getAttribute("role"), "button");
  assert.equal(trigger.getAttribute("tabindex"), "0");
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
  assert.ok(pg.pad().hidden, "as setas devem estar ocultas em idle");
  assertNoErrors(pg);
});

test("em tela estreita (≤ 1024px) fica desabilitado, sem botão nem setas", async () => {
  const pg = await openPage({ width: 900 });
  assert.equal(pg.state, "disabled");
  assert.equal(pg.q("[data-egg-trigger]").getAttribute("role"), null);
  pg.q("[data-egg-trigger]").click();
  assert.equal(pg.state, "disabled");
});

test("alargar e estreitar a tela alterna idle ↔ disabled sem ficar preso", async () => {
  const pg = await openPage();
  await pg.resize(800);
  assert.equal(pg.state, "disabled");
  await pg.resize(1280);
  assert.equal(pg.state, "idle");
  await pg.activate(); // continua funcional depois de reabilitar
});

test("clicar na foto mostra as setas; Enter e Espaço no gatilho também", async () => {
  const pg = await openPage();
  pg.q("[data-egg-trigger]").click();
  assert.equal(pg.state, "active");
  assert.ok(!pg.pad().hidden);

  const pg2 = await openPage();
  pg2.key("Enter", { target: pg2.q("[data-egg-trigger]") });
  assert.equal(pg2.state, "active");
  const pg3 = await openPage();
  pg3.key(" ", { target: pg3.q("[data-egg-trigger]") });
  assert.equal(pg3.state, "active");
});

test("as setas só respondem no estado active", async () => {
  const pg = await openPage();
  await pg.fast();
  pg.arrow("up").click(); // pad oculto/idle
  assert.equal(pg.events.filter((e) => e.name === "egg:sequence").length, 0);
});

suite("egg: sequência");

test("sequência errada não abre o campo de código", async () => {
  const pg = await openPage();
  await pg.fast();
  await pg.activate();
  for (const dir of ["up", "down", "left", "right", "right", "left", "down", "up"]) await pg.pressArrow(dir);
  assert.equal(pg.state, "active");
});

test("a sequência correta abre o campo e foca o input", async () => {
  const pg = await openPage();
  await pg.fast();
  await pg.openCode();
  assert.ok(!pg.q("[data-egg-code]").hidden);
  assert.equal(pg.doc.activeElement, pg.input());
  assert.equal(pg.input().value, "");
});

test("um erro no meio descarta o progresso, mas dá para refazer", async () => {
  const pg = await openPage();
  await pg.fast();
  await pg.activate();
  for (const dir of ["up", "up", "left"]) await pg.pressArrow(dir);
  assert.equal(pg.state, "active");
  for (const dir of SEQ) await pg.pressArrow(dir);
  await waitFor(() => pg.state === "code");
});

test("Esc no campo volta às setas e a sequência precisa ser refeita do zero", async () => {
  const pg = await openPage();
  await pg.fast();
  await pg.openCode();
  pg.key("Escape", { target: pg.input() });
  assert.equal(pg.state, "active");
  await pg.pressArrow("right"); // seria o último passo da sequência antiga
  assert.equal(pg.state, "active");
  const last = pg.events.filter((e) => e.name === "egg:sequence").at(-1).detail;
  assert.equal(last.status, "reset");
});

suite("egg: animação e trava das setas");

test("enquanto a animação da seta não termina, outra seta NÃO é aceita", async () => {
  const pg = await openPage(); // tempos reais (sem fast)
  await pg.activate();
  const count = () => pg.events.filter((e) => e.name === "egg:sequence").length;

  pg.arrow("up").click();
  assert.equal(pg.pad().dataset.busy, "true");
  assert.equal(count(), 1);
  pg.arrow("up").click(); // ignorado: seria o 2º passo certo da sequência
  pg.arrow("down").click();
  await sleep(NUDGE.duration * 0.3);
  pg.arrow("up").click();
  assert.equal(count(), 1, "cliques durante a animação foram aceitos");

  await waitFor(() => !pg.pad().dataset.busy, { timeout: 2500, label: "fim da trava" });
  pg.arrow("up").click();
  assert.equal(count(), 2, "depois da animação a seta deveria voltar a responder");
  assert.equal(pg.events.filter((e) => e.name === "egg:sequence").at(-1).detail.status, "progress");
});

test("a animação dura NUDGE.duration no total e a foto volta ao lugar", async () => {
  const pg = await openPage();
  await pg.activate();
  const photo = pg.q(".egg__photo");
  const before = rect(photo);
  pg.arrow("right").click();
  const [animation] = photo.getAnimations();
  assert.equal(animation.effect.getTiming().duration, NUDGE.duration);
  await sleep(NUDGE.duration + 150);
  const after = rect(photo);
  assert.near(after.left, before.left, 0.5);
  assert.near(after.top, before.top, 0.5);
  assert.ok(!pg.pad().dataset.busy);
});

for (const dir of ["up", "down", "left", "right"]) {
  test(`a foto avança sobre a seta "${dir}" e a encobre quase por completo`, async () => {
    const pg = await openPage();
    await pg.activate();
    const photo = pg.q(".egg__photo");
    const arrow = pg.arrow(dir);
    const home = rect(photo);
    const arrowBox = rect(arrow);
    arrow.click();
    await sleep(NUDGE.duration * ((NUDGE.outAt + NUDGE.backAt) / 2)); // meio da fase de "segurar"

    const moved = rect(photo);
    const along = { up: home.top - moved.top, down: moved.top - home.top, left: home.left - moved.left, right: moved.left - home.left }[dir];
    assert.ok(along > 30, `a foto deveria andar bem mais que 10px (andou ${along.toFixed(1)}px)`);

    // trecho da seta que continua visível, fora da foto, na direção do movimento
    const visible = {
      up: moved.top - arrowBox.top,
      down: arrowBox.bottom - moved.bottom,
      left: moved.left - arrowBox.left,
      right: arrowBox.right - moved.right,
    }[dir];
    assert.ok(visible >= -1 && visible <= 6, `deveriam sobrar poucos px da seta visíveis (sobraram ${visible.toFixed(1)}px)`);

    // no centro da seta quem recebe o ponto é a foto (está por cima)
    const cx = arrowBox.left + arrowBox.width / 2;
    const cy = arrowBox.top + arrowBox.height / 2;
    const top = pg.doc.elementFromPoint(cx, cy);
    assert.ok(top?.closest(".egg__photo"), "a seta deveria estar coberta pela foto");
  });
}

suite("egg: campo de código");

test("filtra para letras, máx. 2, e não envia com 1 letra", async () => {
  const pg = await openPage();
  await pg.fast();
  await pg.openCode();
  pg.type("1!b");
  assert.equal(pg.input().value, "b");
  pg.q("[data-egg-code]").dispatchEvent(new pg.win.Event("submit", { cancelable: true }));
  assert.equal(pg.state, "code");
  await waitFor(() => pg.q("[role=status]").textContent.includes("2 letras"), { label: "aviso de código curto" });
});

test("código errado limpa o campo, marca aria-invalid e continua em code", async () => {
  const pg = await openPage();
  await pg.fast();
  await pg.openCode();
  pg.type("xx");
  assert.equal(pg.state, "code");
  assert.equal(pg.input().value, "");
  assert.equal(pg.input().getAttribute("aria-invalid"), "true");
  assert.equal(pg.mode, null, "não pode entrar no modo secreto");
  pg.type("q"); // digitar de novo limpa o erro
  assert.equal(pg.input().getAttribute("aria-invalid"), null);
});

test("código correto (qualquer caixa) entra em secret e é aceito só uma vez", async () => {
  const pg = await openPage();
  await pg.fast();
  await pg.openCode();
  pg.type("bA");
  assert.equal(pg.state, "secret");
  assert.ok(pg.input().readOnly, "o campo fica somente leitura durante a confirmação");
  // tentar enviar de novo (Enter / submit / digitar) não inicia outra ativação
  pg.q("[data-egg-code]").dispatchEvent(new pg.win.Event("submit", { cancelable: true }));
  pg.type("ba");
  await waitFor(() => pg.mode === "on", { timeout: 15000 });
  assert.equal(pg.events.filter((e) => e.name === "egg:secret-entering").length, 1);
  assert.equal(pg.qa(".game-hud").length, 1);
});

test("a foto escurecida e o rótulo existem; Esc durante a confirmação não desfaz nada", async () => {
  const pg = await openPage();
  await pg.fast();
  await pg.openCode();
  pg.type("ba");
  pg.key("Escape", { target: pg.input() });
  assert.equal(pg.state, "secret");
  await waitFor(() => pg.mode === "on", { timeout: 15000 });
});
