/* Modo secreto: ativação, partida, reinício, saída e resistência a saídas forçadas. */
import { suite, test, assert, waitFor, sleep, openPage, assertPageClean, assertNoErrors } from "./harness.js";

const FINISHED = { reason: "dead", lives: 0, maxLives: 3, score: 2, maxScore: 3, time: 12.34 };

/** Encerra a partida como se tivesse terminado (o modal abre e o laço para). */
function forceEnd(pg, result = FINISHED) {
  pg.game.state.set({ phase: "ended", result });
  pg.game.emitter.emit("match:end", result);
}

suite("modo secreto: ativação");

test("código aceito → entering → on, com o jogo montado e a página restaurável", async () => {
  const pg = await openPage();
  const game = await pg.enterSecret();
  assert.deepEqual(pg.secretModes.filter(Boolean), ["entering", "on"]);
  assert.equal(pg.state, "secret");
  assert.equal(game.state.get().phase, "intro");
  assert.equal(game.state.get().lives, 3);
  assert.equal(game.state.get().score, 0);
  for (const selector of [".game-hud", ".game-lives", ".game-intro", ".game-world", ".game-enemies"]) {
    assert.ok(pg.q(selector), `faltou ${selector}`);
  }
  const names = pg.events.map((e) => e.name).filter((n) => n.startsWith("egg:secret"));
  assert.deepEqual(names, ["egg:secret-entering", "egg:secret-activated"]);
  assert.equal(pg.qa("[inert]").length, 0, "a página ficou inerte depois da transição");
  assertNoErrors(pg);
});

test("o HUD tem só o botão Sair (sem o texto \"Modo secreto\")", async () => {
  const pg = await openPage();
  await pg.enterSecret();
  // o aviso para leitores de tela (.visually-hidden) pode mencionar o modo; o texto VISÍVEL não
  const visible = [...pg.q(".game-hud").children].filter((el) => !el.classList.contains("visually-hidden"));
  assert.deepEqual(visible.map((el) => el.textContent.trim()), ["Sair"], "só o botão Sair deveria estar visível");
  assert.equal(pg.qa(".game-hud__tag").length, 0);
  assert.equal(pg.qa(".game-hud button").length, 1);
  assert.equal(pg.q(".game-hud__exit").textContent.trim(), "Sair");
});

test("ativar duas vezes seguidas não monta o jogo duas vezes", async () => {
  const pg = await openPage();
  await pg.fast();
  const sm = await pg.importModule("easter-egg/secret-mode.js");
  await pg.openCode();
  pg.type("ba");
  sm.activateSecretMode({ root: pg.egg, emit: () => assert.ok(false, "a 2ª ativação não deveria emitir eventos") });
  await waitFor(() => pg.mode === "on", { timeout: 15000 });
  await sleep(200);
  assert.equal(pg.qa(".game-hud").length, 1);
  assert.equal(pg.qa(".game-lives").length, 1);
});

suite("modo secreto: partida");

test("a foto vira um bloco pequeno (do tamanho da foto) e longe do cabeçalho", async () => {
  const pg = await openPage();
  const photoBefore = pg.q(".egg__photo").getBoundingClientRect().width;
  await pg.enterSecret();
  const block = pg.q(".egg__photo").getBoundingClientRect();
  const platform = pg.q('.media[data-media-role="platform"]').getBoundingClientRect();
  assert.near(block.width, photoBefore, 30, "o bloco deveria ter ≈ o tamanho da foto original:");
  assert.ok(block.width < platform.width * 0.6, `o bloco (${block.width}) deveria ser bem menor que as plataformas (${platform.width})`);
  const prompt = pg.q(".game-intro__prompt").getBoundingClientRect();
  const art = pg.q(".egg__trigger .block-art").getBoundingClientRect();
  assert.ok(prompt.left >= art.left && prompt.right <= art.right, "\"Press Enter\" não cabe no bloco");
});

test("Enter inicia a partida: emerging → playing, com o laço rodando", async () => {
  const pg = await openPage();
  const game = await pg.enterSecret();
  assert.ok(!game.renderer.running, "não pode haver laço antes de começar");
  await pg.tap("Enter");
  assert.equal(game.state.get().phase, "emerging");
  assert.ok(game.renderer.running);
  await waitFor(() => game.state.get().phase === "playing", { timeout: 8000 });
  assert.ok(game.player.alive);
  assert.equal(pg.q(".game-intro").dataset.state, "leaving");
});

test("start() é idempotente (Enter repetido não cria outro personagem)", async () => {
  const pg = await openPage();
  const game = await pg.enterSecret();
  game.start();
  game.start();
  await pg.tap("Enter");
  assert.equal(pg.qa(".game-world .game-player, .game-player").length <= 1, true);
  await waitFor(() => game.state.get().phase === "playing", { timeout: 8000 });
});

test("o salto simples do personagem não passa por trás do cabeçalho", async () => {
  const pg = await openPage();
  const game = await pg.enterSecret();
  await pg.startMatch();
  await waitFor(() => game.player.body.grounded, { label: "personagem no chão" });
  const headerBottom = pg.q(".site-header").getBoundingClientRect().bottom;
  let apex = Infinity;
  pg.key("ArrowUp");
  const until = performance.now() + 900;
  while (performance.now() < until) {
    apex = Math.min(apex, game.player.body.y - pg.win.scrollY);
    await sleep(8);
  }
  pg.key("ArrowUp", { type: "keyup" });
  assert.ok(apex < Infinity);
  assert.ok(apex >= headerBottom, `o topo do personagem (${apex.toFixed(0)}px) ficou atrás do cabeçalho (${headerBottom.toFixed(0)}px)`);
});

test("perder vida: o primeiro golpe tira 1, o seguinte (invulnerável) é ignorado", async () => {
  const pg = await openPage();
  const game = await pg.enterSecret();
  await pg.startMatch();
  game.emitter.emit("enemy:hit", { fromX: 0 });
  game.emitter.emit("enemy:hit", { fromX: 0 });
  assert.equal(game.state.get().lives, 2);
});

test("chegar ao rodapé termina a partida (modal de fim abre e o laço para)", async () => {
  const pg = await openPage();
  const game = await pg.enterSecret();
  await pg.startMatch();
  const zone = game.endZone.rect;
  game.player.body.y = zone.y + zone.height;
  game.player.body.prevY = game.player.body.y;
  game.player.body.vy = 0;
  await waitFor(() => game.state.get().phase === "ended", { timeout: 6000, label: "fim da partida" });
  assert.equal(game.state.get().result.reason, "goal");
  assert.equal(pg.q(".game-end").dataset.state, "visible");
  await waitFor(() => !game.renderer.running, { label: "laço parado" });
});

suite("modo secreto: reinício");

test("\"Jogar novamente\" reinicia tudo sem recarregar e a partida pode ser jogada outra vez", async () => {
  const pg = await openPage();
  const game = await pg.enterSecret();
  await pg.startMatch();
  game.state.set({ lives: 1, score: 2, tutorial: { left: true, right: true, jump: true, doubleJump: true } });
  game.match.scored.add("p1");
  forceEnd(pg);
  assert.equal(pg.q(".game-end").dataset.state, "visible");

  pg.q('.game-end [data-action="restart"]').click();
  await waitFor(() => game.state.get().phase === "intro" && !pg.q(".pulse-layer"), { timeout: 10000, label: "reinício concluído" });

  const s = game.state.get();
  assert.equal(s.lives, 3);
  assert.equal(s.score, 0);
  assert.equal(s.result, null);
  assert.equal(s.endReason, null);
  assert.deepEqual(s.tutorial, { left: false, right: false, jump: false, doubleJump: false });
  assert.equal(game.match.scored.size, 0);
  assert.ok(!game.enemies.spawned, "os inimigos deveriam ter sumido");
  assert.ok(!game.renderer.running, "não pode haver laço na introdução");
  assert.equal(game.input.mode, "intro");
  assert.equal(pg.q(".game-end").dataset.state, "hidden");
  assert.equal(pg.q(".game-intro").dataset.state, undefined, "a introdução deveria ter voltado");
  assert.equal(pg.mode, "on");
  assert.equal(pg.qa(".game-hud").length, 1);
  assert.equal(pg.qa("[inert]").length, 0);

  await pg.startMatch(); // 2ª partida funciona
  assertNoErrors(pg);
});

test("reiniciar várias vezes seguidas não acumula elementos", async () => {
  const pg = await openPage();
  const game = await pg.enterSecret();
  for (let i = 0; i < 3; i++) {
    await pg.startMatch();
    forceEnd(pg);
    pg.q('.game-end [data-action="restart"]').click();
    await waitFor(() => game.state.get().phase === "intro" && !pg.q(".pulse-layer"), { timeout: 10000 });
  }
  for (const selector of [".game-hud", ".game-lives", ".game-end", ".game-world", ".game-enemies"]) {
    assert.equal(pg.qa(selector).length, 1, `${selector} duplicado`);
  }
});

test("clicar em reiniciar duas vezes rápido só reinicia uma vez (botões travam)", async () => {
  const pg = await openPage();
  const game = await pg.enterSecret();
  await pg.startMatch();
  forceEnd(pg);
  const restart = pg.q('.game-end [data-action="restart"]');
  restart.click();
  assert.ok(restart.disabled);
  restart.click();
  await waitFor(() => game.state.get().phase === "intro" && !pg.q(".pulse-layer"), { timeout: 10000 });
  assertNoErrors(pg);
});

suite("modo secreto: saída");

test("o botão Sair volta ao normal: tudo é desmontado e o egg volta a idle", async () => {
  const pg = await openPage();
  await pg.enterSecret();
  pg.q(".game-hud__exit").click();
  await pg.waitNormal();
  assertPageClean(pg);
  assert.ok(pg.events.some((e) => e.name === "egg:secret-deactivated"));
  assertNoErrors(pg);
});

test("Esc sai do modo secreto (na introdução e durante a partida)", async () => {
  const pg = await openPage();
  await pg.enterSecret();
  pg.key("Escape");
  await pg.waitNormal();
  assertPageClean(pg);

  const pg2 = await openPage();
  await pg2.enterSecret();
  await pg2.startMatch();
  pg2.key("Escape");
  await pg2.waitNormal();
  assertPageClean(pg2);
});

test("\"Retornar à página inicial\" (modal) sai e limpa o modal", async () => {
  const pg = await openPage();
  await pg.enterSecret();
  await pg.startMatch();
  forceEnd(pg);
  pg.q('.game-end [data-action="exit"]').click();
  await pg.waitNormal();
  assertPageClean(pg);
});

test("depois de sair dá para entrar de novo, e de novo, sem duplicar nada", async () => {
  const pg = await openPage();
  for (let i = 0; i < 3; i++) {
    pg.game = null;
    await pg.enterSecret();
    assert.equal(pg.qa(".game-hud").length, 1, `ciclo ${i + 1}: HUD duplicado`);
    pg.q(".game-hud__exit").click();
    await pg.waitNormal();
    assertPageClean(pg);
  }
  assertNoErrors(pg);
});

test("o tema escolhido sobrevive à entrada e à saída", async () => {
  const pg = await openPage();
  pg.win.PortfolioTheme.set("dark");
  await pg.enterSecret();
  assert.equal(pg.doc.documentElement.dataset.theme, "dark");
  pg.q(".game-hud__exit").click();
  await pg.waitNormal();
  assert.equal(pg.doc.documentElement.dataset.theme, "dark");
});

suite("modo secreto: saídas forçadas");

test("tela encolhe no campo de código: desabilita e limpa; ao alargar volta a idle", async () => {
  const pg = await openPage();
  await pg.fast();
  await pg.openCode();
  pg.type("b");
  await pg.resize(800);
  assert.equal(pg.state, "disabled");
  assert.equal(pg.input().value, "");
  await pg.resize(1280);
  assert.equal(pg.state, "idle");
  await pg.openCode(); // refaz do zero
});

test("tela encolhe durante a confirmação verde: nada é montado e o site volta ao normal", async () => {
  const pg = await openPage();
  const c = await pg.fast();
  c.SECRET_TRANSITION.feedbackMs = 800;
  await pg.openCode();
  pg.type("ba");
  assert.equal(pg.mode, "entering");
  await pg.resize(800);
  assert.equal(pg.mode, null);
  assert.equal(pg.state, "disabled");
  await sleep(1100); // a entrada cancelada NÃO pode continuar em segundo plano
  assert.equal(pg.mode, null);
  assertPageClean(pg, { egg: "disabled" });
  assertNoErrors(pg);
  await pg.resize(1280);
  assert.equal(pg.state, "idle");
});

test("tela encolhe durante os pulsos: a camada some e a página fica utilizável", async () => {
  const pg = await openPage();
  const c = await pg.fast();
  c.SECRET_TRANSITION.pulses = [400, 400];
  await pg.openCode();
  pg.type("ba");
  await waitFor(() => pg.q(".pulse-layer"), { timeout: 8000, label: "camada de pulsos" });
  await pg.resize(800);
  await waitFor(() => !pg.q(".pulse-layer"), { label: "camada removida" });
  assertPageClean(pg, { egg: "disabled" });
  assertNoErrors(pg);
});

test("cancelar depois da carga e antes da montagem não deixa estilos do jogo para trás", async () => {
  const pg = await openPage();
  const c = await pg.fast();
  c.SECRET_TRANSITION.third = { expandMs: 1500, retractMs: 90 }; // a carga termina durante o 3º pulso
  await pg.openCode();
  pg.type("ba");
  await waitFor(() => pg.qa("link[data-game-style]").length > 0 && pg.q('.pulse-layer[data-blocking="true"]'), {
    timeout: 10000,
    label: "carga concluída sob o 3º pulso",
  });
  await sleep(300);
  assert.equal(pg.mode, "entering", "ainda não deveria ter montado");
  await pg.resize(800);
  await waitFor(() => !pg.q(".pulse-layer"));
  assertPageClean(pg, { egg: "disabled" });
  assertNoErrors(pg);
});

test("tela encolhe na introdução, durante a partida e com o modal aberto", async () => {
  for (const scenario of ["intro", "playing", "modal"]) {
    const pg = await openPage();
    await pg.enterSecret();
    if (scenario !== "intro") await pg.startMatch();
    if (scenario === "modal") forceEnd(pg);
    await pg.resize(800);
    assert.equal(pg.mode, null, `${scenario}: modo secreto continuou`);
    assertPageClean(pg, { egg: "disabled" });
    await pg.resize(1280);
    assert.equal(pg.state, "idle", `${scenario}: egg não voltou a idle`);
    assertNoErrors(pg);
  }
});

test("tela encolhe no meio da saída animada: sem camada presa e sem erros", async () => {
  const pg = await openPage();
  const c = await pg.fast();
  await pg.enterSecret();
  c.SECRET_TRANSITION.exit = { expandMs: 500, retractMs: 500 };
  pg.q(".game-hud__exit").click();
  await waitFor(() => pg.q(".pulse-layer"), { label: "pulso de saída" });
  await pg.resize(800);
  await sleep(1300);
  assertPageClean(pg, { egg: "disabled" });
  assertNoErrors(pg);
  await pg.resize(1280);
  assert.equal(pg.state, "idle");
  await pg.enterSecret(); // e ainda dá para jogar de novo
});

test("tela encolhe durante o reinício: nada fica preso", async () => {
  const pg = await openPage();
  const c = await pg.fast();
  const game = await pg.enterSecret();
  await pg.startMatch();
  forceEnd(pg);
  c.SECRET_TRANSITION.third = { expandMs: 500, retractMs: 500 };
  pg.q('.game-end [data-action="restart"]').click();
  await waitFor(() => pg.q(".pulse-layer"));
  await pg.resize(800);
  await sleep(1300);
  assertPageClean(pg, { egg: "disabled" });
  assert.equal(game.state.get().phase !== undefined, true);
});

test("clicar em Sair durante o reinício é ignorado (sem transições concorrentes)", async () => {
  const pg = await openPage();
  const c = await pg.fast();
  const game = await pg.enterSecret();
  await pg.startMatch();
  forceEnd(pg);
  c.SECRET_TRANSITION.third = { expandMs: 300, retractMs: 300 };
  pg.q('.game-end [data-action="restart"]').click();
  await waitFor(() => pg.q(".pulse-layer"));
  pg.key("Escape"); // a camada bloqueia o resto; Esc chega à janela e tenta sair
  await waitFor(() => game.state.get().phase === "intro" && !pg.q(".pulse-layer"), { timeout: 10000 });
  assert.equal(pg.mode, "on", "o reinício não pode ter sido atropelado pela saída");
  assertNoErrors(pg);
});

test("falha ao carregar o jogo: mensagem, volta ao normal e dá para tentar de novo", async () => {
  const pg = await openPage();
  await pg.fast();
  const loader = await pg.importModule("game/loader.js");
  loader.MANIFEST.styles.push("css/game/nao-existe.css");
  await pg.openCode();
  pg.type("ba");
  await waitFor(() => pg.q(".pulse-layer__loading[data-error]"), { timeout: 10000, label: "mensagem de erro" });
  await pg.waitNormal();
  assertPageClean(pg);
  assert.ok(pg.errors.some((e) => e.includes("falha ao carregar")), "a falha deveria ter sido registrada");

  loader.MANIFEST.styles.pop(); // conserta o recurso
  pg.errors.length = 0;
  pg.game = null;
  await pg.enterSecret();
  assertNoErrors(pg);
}, { timeout: 40000 });
