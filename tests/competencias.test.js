/* Competências: catálogo central e renderização nas páginas de currículo. */
import { suite, test, assert, waitFor, sleep, openSite } from "./harness.js";
import { createCompetenciasGrid } from "../assets/js/components/competencia.js";
import { CURRICULOS } from "../assets/js/config.js";

async function abrir(path) {
  const frame = document.createElement("iframe");
  Object.assign(frame.style, { position: "fixed", left: "0", top: "0", width: "1280px", height: "900px", border: "0", opacity: "0.01", pointerEvents: "none", zIndex: "-1" });
  frame.src = path;
  document.body.append(frame);
  await new Promise((resolve) => frame.addEventListener("load", resolve, { once: true }));
  const doc = frame.contentDocument;
  await waitFor(() => doc.querySelector("#competencias .competencia"), { label: "as competências serem montadas" });
  const qa = (s) => [...doc.querySelectorAll(s)];
  return { frame, doc, q: (s) => doc.querySelector(s), qa, close: () => frame.remove() };
}

suite("competencias: catálogo");

test("currículos só escolhem ids de competências; ordem do array = ordem de exibição", async () => {
  const { CATALOGO_COMPETENCIAS, criarCompetencias, resolverCompetencia } = await import("../assets/data/competencias.js");
  const ids = Object.keys(CATALOGO_COMPETENCIAS);
  const itens = criarCompetencias([ids[3], ids[1]]);
  assert.deepEqual(itens.map((i) => i.id), [ids[3], ids[1]]);
  assert.equal(itens[0].titulo, CATALOGO_COMPETENCIAS[ids[3]].titulo);
  assert.equal(resolverCompetencia("nao-existe"), null);
  assert.equal(resolverCompetencia({ id: ids[0] }), null, "objetos não são aceitos");
  assert.equal(criarCompetencias(["nao-existe", ids[0]]).length, 1, "id inexistente é ignorado");
});

test("todo currículo carrega as competências do catálogo e cada card é renderizado", async () => {
  for (const { slug } of CURRICULOS) {
    const dados = (await import(`../assets/data/curriculos/${slug}.js`)).default;
    assert.ok(dados.competencias.itens.length > 0, `${slug} sem competências`);
    for (const c of dados.competencias.itens) assert.ok(c.id && c.titulo && c.descricao && c.imagem, `${slug}: ${c.id} incompleta`);
    const pg = await abrir(`../${slug}.html`);
    assert.equal(pg.qa("#competencias .competencia").length, dados.competencias.itens.length, `${slug}: cards renderizados != itens`);
    pg.close();
  }
});

test("relação só vira link quando o item existe na página; senão o botão fica indisponível (nunca link quebrado)", async () => {
  for (const { slug } of CURRICULOS) {
    const dados = (await import(`../assets/data/curriculos/${slug}.js`)).default;
    const presentes = new Set([
      ...dados.projetos.anos.flatMap((a) => a.itens.map((i) => `projeto-${i.id}`)),
      ...dados.certificacoes.itens.map((c) => `certificacao-${c.id}`),
    ]);
    const pg = await abrir(`../${slug}.html`);
    for (const card of pg.qa("#competencias .competencia")) {
      const link = card.querySelector("a.btn[href^='#']");
      if (link) assert.ok(presentes.has(link.getAttribute("href").slice(1)), `${slug}: link para ${link.getAttribute("href")} sem destino`);
      else assert.ok(card.querySelector("button[disabled], [aria-disabled='true']"), `${slug}: card sem link e sem botão indisponível`);
    }
    pg.close();
  }
});

const abrirCurriculo = (slug, options) => openSite(`../${slug}.html`, { ready: "#competencias .competencia", ...options });
const visivel = (el) => el.getClientRects().length > 0;
const colunas = (pg) => pg.win.getComputedStyle(pg.q("#competencias ul")).gridTemplateColumns.split(" ").length;
const cardsVisiveis = (pg) => pg.qa("#competencias ul > li").filter(visivel).length;

suite("competências: card virável");

test("a frente mostra imagem, título e \"Ver detalhes\"; o verso, o texto e \"Voltar\"; o link existe nos dois lados", async () => {
  const pg = await abrirCurriculo("desenvolvedor-frontend");
  const card = pg.q("#competencias .competencia");
  const frente = card.querySelector(".competencia__frente");
  const verso = card.querySelector(".competencia__verso");
  assert.ok(visivel(frente) && !visivel(verso), "começa pela frente");
  assert.ok(frente.querySelector("img.avatar") && frente.querySelector("h3").textContent.trim());
  assert.ok(!card.querySelector(".competencia__frente .competencia__desc"), "o texto não aparece na frente");
  assert.equal(frente.querySelector(".competencia__virar").textContent.replace(/\s+/g, " ").trim().startsWith("Ver detalhes"), true);
  assert.equal(card.querySelectorAll(".btn").length, 2, "o botão de link deve existir nas duas faces");
  assert.equal(frente.querySelector(".btn").textContent.trim(), verso.querySelector(".btn").textContent.trim());

  frente.querySelector(".competencia__virar").click();
  await waitFor(() => card.dataset.virado === "true" && !card.dataset.flipping, { label: "o card terminar de virar" });
  assert.ok(visivel(verso) && !visivel(frente), "o verso aparece e a frente some");
  assert.ok(verso.querySelector(".competencia__desc").textContent.trim());
  assert.ok(!verso.querySelector("img"), "o verso não repete a imagem");
  assert.equal(pg.doc.activeElement, verso.querySelector(".competencia__voltar"), "o foco acompanha a face visível");

  verso.querySelector(".competencia__voltar").click();
  await waitFor(() => card.dataset.virado === "false" && !card.dataset.flipping, { label: "o card desvirar" });
  assert.ok(visivel(frente) && !visivel(verso));
  assert.equal(pg.doc.activeElement, frente.querySelector(".competencia__virar"));
  pg.close();
});

test("a fileira acompanha a altura do card virado e todos os cards da fileira têm a mesma altura", async () => {
  const pg = await abrirCurriculo("desenvolvedor-frontend");
  assert.ok(colunas(pg) >= 2, "este teste precisa de uma fileira com 2+ cards");
  const primeiraFileira = () => {
    const lis = pg.qa("#competencias ul > li").filter((li) => !li.hidden);
    return lis.filter((li) => li.getBoundingClientRect().top === lis[0].getBoundingClientRect().top);
  };
  const alturas = () => primeiraFileira().map((li) => Math.round(li.firstElementChild.getBoundingClientRect().height));
  const antes = alturas();
  assert.equal(new Set(antes).size, 1, "alturas iguais antes de virar");

  const card = pg.q("#competencias .competencia");
  card.querySelector(".competencia__virar").click();
  await waitFor(() => card.dataset.virado === "true" && !card.dataset.flipping, { label: "o card virar" });
  assert.equal(new Set(alturas()).size, 1, `alturas iguais depois de virar: ${alturas()}`);
  pg.close();
});

test("clique duplo durante o giro não desfaz a virada e os botões são <button> com rótulo que nomeia a competência", async () => {
  const pg = await abrirCurriculo("suporte-de-ti");
  const card = pg.q("#competencias .competencia");
  const virar = card.querySelector(".competencia__virar");
  virar.click();
  virar.click();
  await waitFor(() => card.dataset.virado === "true" && !card.dataset.flipping, { label: "o giro terminar" });
  await sleep(400);
  assert.equal(card.dataset.virado, "true", "o segundo clique, feito durante o giro, deve ser ignorado");
  for (const b of pg.qa("#competencias .competencia__virar, #competencias .competencia__voltar")) {
    assert.equal(b.tagName, "BUTTON");
    assert.equal(b.type, "button");
    assert.ok(b.textContent.trim().length > 6, "o rótulo deve nomear a competência para leitores de tela");
  }
  pg.close();
});

suite("competências: ver mais");

test("celular (1 coluna): 4 competências, e cada clique revela mais 4 até o botão sumir", async () => {
  const pg = await abrirCurriculo("desenvolvedor-frontend", { width: 390, height: 800 });
  const total = pg.qa("#competencias ul > li").length;
  assert.ok(total > 8, "o teste precisa de um currículo com mais de 8 competências");
  assert.equal(colunas(pg), 1);
  assert.equal(cardsVisiveis(pg), 4);
  const botao = pg.q(".competencias__mais button");
  assert.equal(botao.textContent.trim(), "Ver mais competências");
  assert.ok(visivel(botao));

  for (let esperado = 8; ; esperado += 4) {
    botao.click();
    assert.equal(cardsVisiveis(pg), Math.min(esperado, total));
    if (esperado >= total) break;
    assert.ok(visivel(botao), "o botão continua enquanto houver competências ocultas");
  }
  assert.ok(!visivel(botao), "o botão some quando não há mais o que mostrar");
  assert.equal(pg.doc.activeElement.className.includes("competencia__virar"), true, "o foco vai ao primeiro card novo quando o botão some");
  pg.close();
});

test("tela larga: duas fileiras por vez, em qualquer número de colunas", async () => {
  for (const largura of [700, 1000, 1280]) {
    const pg = await abrirCurriculo("desenvolvedor-frontend", { width: largura, height: 900 });
    const cols = colunas(pg);
    const total = pg.qa("#competencias ul > li").length;
    assert.equal(cardsVisiveis(pg), Math.min(cols === 1 ? 4 : cols * 2, total), `${largura}px: primeira leva`);
    const passo = cols === 1 ? 4 : cols * 2;
    pg.q(".competencias__mais button").click();
    assert.equal(cardsVisiveis(pg), Math.min(passo * 2, total), `${largura}px: segunda leva`);
    pg.close();
  }
});

test("mudar a largura da janela recalcula quantos cards aparecem, sem perder os já revelados", async () => {
  const pg = await abrirCurriculo("desenvolvedor-frontend", { width: 390, height: 800 });
  assert.equal(cardsVisiveis(pg), 4);
  await pg.resize(1280);
  await waitFor(() => cardsVisiveis(pg) === colunas(pg) * 2, { label: "duas fileiras após alargar" });
  pg.close();
});

test("o botão não aparece quando todas as competências cabem na primeira leva", () => {
  const item = (n) => ({ id: `c${n}`, titulo: `Competência ${n}`, descricao: "x", imagem: "competencias/x.webp" });
  const grid = createCompetenciasGrid([item(1), item(2), item(3)]);
  document.body.append(grid);
  try {
    assert.ok(grid.querySelector(".competencias__mais").hidden, "3 competências cabem em qualquer tela");
    assert.equal([...grid.querySelectorAll("li")].filter((li) => li.hidden).length, 0);
  } finally {
    grid.remove();
  }
});

test("todo currículo mostra todas as competências no DOM (ocultas só por [hidden]) e na ordem dos dados", async () => {
  for (const { slug } of CURRICULOS) {
    const dados = (await import(`../assets/data/curriculos/${slug}.js`)).default;
    const pg = await abrirCurriculo(slug, { width: 390, height: 800 });
    assert.deepEqual(
      pg.qa("#competencias .competencia h3:not(.visually-hidden)").map((h3) => h3.textContent.trim()),
      dados.competencias.itens.map((c) => c.titulo),
    );
    pg.close();
  }
});
