/* Seção "Projetos e Experiência": catálogo central, roadmap e carrossel. */
import { suite, test, assert, waitFor, sleep } from "./harness.js";
import { CATALOGO, criarAnos, resolverItem, ANOS_PADRAO } from "../assets/data/projetos.js";
import { CURRICULOS } from "../assets/js/config.js";
 
/** Abre uma página de currículo em um iframe e devolve utilitários de consulta. */
async function abrir(path, { width = 1280, height = 900 } = {}) {
  const frame = document.createElement("iframe");
  Object.assign(frame.style, { position: "fixed", left: "0", top: "0", width: `${width}px`, height: `${height}px`, border: "0", opacity: "0.01", pointerEvents: "none", zIndex: "-1" });
  frame.src = path;
  document.body.append(frame);
  await new Promise((resolve) => frame.addEventListener("load", resolve, { once: true }));
  const doc = frame.contentDocument;
  await waitFor(() => doc.querySelector(".roadmap"), { label: "o roadmap ser montado" });
  await sleep(50);
  const q = (s) => doc.querySelector(s);
  const qa = (s) => [...doc.querySelectorAll(s)];
  const ano = () => q('.roadmap__node[aria-selected="true"] .roadmap__year').textContent;
  const irPara = (y) => qa(".roadmap__node").find((n) => n.textContent.includes(y)).click();
  return { frame, doc, q, qa, ano, irPara, close: () => frame.remove() };
}
 
suite("projetos: catálogo");
 
test("criarAnos cobre o intervalo padrão, em ordem, com anos vazios", () => {
  const { de, ate } = ANOS_PADRAO;
  const [id] = Object.keys(CATALOGO);
  const anos = criarAnos({ [ate - 1]: { itens: [id] } });
  assert.deepEqual(anos.map((a) => a.ano), Array.from({ length: ate - de + 1 }, (_, i) => de + i));
  assert.equal(anos.at(-2).itens.length, 1);
  assert.equal(anos.at(-1).itens.length, 0, "ano sem entrada fica vazio");
  assert.ok(de < ate);
});
 
test("o mesmo id pode estar em vários anos e a ordem do array é a ordem de exibição", () => {
  const ids = Object.keys(CATALOGO);
  const { ate } = ANOS_PADRAO;
  const anos = criarAnos({ [ate - 1]: { itens: [ids[1], ids[0]] }, [ate]: { itens: [ids[0]] } });
  assert.deepEqual(anos.at(-2).itens.map((i) => i.id), [ids[1], ids[0]]);
  assert.equal(anos.at(-1).itens[0].titulo, CATALOGO[ids[0]].titulo);
});
 
test("o currículo só referencia ids: o item vem completo do catálogo", () => {
  const id = Object.keys(CATALOGO)[0];
  const item = resolverItem(id);
  assert.equal(item.id, id);
  assert.equal(item.titulo, CATALOGO[id].titulo);
  assert.equal(resolverItem({ id, descricao: "x" }), null, "objetos de sobreposição não são aceitos");
  assert.equal(resolverItem("nao-existe"), null);
});
 
test("intervalo próprio por currículo e id inexistente é ignorado", () => {
  const anos = criarAnos({ 2031: { itens: ["nao-existe"] } }, { de: 2028, ate: 2031 });
  assert.deepEqual(anos.map((a) => a.ano), [2028, 2029, 2030, 2031]);
  assert.equal(anos[3].itens.length, 0);
});
 
suite("projetos: roadmap");
 
test("o ano inicial é sempre o último da lista", async () => {
  const pg = await abrir("../desenvolvedor-frontend.html");
  const ultimo = pg.qa(".roadmap__node").at(-1).textContent.slice(0, 4);
  assert.equal(pg.ano(), ultimo);
  assert.ok(pg.q(".roadmap__nav--next").hidden, "não há seta para o futuro no último ano");
  pg.close();
});
 
test("setas e teclado trocam o ano e a lista exibida; extremidades sem seta", async () => {
  const pg = await abrir("../styleguide/index.html");
  const antes = pg.q(".pe__painel").textContent;
  pg.q(".roadmap__nav--prev").click();
  assert.equal(pg.ano(), "2025");
  assert.ok(pg.q(".pe__painel").textContent !== antes, "o painel deveria mudar");
  pg.irPara("2020");
  assert.ok(pg.q(".roadmap__nav--prev").hidden, "sem seta anterior em 2020");
  assert.ok(pg.q(".pe__vazio"), "ano sem itens mostra estado vazio");
  pg.close();
});
 
test("o círculo ativo é 2× o inativo e usa aro grosso + aro fino", async () => {
  const pg = await abrir("../styleguide/index.html");
  await sleep(700);
  const ativo = pg.q('.roadmap__node[aria-selected="true"]').getBoundingClientRect();
  const outro = pg.q('.roadmap__node[aria-selected="false"]').getBoundingClientRect();
  assert.near(ativo.width / outro.width, 2, 0.05);
  const cx = ativo.left + ativo.width / 2;
  const palco = pg.q(".roadmap__stage").getBoundingClientRect(); // (o gutter da barra de rolagem não conta)
  assert.near(cx, palco.left + palco.width / 2, 3, "ativo fora do centro:");
  const linha = pg.q(".roadmap__line").getBoundingClientRect().height;
  assert.ok(linha >= 50 && linha <= 100, `espessura da linha fora de 50–100px: ${linha}`);
  pg.close();
});
 
suite("projetos: carrossel");
 
test("4+ itens: carrossel infinito, 7 nós, ids únicos e só o central interativo", async () => {
  const pg = await abrir("../styleguide/index.html");
  pg.irPara("2024"); // 4 itens
  await sleep(100);
  const centro = () => pg.q('.carrossel__item[data-o="0"] h3').textContent;
  const vistos = [centro()];
  for (let i = 0; i < 4; i++) {
    pg.q(".carrossel__nav:last-of-type").click();
    vistos.push(centro());
  }
  assert.equal(vistos[0], vistos[4], "deveria voltar ao início (infinito)");
  assert.equal(new Set(vistos).size, 4);
  assert.equal(pg.qa(".carrossel__item").length, 7);
  const ids = pg.qa("[id]").map((e) => e.id);
  assert.equal(ids.length, new Set(ids).size, "ids duplicados");
  assert.equal(pg.qa(".carrossel__item:not([data-o=\"0\"]) > .projeto[inert]").length, 6);
  pg.close();
});
 
test("2 itens já usam o carrossel (repetindo) e 1 item é um card único", async () => {
  const pg = await abrir("../styleguide/index.html");
  pg.irPara("2022"); // 2 itens
  await sleep(100);
  assert.equal(pg.qa(".carrossel").length, 1);
  assert.equal(pg.qa(".carrossel__item").length, 7);
  pg.irPara("2021"); // 1 item
  await sleep(100);
  assert.equal(pg.qa(".carrossel").length, 0);
  assert.equal(pg.qa(".pe__unico .projeto").length, 1);
  pg.close();
});
 
test("todos os cards do carrossel têm a mesma altura (a do maior)", async () => {
  const pg = await abrir("../styleguide/index.html", { width: 700 });
  pg.irPara("2023"); // o 3º item tem descrição longa
  await sleep(300);
  const alturas = pg.qa(".carrossel__item > .projeto").map((c) => Math.round(c.offsetHeight));
  assert.equal(new Set(alturas).size, 1, `alturas diferentes: ${alturas}`);
  const regua = pg.qa(".carrossel__regua-item").map((c) => c.offsetHeight);
  assert.near(alturas[0], Math.max(...regua), 1, "deveria ser a altura do maior:");
  assert.ok(Math.max(...regua) > Math.min(...regua), "o exemplo deveria ter alturas naturais diferentes");
  pg.close();
});
 
test("em tela pequena não há quebra de layout (sem rolagem horizontal)", async () => {
  const pg = await abrir("../styleguide/index.html", { width: 360, height: 800 });
  pg.irPara("2025");
  await sleep(200);
  const el = pg.doc.documentElement;
  assert.ok(el.scrollWidth <= el.clientWidth, `rolagem horizontal: ${el.scrollWidth} > ${el.clientWidth}`);
  pg.close();
});
 
test("o card traz 'Projeto: ' ou 'Experiência: ' antes do título e no máximo 2 barras por linha", async () => {
  const pg = await abrir("../styleguide/index.html");
  pg.irPara("2022");
  await sleep(100);
  const tipos = pg.qa(".carrossel__item:is([data-o=\"0\"], [data-o=\"1\"]) .projeto__tipo").map((e) => e.textContent);
  assert.deepEqual(tipos.sort(), ["Experiência: ", "Projeto: "]);
  const colunas = pg.frame.contentWindow.getComputedStyle(pg.q(".carrossel__item[data-o=\"0\"] .metricas")).gridTemplateColumns.split(" ").length;
  assert.ok(colunas <= 2, `barras em ${colunas} colunas`);
  pg.close();
});
 
test("link de competência leva ao item e troca de ano quando preciso", async () => {
  let testados = 0;
  for (const { slug } of CURRICULOS) {
    const pg = await abrir(`../${slug}.html`);
    const dados = (await import(`../assets/data/curriculos/${slug}.js`)).default;
    const inicial = pg.ano();
    const anoDoItem = (id) => dados.projetos.anos.filter((a) => a.itens.some((i) => i.id === id)).map((a) => String(a.ano));
    const link = pg
      .qa("#competencias a.btn[href^='#projeto-']")
      .find((a) => !anoDoItem(a.getAttribute("href").slice(9)).includes(inicial));
    if (link) {
      const id = link.getAttribute("href").slice(9);
      link.click();
      await waitFor(() => pg.doc.getElementById(`projeto-${id}`), { label: `o card ${id}` });
      assert.ok(anoDoItem(id).includes(pg.ano()), `${slug}: o ano ativo (${pg.ano()}) não contém ${id}`);
      testados++;
    }
    pg.close();
  }
  assert.ok(testados > 0, "nenhum currículo tem link de competência para um item de outro ano: o teste não exercitou a troca de ano");
});
 
test("celular: só o card central aparece, largo, e arrastar não troca de item", async () => {
  const pg = await abrir("../styleguide/index.html", { width: 375, height: 800 });
  pg.irPara("2025");
  await sleep(700);
  const visiveis = pg.qa(".carrossel__item").filter((li) => pg.frame.contentWindow.getComputedStyle(li).visibility !== "hidden");
  assert.equal(visiveis.length, 1, "só o central deveria ficar visível");
  const palco = pg.q(".carrossel__palco").getBoundingClientRect();
  const card = pg.q('.carrossel__item[data-o="0"]').getBoundingClientRect();
  assert.ok(palco.width - card.width < 40, `card estreito: ${card.width} de ${palco.width}`);
  const antes = pg.q('.carrossel__item[data-o="0"] h3').textContent;
  const alvo = pg.q('.carrossel__item[data-o="0"] .projeto__texto');
  const ev = (type, x) => alvo.dispatchEvent(new pg.frame.contentWindow.PointerEvent(type, { bubbles: true, clientX: x, clientY: 300, pointerId: 1, button: 0 }));
  ev("pointerdown", 300); ev("pointermove", 150); ev("pointerup", 100);
  assert.equal(pg.q('.carrossel__item[data-o="0"] h3').textContent, antes);
  pg.close();
});
 
test("vídeo: usa iframe do YouTube (sem <video>) e converte os formatos de link", async () => {
  const { videoEmbed } = await import("../assets/js/core.js");
  const base = "https://www.youtube-nocookie.com/embed/abc_DEF-123";
  for (const link of [
    "https://youtu.be/abc_DEF-123",
    "https://www.youtube.com/watch?v=abc_DEF-123&feature=share",
    "https://m.youtube.com/watch?v=abc_DEF-123",
    "https://www.youtube.com/embed/abc_DEF-123",
    "https://www.youtube.com/shorts/abc_DEF-123",
  ]) {
    const r = videoEmbed(link);
    assert.ok(r?.youtube && r.url.startsWith(`${base}?`), link);
  }
  assert.match(videoEmbed("https://youtu.be/abc_DEF-123?t=42").url, /start=42/);
  assert.equal(videoEmbed("projetos/demo.mp4"), null);
  assert.equal(videoEmbed("javascript:alert(1)"), null);
  assert.equal(videoEmbed("https://www.youtube.com/watch?v=a<b"), null);
  assert.equal(videoEmbed("https://player.vimeo.com/video/1").youtube, false);
 
  const pg = await abrir("../styleguide/index.html");
  pg.irPara("2026");
  await sleep(150);
  const midia = pg.q('.carrossel__item[data-o="0"] .projeto__media--video');
  assert.ok(midia.querySelector("iframe"), "deveria haver um iframe");
  assert.equal(midia.querySelector("video"), null, "não deve haver <video>");
  assert.match(midia.querySelector("iframe").src, /^https:\/\/www\.youtube-nocookie\.com\/embed\/EXEMPLO0000/);
  pg.close();
});
 
test("vídeo: botão amplia e reduz; o conteúdo do card volta", async () => {
  const pg = await abrir("../styleguide/index.html");
  pg.irPara("2026"); // "v": projeto com vídeo
  await sleep(150);
  const botao = pg.q(".carrossel__item[data-o=\"0\"] .projeto__video-toggle");
  const card = botao.closest(".projeto");
  botao.click();
  assert.equal(card.dataset.videoExpanded, "true");
  assert.match(botao.textContent, /Reduzir vídeo/);
  botao.click();
  assert.equal(card.dataset.videoExpanded, undefined);
  assert.match(botao.textContent, /Ampliar vídeo/);
  pg.close();
});

suite("projetos: navegação por link (regressão do card deslocado)");

/* Bug original: um link (#projeto-…) que levava o carrossel PARA A DIREITA deixava o card
   central fora do palco (muito à esquerda, cortado). Causa: scrollIntoView() rolava o palco
   (overflow: hidden) lateralmente enquanto o card ainda estava deslocado por translateX.
   Para a esquerda o erro não aparecia porque scrollLeft não pode ser negativo. */

/** O palco não rolou e o card central está inteiro dentro dele. */
function assertCentralNoPalco(pg, contexto) {
  const palco = pg.q(".carrossel__palco");
  const central = pg.q('.carrossel__item[data-o="0"]');
  assert.equal(palco.scrollLeft, 0, `${contexto}: o palco foi rolado lateralmente`);
  const p = palco.getBoundingClientRect();
  const c = central.getBoundingClientRect();
  assert.ok(c.left >= p.left - 1 && c.right <= p.right + 1, `${contexto}: card central fora do palco (card ${Math.round(c.left)}–${Math.round(c.right)}, palco ${Math.round(p.left)}–${Math.round(p.right)})`);
  assert.near(c.left + c.width / 2, p.left + p.width / 2, 2, `${contexto}: card central fora do centro:`);
}

test("link que leva o carrossel para a direita ou para a esquerda mantém o card central no lugar (celular, metade do desktop e desktop)", async () => {
  // #projeto-p1 abre 2025 com p1 no centro; a ordem do ano é p1, e2, p3, e4, p5, e6
  const trajeto = ["p3", "e4", "p5", "e2", "p1", "p5", "p3"]; // direita (+2, +1, +1), esquerda (-3), esquerda (-1), -2 (volta pelo caminho curto), direita
  for (const width of [375, 700, 1000, 1400]) {
    const pg = await abrir("../styleguide/index.html#projeto-p1", { width, height: 800 });
    await sleep(700);
    assertCentralNoPalco(pg, `${width}px, inicial`);
    for (const id of trajeto) {
      pg.frame.contentWindow.location.hash = `#projeto-${id}`;
      await waitFor(() => pg.q('.carrossel__item[data-o="0"] > .projeto')?.id === `projeto-${id}`, { label: `${id} no centro (${width}px)` });
      await sleep(700); // fim da transição (0,5 s)
      assertCentralNoPalco(pg, `${width}px → ${id}`);
    }
    pg.close();
  }
});

test("clicar num link de competência (âncora real) também não desloca o palco", async () => {
  for (const width of [375, 700]) {
    const pg = await abrir("../styleguide/index.html#projeto-p1", { width, height: 800 });
    await sleep(500);
    const a = pg.doc.createElement("a");
    a.href = "#projeto-p3";
    a.textContent = "ir";
    pg.q("#competencias").append(a);
    a.click();
    await waitFor(() => pg.q('.carrossel__item[data-o="0"] > .projeto')?.id === "projeto-p3", { label: "p3 no centro" });
    await sleep(700);
    assertCentralNoPalco(pg, `${width}px, clique`);
    assert.equal(pg.doc.activeElement?.id, "projeto-p3", "o foco deveria ir para o card de destino");
    pg.close();
  }
});

test("o palco nunca é rolável: scrollIntoView num card lateral não o desloca (proteção de CSS)", async () => {
  const pg = await abrir("../styleguide/index.html#projeto-p1", { width: 700, height: 800 });
  await sleep(500);
  const palco = pg.q(".carrossel__palco");
  const overflow = pg.frame.contentWindow.getComputedStyle(palco).overflowX;
  assert.ok(overflow === "clip" || overflow === "hidden", `overflow-x inesperado: ${overflow}`);
  pg.q('.carrossel__item[data-o="2"]').scrollIntoView({ inline: "center", block: "nearest" });
  pg.q('.carrossel__item[data-o="-2"]').scrollIntoView({ inline: "center", block: "nearest" });
  assert.equal(palco.scrollLeft, 0, "scrollIntoView rolou o palco");
  assert.equal(overflow, "clip", "o palco deveria usar overflow: clip");
  pg.close();
});

test("um #hash malformado não derruba a página", async () => {
  const pg = await abrir("../desenvolvedor-frontend.html#%E0%A4%A", { width: 700, height: 800 });
  assert.equal(pg.q('[role="alert"]'), null, "a página exibiu o erro de carregamento");
  assert.ok(pg.q(".carrossel, .pe__unico"), "o conteúdo de projetos não foi montado");
  pg.close();
});

test("o botão de vídeo ampliar não usa allowfullscreen junto de allow (aviso do navegador)", async () => {
  const pg = await abrir("../styleguide/index.html", { width: 1280 });
  pg.irPara("2026");
  await sleep(150);
  const iframe = pg.q(".projeto__media--video iframe");
  assert.ok(iframe.allow.includes("fullscreen"));
  assert.equal(iframe.hasAttribute("allowfullscreen"), false);
  pg.close();
});
