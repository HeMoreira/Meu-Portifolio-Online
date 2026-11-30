/* Páginas reais: montagem, estrutura, navegação, tema, modal e links.
   Cada teste abre a página de verdade em um iframe (harness.js → openSite). */
import { suite, test, assert, waitFor, sleep, openSite } from "./harness.js";
import { CURRICULOS, SECTIONS, HOME_SECTIONS } from "../assets/js/config.js";
import { assetUrl, pageUrl, anchorId, HOME_URL, h } from "../assets/js/core.js";
import { openModal } from "../assets/js/components/modal.js";
import { createSobre } from "../assets/js/components/sobre.js";
import inicio from "../assets/data/inicio.js";

const SLUGS = CURRICULOS.map((c) => c.slug);
const THEME_KEY = "portfolio-theme";

/** Roda `fn` com o tema salvo em `valor` (ou sem tema salvo) e limpa depois, aconteça o que acontecer. */
async function comTema(valor, fn) {
  try {
    if (valor == null) localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, valor);
    return await fn();
  } finally {
    localStorage.removeItem(THEME_KEY);
  }
}

const abrirCurriculo = (slug, options) => openSite(`../${slug}.html`, { ready: "#certificacoes .certificacao", ...options });
const abrirHome = (options) => openSite("../index.html", { ready: "#curriculos .split", ...options });

suite("páginas: montagem");

test("clicar no nome do cabeçalho apenas recarrega a página (currículo e home), sem ir para outra", async () => {
  const casos = [["../desenvolvedor-frontend.html#projetos", "#certificacoes .certificacao"], ["../index.html", "#curriculos .split"]];
  for (const [caminho, ready] of casos) {
    const pg = await openSite(caminho, { ready });
    const antes = pg.win.location.pathname;
    pg.win.__marca = true;
    pg.q(".site-header__brand").click();
    await waitFor(() => !pg.frame.contentWindow.__marca && pg.frame.contentDocument.querySelector(ready), { label: `recarga de ${caminho}` });
    assert.equal(pg.frame.contentWindow.location.pathname, antes, "a página mudou de endereço");
    assert.equal(pg.frame.contentWindow.location.hash, "", "o #hash deveria ser descartado ao recarregar");
    pg.close();
  }
});

for (const slug of SLUGS) {
  test(`${slug}: monta cabeçalho, 4 seções, rodapé e navegação, sem erros`, async () => {
    const pg = await abrirCurriculo(slug);
    assert.equal(pg.q('[role="alert"].noscript'), null, "a página exibiu a mensagem de erro de carregamento");
    assert.ok(pg.q("a.skip-link[href='#conteudo']"), "falta o skip link");
    assert.ok(pg.q("header.site-header") && pg.q("main#conteudo") && pg.q("footer.site-footer"), "falta header/main/footer");
    assert.equal(pg.qa("h1").length, 1, "deve haver exatamente um <h1>");
    assert.deepEqual(pg.qa("main > section").map((s) => s.id), SECTIONS.map((s) => s.id));
    assert.deepEqual(
      pg.qa(".site-nav__link").map((a) => a.getAttribute("href")),
      SECTIONS.map((s) => `#${s.id}`),
      "a navegação deve ter um link por seção, na ordem",
    );
    assert.ok(pg.q(".site-header__name").textContent.trim(), "o nome do perfil não apareceu no cabeçalho");
    const marca = new URL(pg.q(".site-header__brand").href);
    assert.equal(marca.pathname, new URL(pg.win.location.href).pathname, "o nome no cabeçalho deve apontar para a própria página");
    assert.equal(marca.hash, "", "a marca não deve ter #hash (recarrega no topo)");
    assert.equal(pg.doc.documentElement.dataset.accent, slug);
    assert.ok(pg.qa("#competencias .competencia").length > 0, "sem cards de competência");
    assert.ok(pg.qa(".roadmap__node").length > 0, "sem roadmap de projetos");
    assert.ok(pg.qa("#certificacoes .certificacao").length > 0, "sem certificações");
    assert.deepEqual(pg.errors, [], "erros na página:");
    pg.close();
  });

  test(`${slug}: ids únicos, âncoras internas existentes e links externos seguros`, async () => {
    const pg = await abrirCurriculo(slug);
    const ids = pg.qa("[id]").map((e) => e.id);
    assert.equal(ids.length, new Set(ids).size, `ids duplicados: ${ids.filter((id, i) => ids.indexOf(id) !== i)}`);

    const dados = (await import(`../assets/data/curriculos/${slug}.js`)).default;
    const projetos = new Set(dados.projetos.anos.flatMap((a) => a.itens.map((i) => anchorId("projeto", i.id))));
    const quebrados = pg
      .qa('a[href^="#"]')
      .map((a) => a.getAttribute("href").slice(1))
      .filter((alvo) => alvo && !pg.doc.getElementById(alvo) && !projetos.has(alvo));
    assert.deepEqual(quebrados, [], "âncoras sem destino:");

    const vazios = pg.qa("a").filter((a) => !a.getAttribute("href") || a.getAttribute("href") === "#" || /^javascript:/i.test(a.getAttribute("href")));
    assert.equal(vazios.length, 0, "links vazios ou javascript: (use botão desabilitado)");
    const semRel = pg.qa('a[target="_blank"]').filter((a) => !/noopener/.test(a.rel));
    assert.equal(semRel.length, 0, "links target=_blank sem rel=noopener");
    pg.close();
  });
}

test("home: apresentação + uma área por currículo, mídia alternando de lado e links para as páginas", async () => {
  const pg = await abrirHome();
  assert.equal(pg.q('[role="alert"].noscript'), null);
  assert.deepEqual(pg.qa(".site-nav__link").map((a) => a.getAttribute("href")), HOME_SECTIONS.map((s) => `#${s.id}`));
  assert.equal(pg.qa("h1").length, 1);
  assert.ok(pg.q("#apresentacao .egg"), "a foto do easter egg deve estar na apresentação");
  assert.deepEqual(pg.qa("#curriculos > section").map((s) => s.id), inicio.curriculos.map((c) => `area-${c.slug}`));

  const lados = pg.qa("#curriculos [data-media][data-side]").map((m) => m.dataset.side);
  assert.deepEqual(lados, inicio.curriculos.map((_, i) => (i % 2 === 0 ? "left" : "right")), "as mídias devem alternar de lado");

  const links = pg.qa("#curriculos a.btn").map((a) => a.href);
  assert.deepEqual(links, inicio.curriculos.map((c) => pageUrl(c.slug)));
  assert.deepEqual(pg.errors, []);
  pg.close();
});

suite("páginas: navegação");

test("menu mobile: abre, fecha com Esc, com clique fora e ao escolher uma seção", async () => {
  const pg = await abrirCurriculo(SLUGS[0], { width: 400, height: 800 });
  const botao = pg.q(".menu-toggle");
  const nav = pg.q(".site-nav");
  assert.equal(botao.getAttribute("aria-expanded"), "false");
  assert.equal(nav.dataset.open, "false");

  botao.click();
  assert.equal(botao.getAttribute("aria-expanded"), "true");
  assert.equal(nav.dataset.open, "true");
  assert.equal(botao.getAttribute("aria-label"), "Fechar menu");

  pg.doc.dispatchEvent(new pg.win.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  assert.equal(nav.dataset.open, "false", "Esc deveria fechar");
  assert.equal(pg.doc.activeElement, botao, "o foco deveria voltar ao botão");

  botao.click();
  pg.q("main").click();
  assert.equal(nav.dataset.open, "false", "clique fora deveria fechar");

  botao.click();
  nav.querySelector("a").click();
  assert.equal(nav.dataset.open, "false", "escolher uma seção deveria fechar");

  botao.click();
  await pg.resize(1100);
  assert.equal(nav.dataset.open, "false", "alargar a tela deveria fechar o menu");
  pg.close();
});

test("o link do menu rola até a seção e o scroll-spy marca a seção visível com aria-current", async () => {
  const pg = await abrirCurriculo(SLUGS[0]);
  const alvo = SECTIONS.at(-1).id;
  pg.q(`.site-nav__link[href="#${alvo}"]`).click();
  await waitFor(() => pg.q(`.site-nav__link[href="#${alvo}"][aria-current="location"]`), { label: `aria-current em #${alvo}` });
  assert.equal(pg.qa('.site-nav__link[aria-current="location"]').length, 1, "só uma seção pode estar marcada");
  pg.close();
});

test("sem rolagem horizontal em nenhuma página, em 360px", async () => {
  for (const pagina of ["index.html", ...SLUGS.map((s) => `${s}.html`)]) {
    const pg = await openSite(`../${pagina}`, { width: 360, height: 800 });
    await sleep(200);
    const el = pg.doc.documentElement;
    assert.ok(el.scrollWidth <= el.clientWidth, `${pagina}: rolagem horizontal (${el.scrollWidth} > ${el.clientWidth})`);
    pg.close();
  }
});

suite("páginas: tema");

test("tema salvo é aplicado antes da montagem, o botão alterna, persiste e anuncia a ação", async () => {
  await comTema("dark", async () => {
    const pg = await abrirCurriculo(SLUGS[0]);
    const html = pg.doc.documentElement;
    const botao = pg.q("[data-theme-toggle]");
    const eventos = [];
    pg.doc.addEventListener("themechange", (e) => eventos.push(e.detail.theme));

    assert.equal(html.dataset.theme, "dark");
    assert.equal(botao.getAttribute("aria-label"), "Ativar tema claro", "o rótulo descreve a ação disponível");
    botao.click();
    assert.equal(html.dataset.theme, "light");
    assert.equal(localStorage.getItem(THEME_KEY), "light");
    assert.equal(botao.getAttribute("aria-label"), "Ativar tema escuro");
    assert.deepEqual(eventos, ["light"]);
    pg.close();

    const outra = await abrirHome();
    assert.equal(outra.doc.documentElement.dataset.theme, "light", "a escolha vale para as outras páginas");
    outra.close();
  });
});

test("valor inválido salvo é ignorado e mudanças em outra aba sincronizam o tema", async () => {
  await comTema("banana", async () => {
    const pg = await abrirCurriculo(SLUGS[0]);
    assert.ok(["light", "dark"].includes(pg.doc.documentElement.dataset.theme));
    pg.win.PortfolioTheme.set("light");
    pg.win.dispatchEvent(new pg.win.StorageEvent("storage", { key: THEME_KEY, newValue: "dark" }));
    assert.equal(pg.doc.documentElement.dataset.theme, "dark", "evento storage deveria sincronizar");
    pg.win.dispatchEvent(new pg.win.StorageEvent("storage", { key: THEME_KEY, newValue: "banana" }));
    assert.equal(pg.doc.documentElement.dataset.theme, "dark", "valor inválido não pode mudar o tema");
    pg.close();
  });
});

test("sem localStorage (modo privado) o tema continua funcionando", async () => {
  const pg = await abrirCurriculo(SLUGS[0]);
  Object.defineProperty(pg.win, "localStorage", { get() { throw new Error("bloqueado"); } });
  pg.q("[data-theme-toggle]").click();
  assert.ok(["light", "dark"].includes(pg.doc.documentElement.dataset.theme));
  assert.deepEqual(pg.errors, [], "o tema não pode lançar erro quando o armazenamento está bloqueado:");
  pg.close();
});

suite("páginas: modal");

test("abre pelo botão, trava a rolagem, fecha pelo botão e pelo fundo e devolve o foco", async () => {
  const pg = await abrirCurriculo("suporte-de-ti");
  const abrir = pg.q("#certificacoes .certificacao__acoes button");
  abrir.focus();
  abrir.click();
  const dialog = pg.q("dialog.modal[open]");
  assert.ok(dialog, "o modal deveria abrir");
  assert.ok(pg.doc.documentElement.classList.contains("has-modal"), "a rolagem do fundo deveria travar");
  assert.equal(dialog.getAttribute("aria-labelledby"), "modal-title");
  assert.ok(dialog.querySelector("#modal-title").textContent.trim(), "o modal precisa de título");

  const fechou = () => waitFor(() => !pg.doc.documentElement.classList.contains("has-modal") && pg.doc.activeElement === abrir, { label: "fim do fechamento e foco devolvido ao botão" });
  dialog.querySelector('button[aria-label="Fechar detalhes"]').click();
  assert.equal(pg.q("dialog.modal[open]"), null);
  await fechou();

  abrir.click();
  pg.q("dialog.modal").dispatchEvent(new pg.win.MouseEvent("click", { bubbles: true }));
  assert.equal(pg.q("dialog.modal[open]"), null, "clicar no fundo deveria fechar");
  await fechou();
  assert.equal(pg.qa("dialog.modal").length, 1, "um único <dialog> reaproveitado");
  pg.close();
});

test("blocos do modal: só http(s) vira link e blocos vazios ou desconhecidos não quebram", () => {
  const warn = console.warn;
  console.warn = () => {};
  try {
    openModal({
      titulo: "Teste",
      blocos: [
        { tipo: "acoes", itens: [{ rotulo: "mau", href: "javascript:alert(1)" }, { rotulo: "bom", href: "https://example.com" }] },
        { tipo: "dados", itens: [{ rotulo: "Site", valor: "x", href: "data:text/html,oi" }, { rotulo: "Vazio", valor: "" }] },
        { tipo: "lista", itens: [] },
        { tipo: "inexistente" },
      ],
    });
  } finally {
    console.warn = warn;
  }
  const dialog = document.querySelector("dialog.modal[open]");
  try {
    assert.ok(dialog, "o modal deveria abrir");
    const hrefs = [...dialog.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    assert.deepEqual(hrefs, ["https://example.com"], "só o link https deve existir:");
    assert.ok(!dialog.textContent.includes("Vazio"), "dado vazio não deve aparecer");
  } finally {
    dialog?.close();
  }
});

suite("páginas: Sobre");

const visivelEm = (el) => el.getClientRects().length > 0;

test("celular: só o 1º parágrafo aparece e \"Ler mais\" revela os demais (e \"Ler menos\" recolhe)", async () => {
  const pg = await abrirCurriculo("desenvolvedor-frontend", { width: 390, height: 800 });
  const paragrafos = pg.qa("#sobre .prose p");
  assert.ok(paragrafos.length > 1, "o teste precisa de um currículo com 2+ parágrafos");
  const botao = pg.q("#sobre .sobre__mais");
  assert.ok(botao && visivelEm(botao), "o botão deve aparecer no celular");
  assert.equal(botao.textContent.trim(), "Ler mais");
  assert.equal(botao.getAttribute("aria-expanded"), "false");
  assert.deepEqual(paragrafos.map(visivelEm), paragrafos.map((_, i) => i === 0), "só o primeiro parágrafo visível");
  assert.equal(pg.doc.getElementById(botao.getAttribute("aria-controls")).contains(paragrafos[1]), true);
  assert.ok(paragrafos[0].compareDocumentPosition(botao) & Node.DOCUMENT_POSITION_FOLLOWING, "o botão fica depois do 1º parágrafo");

  botao.click();
  assert.ok(paragrafos.every(visivelEm), "todos os parágrafos visíveis");
  assert.equal(botao.getAttribute("aria-expanded"), "true");
  assert.equal(botao.textContent.trim(), "Ler menos");
  assert.ok(
    paragrafos.every((par) => par.compareDocumentPosition(botao) & Node.DOCUMENT_POSITION_FOLLOWING),
    "com o texto aberto, o botão \"Ler menos\" fica depois (abaixo) de todos os parágrafos",
  );

  botao.click();
  assert.equal(visivelEm(paragrafos[1]), false);
  assert.equal(botao.textContent.trim(), "Ler mais");
  pg.close();
});

test("tela larga: todos os parágrafos aparecem e o botão \"Ler mais\" não existe visualmente", async () => {
  const pg = await abrirCurriculo("desenvolvedor-frontend", { width: 1280 });
  assert.ok(pg.qa("#sobre .prose p").every(visivelEm));
  assert.equal(visivelEm(pg.q("#sobre .sobre__mais")), false);
  await pg.resize(390);
  assert.equal(pg.qa("#sobre .prose p").filter(visivelEm).length, 1, "ao estreitar, volta a ocultar");
  pg.close();
});

test("os parágrafos ficam alinhados à esquerda em qualquer largura", async () => {
  for (const largura of [390, 800, 1280]) {
    const pg = await abrirCurriculo("desenvolvedor-frontend", { width: largura });
    pg.q("#sobre .sobre__mais")?.click();
    for (const p of pg.qa("#sobre .prose p")) {
      assert.equal(pg.win.getComputedStyle(p).textAlign, "left", `${largura}px: parágrafo fora da esquerda`);
    }
    pg.close();
  }
});

test("com um único parágrafo não há botão \"Ler mais\"", () => {
  const secao = createSobre({ nome: "N", funcao: "F" }, { paragrafos: ["Só um."] });
  assert.equal(secao.querySelector(".sobre__mais"), null);
  assert.equal(secao.querySelectorAll(".prose p").length, 1);
});

suite("páginas: núcleo (core.js)");

test("assetUrl resolve por categoria e deixa URLs absolutas e vazias em paz", () => {
  assert.match(assetUrl("images", "perfil/x.webp"), /\/assets\/images\/perfil\/x\.webp$/);
  assert.match(assetUrl("videos", "inicio/v.mp4"), /\/assets\/videos\/inicio\/v\.mp4$/);
  assert.equal(assetUrl("images", "https://example.com/a.png"), "https://example.com/a.png");
  assert.equal(assetUrl("images", "data:image/png;base64,AAAA"), "data:image/png;base64,AAAA");
  assert.equal(assetUrl("images", ""), "");
  assert.equal(assetUrl("images", undefined), "");
});

test("pageUrl e HOME_URL apontam para a raiz do site e anchorId separa projetos de certificações", () => {
  assert.match(pageUrl("suporte-de-ti"), /\/suporte-de-ti\.html$/);
  assert.match(HOME_URL, /\/index\.html$/);
  assert.equal(new URL(pageUrl("x")).origin, new URL(HOME_URL).origin);
  assert.equal(anchorId("projeto", "a"), "projeto-a");
  assert.equal(anchorId("experiencia", "a"), "projeto-a");
  assert.equal(anchorId("certificacao", "a"), "certificacao-a");
});

test("h() cria elementos sem interpretar HTML dos dados e ignora null/false", () => {
  const el = h("p", { class: "x", dataset: { a: "1" }, style: { "--v": "3" }, hidden: true, title: null, "data-off": false }, "<b>oi</b>", null, [false, "!"]);
  assert.equal(el.className, "x");
  assert.equal(el.dataset.a, "1");
  assert.equal(el.style.getPropertyValue("--v"), "3");
  assert.ok(el.hidden);
  assert.ok(!el.hasAttribute("title") && !el.hasAttribute("data-off"));
  assert.equal(el.children.length, 0, "o texto não pode virar HTML");
  assert.equal(el.textContent, "<b>oi</b>!");
  let clicks = 0;
  h("button", { onclick: () => clicks++ }).click();
  assert.equal(clicks, 1);
});
