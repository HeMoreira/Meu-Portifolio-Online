/* Competências: catálogo central e renderização nas páginas de currículo. */
import { suite, test, assert, waitFor } from "./harness.js";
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
