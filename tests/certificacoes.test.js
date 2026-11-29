/* Certificações: catálogo central, modal único e imagem inteira com fundo preenchido. */
import { suite, test, assert, waitFor, sleep } from "./harness.js";
import { CATALOGO_CERTIFICACOES, criarCertificacoes, resolverCertificacao } from "../assets/data/certificacoes.js";
import { formatarData, blocosDaCertificacao } from "../assets/js/components/certificacao.js";

async function abrir(path, { width = 1280, height = 900 } = {}) {
  const frame = document.createElement("iframe");
  Object.assign(frame.style, { position: "fixed", left: "0", top: "0", width: `${width}px`, height: `${height}px`, border: "0", opacity: "0.01", pointerEvents: "none", zIndex: "-1" });
  frame.src = path;
  document.body.append(frame);
  await new Promise((resolve) => frame.addEventListener("load", resolve, { once: true }));
  const doc = frame.contentDocument;
  await waitFor(() => doc.querySelector("#certificacoes .certificacao"), { label: "as certificações serem montadas" });
  const q = (s) => doc.querySelector(s);
  const qa = (s) => [...doc.querySelectorAll(s)];
  return { frame, doc, q, qa, close: () => frame.remove() };
}

suite("certificacoes: catálogo");

test("currículos só escolhem ids; a ordem do array é a ordem de exibição", () => {
  const ids = Object.keys(CATALOGO_CERTIFICACOES);
  const itens = criarCertificacoes([ids[2], ids[0]]);
  assert.deepEqual(itens.map((i) => i.id), [ids[2], ids[0]]);
  assert.equal(itens[0].titulo, CATALOGO_CERTIFICACOES[ids[2]].titulo);
  assert.equal(resolverCertificacao("nao-existe"), null);
  assert.equal(resolverCertificacao({ id: ids[0] }), null, "objetos não são aceitos");
});

test("datas em português e blocos padrão do modal", () => {
  assert.equal(formatarData("2026-10"), "outubro de 2026");
  assert.equal(formatarData("2025-03-14"), "14 de março de 2025");
  assert.equal(formatarData(undefined), null);
  const blocos = blocosDaCertificacao(
    { id: "x", organizacao: "Org", cargaHoraria: 40, competencias: ["HTML"], emissao: "2025-03", expiracao: "nunca", credencial: { codigo: "C-1", url: "https://example.com" } },
  );
  const dados = blocos.find((b) => b.tipo === "dados").itens.map((d) => `${d.rotulo}=${d.valor}`);
  assert.ok(dados.includes("Carga horária=40 horas") && dados.includes("Expira em=Não expira") && dados.includes("Código da credencial=C-1"));
  assert.equal(blocos.find((b) => b.tipo === "acoes").itens[0].href, "https://example.com");
  const custom = blocosDaCertificacao({ id: "x", competencias: ["HTML"], detalhes: [{ tipo: "competencias" }] });
  assert.deepEqual(custom, [{ tipo: "badges", titulo: "Competências relacionadas", itens: ["HTML"] }]);
});

suite("certificacoes: cards e modal");

test("os badges vêm só da própria certificação no catálogo (nada deduzido do currículo)", async () => {
  const esperados = CATALOGO_CERTIFICACOES["tecnico-de-informatica"].competencias;
  assert.ok(esperados.length > 0, "a certificação de exemplo precisa ter competências");
  assert.deepEqual(blocosDaCertificacao({ id: "y", organizacao: "Org" }).find((b) => b.tipo === "badges").itens, []);
  const pg = await abrir("../suporte-de-ti.html");
  const card = pg.q("#certificacao-tecnico-de-informatica");
  card.querySelector("button").click();
  const badges = [...pg.q("dialog.modal[open]").querySelectorAll(".badges .badge")].map((b) => b.textContent.trim());
  assert.deepEqual(badges, esperados);
  pg.close();
});

test("botão de detalhes só existe quando há o que mostrar e o modal é o mesmo dos projetos", async () => {
  const pg = await abrir("../styleguide/index.html");
  const cards = pg.qa("#certificacoes .certificacao");
  assert.equal(cards.length, 5);
  const botoes = cards.map((c) => c.querySelector(".certificacao__acoes button"));
  assert.equal(botoes.filter(Boolean).length, 4, "o card sem campos de detalhes não tem botão");
  assert.ok(!botoes[2], "c3 não tem detalhes");
  botoes[0].click();
  const dialog = pg.q("dialog.modal[open]");
  assert.ok(dialog, "o modal deveria abrir");
  assert.equal(pg.qa("dialog.modal").length, 1, "um único <dialog> reaproveitado");
  const texto = dialog.textContent;
  for (const trecho of ["40 horas", "14 de março de 2025", "março de 2028", "ABC-123-XYZ", "Instituição de exemplo", "Competência com certificado"]) {
    assert.ok(texto.includes(trecho), `faltou "${trecho}" no modal`);
  }
  assert.ok(dialog.querySelector("a.btn[href^='https://']"), "link da credencial");
  assert.ok(dialog.querySelector(".badges .badge"), "competências como badges (mesmo componente dos projetos)");
  pg.close();
});

test("modal personalizado por certificação (blocos próprios, na ordem)", async () => {
  const pg = await abrir("../styleguide/index.html");
  pg.qa("#certificacoes .certificacao")[3].querySelector("button").click();
  const titulos = [...pg.q("dialog.modal[open]").querySelectorAll(".modal__section > h3")].map((h) => h.textContent);
  assert.deepEqual(titulos, ["Resumo", "O que foi estudado"]);
  assert.ok(pg.q("dialog.modal[open] .lista"));
  pg.close();
});

test("projetos: detalhes em formato resumido OU em blocos, no mesmo modal", async () => {
  const pg = await abrir("../styleguide/index.html");
  const win = pg.frame.contentWindow;
  const abrirDetalhes = async (ano, titulo) => {
    [...pg.doc.querySelectorAll(".roadmap__node")].find((n) => n.textContent.includes(ano)).click();
    await sleep(80);
    for (let i = 0; i < 4; i++) {
      const centro = pg.q('.carrossel__item[data-o="0"] h3, .pe__unico h3');
      if (centro.textContent.includes(titulo)) break;
      pg.q(".carrossel__nav:last-of-type").click();
    }
    pg.q('.carrossel__item[data-o="0"] .btn--outline, .pe__unico .btn--outline').click();
    return pg.q("dialog.modal[open]");
  };
  let d = await abrirDetalhes("2021", "Exemplo 1"); // formato resumido
  assert.ok(d.querySelector(".steps") && d.querySelector(".badges"), "resumo/tecnologias/etapas");
  assert.ok(d.querySelector("a[href*='github.com']"), "botão do repositório automático");
  d.close();
  d = await abrirDetalhes("2023", "Exemplo 3"); // blocos
  assert.ok(d.querySelector(".dados") && d.querySelector(".lista") && !d.querySelector(".steps"), "blocos próprios");
  assert.equal(d.querySelector(".modal__eyebrow").textContent, "Projeto");
  d.close();
  pg.close();
});

test("a imagem aparece inteira (contain) sobre fundo borrado dela mesma, sem faixas vazias", async () => {
  const pg = await abrir("../styleguide/index.html");
  const win = pg.frame.contentWindow;
  const midia = pg.q(".certificacao__media");
  assert.equal(win.getComputedStyle(pg.q(".certificacao__imagem")).objectFit, "contain");
  const fundo = win.getComputedStyle(midia, "::before");
  assert.ok(/url\(/.test(fundo.backgroundImage), "fundo com a própria imagem");
  assert.ok(/blur/.test(fundo.filter), "fundo borrado");
  // todas as molduras têm a mesma proporção, qualquer que seja a imagem
  const razoes = pg.qa(".certificacao__media").map((m) => Math.round((m.offsetWidth / m.offsetHeight) * 10));
  assert.equal(new Set(razoes).size, 1);
  pg.close();
});

test("o botão fica no fim do card (alinhado) mesmo com descrições de alturas diferentes", async () => {
  const pg = await abrir("../styleguide/index.html");
  const base = (c) => c.querySelector(".certificacao__acoes").getBoundingClientRect().bottom - c.getBoundingClientRect().top;
  const [c1, c2] = pg.qa("#certificacoes .certificacao");
  assert.near(base(c1), base(c2), 1.5, "botões desalinhados:");
  pg.close();
});
