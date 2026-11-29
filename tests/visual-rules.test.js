/* Regras visuais do modo secreto verificadas por estilos computados (sem comparar pixels). */
import { suite, test, assert, waitFor, sleep, openPage, assertPageClean } from "./harness.js";

/** Resolve uma cor/token CSS para "rgb(r, g, b)" usando um elemento de prova. */
function resolveColor(pg, value) {
  const probe = pg.doc.createElement("i");
  probe.style.color = value;
  pg.doc.body.append(probe);
  const rgb = pg.win.getComputedStyle(probe).color;
  probe.remove();
  return rgb;
}

/** Percorre todas as regras (inclusive CSS aninhado) das folhas de estilo. */
function* allRules(doc, rules = null) {
  const lists = rules ? [rules] : [...doc.styleSheets].map((sheet) => sheet.cssRules);
  for (const list of lists) {
    for (const rule of list) {
      yield rule;
      if (rule.cssRules?.length) yield* allRules(doc, rule.cssRules);
    }
  }
}

const rgbTokens = (text) => text.match(/rgba?\([^)]*\)/g) ?? [];

suite("visual: pulsos");

test("os pulsos usam só --accent-fill, opacos, com borda esmaecida e sem branco", async () => {
  for (const theme of ["light", "dark"]) {
    const pg = await openPage();
    pg.win.PortfolioTheme.set(theme);
    const c = await pg.fast();
    c.SECRET_TRANSITION.pulses = [600, 600];
    await pg.openCode();
    pg.type("ba");
    const pulse = await waitFor(() => pg.q(".pulse"), { timeout: 8000, label: "pulso" });
    const accent = resolveColor(pg, "var(--accent-fill)");
    const style = pg.win.getComputedStyle(pulse);
    const bg = style.backgroundImage;

    assert.match(bg, /^radial-gradient\(/, `${theme}: deveria ser um radial-gradient`);
    const opaque = rgbTokens(bg).filter((t) => !/,\s*0\)$/.test(t));
    assert.ok(opaque.length >= 1);
    for (const token of opaque) assert.equal(token, accent, `${theme}: cor diferente de --accent-fill`);
    assert.match(bg, /rgba\(\d+, \d+, \d+, 0\)/, `${theme}: a borda deveria terminar transparente`);
    assert.notMatch(bg, /255, 255, 255/, `${theme}: o pulso não pode ter branco`);
    assert.equal(style.opacity, "1", `${theme}: o pulso deve ser opaco`);
    const variantes = [...allRules(pg.doc)].filter((rule) => rule.selectorText?.includes("data-pulse"));
    assert.equal(variantes.length, 0, `${theme}: nenhum CSS pode dar aparência diferente a um pulso`);
    pg.close();
  }
});

test("o pulso é grande o bastante para que os cantos fiquem na parte opaca", async () => {
  const pg = await openPage();
  const c = await pg.fast();
  c.SECRET_TRANSITION.pulses = [600, 600];
  await pg.openCode();
  pg.type("ba");
  const pulse = await waitFor(() => pg.q(".pulse"), { timeout: 8000 });
  const diameter = parseFloat(pulse.parentElement.style.getPropertyValue("--pulse-d"));
  const corner = Math.hypot(pg.win.innerWidth, pg.win.innerHeight) / 2;
  const stop = parseFloat(pg.win.getComputedStyle(pulse).backgroundImage.match(/(\d+(?:\.\d+)?)%/)?.[1] ?? "100") / 100;
  assert.ok(corner <= (diameter / 2) * stop, `o canto (${corner.toFixed(0)}px) passa do trecho opaco (${((diameter / 2) * stop).toFixed(0)}px)`);
});

suite("visual: feedback verde");

test("o campo e o rótulo piscam por trocas abruptas entre neutro e verde (sem gradiente)", async () => {
  const pg = await openPage();
  await pg.openCode(); // tempos reais da página (feedback de 3 s)
  pg.type("ba");
  const input = pg.input();
  const label = pg.q(".egg__label");
  const style = pg.win.getComputedStyle(input);
  assert.match(style.animationName, /egg-ok-input/);
  assert.equal(style.animationTimingFunction, "steps(1)", "as trocas precisam ser em um único degrau");
  assert.equal(style.animationIterationCount, "10");
  assert.ok(parseFloat(style.animationDuration) <= 0.5, "o ciclo deveria ser rápido");

  const white = "rgb(255, 255, 255)";
  const green = resolveColor(pg, "#4ade80");
  const seen = new Set();
  const labels = new Set();
  const until = performance.now() + 900;
  while (performance.now() < until) {
    seen.add(pg.win.getComputedStyle(input).borderTopColor);
    labels.add(pg.win.getComputedStyle(label).color);
    await sleep(10);
  }
  assert.deepEqual([...seen].sort(), [green, white].sort(), "o campo teve cores intermediárias (gradiente)");
  assert.deepEqual([...labels].sort(), [green, white].sort(), "o rótulo teve cores intermediárias (gradiente)");
}, { timeout: 15000 });

suite("visual: imagens, HUD e luz final");

test("o fundo dos blocos é um radial-gradient com círculo --accent-fill no centro (nos dois temas)", async () => {
  for (const theme of ["light", "dark"]) {
    const pg = await openPage();
    pg.win.PortfolioTheme.set(theme);
    await pg.enterSecret();
    const accent = resolveColor(pg, "var(--accent-fill)");
    const arts = pg.qa(".block-art");
    assert.ok(arts.length >= 4, "deveria haver arte na foto e nas plataformas");
    for (const art of arts) {
      const bg = pg.win.getComputedStyle(art).backgroundImage;
      assert.match(bg, /^radial-gradient\(/, `${theme}: fundo do bloco`);
      assert.ok(bg.includes(accent), `${theme}: o centro deveria ser --accent-fill (${accent})`);
      assert.match(bg, /circle/, `${theme}: deveria ser circular`);
    }
    assert.equal(pg.qa(".block-art__vig, .block-art__dots, .block-art__bg").length, 0, "restos da vinheta lateral antiga");
    pg.close();
  }
});

test("o botão Sair inverte no hover como o botão de tema (regra de CSS)", async () => {
  const pg = await openPage();
  await pg.enterSecret();
  // 1) nada pode sobrescrever o fundo do .game-hud__exit (era o que impedia a inversão)
  for (const rule of allRules(pg.doc)) {
    if (rule.selectorText?.includes(".game-hud__exit")) {
      assert.equal(rule.style.getPropertyValue("background"), "", `${rule.selectorText} sobrescreve background`);
      assert.equal(rule.style.getPropertyValue("background-color"), "", `${rule.selectorText} sobrescreve background-color`);
    }
  }
  // 2) o hover do .btn troca o fundo para a cor oposta à do texto novo (--ink ↔ --bg)
  const hover = [...allRules(pg.doc)].find((r) => r.selectorText?.includes(".btn:hover:not"));
  assert.ok(hover, "regra de hover do .btn não encontrada");
  assert.equal(hover.style.getPropertyValue("--btn-bg").trim(), "var(--ink)");
  assert.equal(hover.style.getPropertyValue("color").trim(), "var(--bg)");
  // 3) e o botão de tema segue o mesmo padrão
  const themeHover = [...allRules(pg.doc)].find((r) => r.selectorText?.includes(".icon-btn:hover") && r.style.getPropertyValue("color"));
  assert.equal(themeHover.style.getPropertyValue("background").trim(), "var(--ink)");
  assert.equal(themeHover.style.getPropertyValue("color").trim(), "var(--bg)");
});

test("a luz final cobre só o rodapé e não tem branco", async () => {
  const pg = await openPage();
  const game = await pg.enterSecret();
  const footer = pg.q(".site-footer").getBoundingClientRect();
  const footerTop = footer.top + pg.win.scrollY;
  const zone = game.endZone.rect;
  assert.near(zone.y, footerTop, 1, "o topo da luz deveria ser o topo do rodapé:");
  assert.near(zone.y + zone.height, footerTop + footer.height, 1, "a base da luz deveria ser a base do rodapé:");

  const last = pg.qa(".section").at(-1).getBoundingClientRect();
  assert.ok(zone.y >= last.bottom + pg.win.scrollY - 1, "a luz não pode cobrir a última seção");

  for (const sel of [".game-endzone__glow", ".game-endzone__rays"]) {
    const bg = pg.win.getComputedStyle(pg.q(sel)).backgroundImage;
    assert.notMatch(bg, /255, 255, 255/, `${sel} tem branco`);
  }
});

test("a altura de \"chegou ao final\" acompanha o gradiente (só vale dentro do rodapé)", async () => {
  const pg = await openPage();
  const game = await pg.enterSecret();
  const z = game.endZone;
  const body = (centerY) => ({ y: centerY - 11, height: 22 });
  assert.ok(!z.reached(body(z.rect.y - 5)), "acima do rodapé não conta");
  assert.ok(!z.reached(body(z.rect.y + 1)), "encostar no topo ainda não conta");
  assert.ok(z.reached(body(z.rect.y + z.rect.height * 0.5)), "no meio do rodapé conta");
  assert.ok(z.reached(body(z.rect.y + z.rect.height + 200)), "abaixo do rodapé (queda rápida) conta");
});

test("a luz acompanha o rodapé quando o layout muda (remedição)", async () => {
  const pg = await openPage();
  const game = await pg.enterSecret();
  const spacer = pg.doc.createElement("div");
  spacer.style.height = "300px";
  pg.q(".site-footer").before(spacer);
  game.endZone.measure();
  const footerTop = pg.q(".site-footer").getBoundingClientRect().top + pg.win.scrollY;
  assert.near(game.endZone.rect.y, footerTop, 1);
  spacer.remove();
  pg.q(".game-hud__exit").click();
  await pg.waitNormal();
  assertPageClean(pg);
});
