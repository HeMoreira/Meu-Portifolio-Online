/* Meta tags de SEO e de compartilhamento (Open Graph) e, se existirem, robots.txt e sitemap.xml. Lê os arquivos .html como texto (o <head> é estático, não depende
   de JavaScript) e confere a coerência entre eles. */
import { suite, test, assert } from "./harness.js";
import { CURRICULOS } from "../assets/js/config.js";

const PAGINAS = [{ slug: "index", arquivo: "index.html" }, ...CURRICULOS.map((c) => ({ slug: c.slug, arquivo: `${c.slug}.html` }))];

async function head(arquivo) {
  const resposta = await fetch(`../${arquivo}`);
  assert.ok(resposta.ok, `${arquivo} não carregou`);
  const doc = new DOMParser().parseFromString(await resposta.text(), "text/html");
  const meta = (chave, valor = "name") => doc.querySelector(`meta[${valor}="${chave}"]`)?.content ?? null;
  return { doc, meta, og: (k) => meta(`og:${k}`, "property") };
}

suite("meta tags");

for (const { slug, arquivo } of PAGINAS) {
  test(`${arquivo}: SEO básico (title, description, robots, theme-color, favicon)`, async () => {
    const { doc, meta } = await head(arquivo);
    const titulo = doc.title.trim();
    assert.ok(titulo.length >= 10 && titulo.length <= 70, `title com ${titulo.length} caracteres (ideal: até ~60–70)`);
    const descricao = meta("description");
    assert.ok(descricao && descricao.length >= 50 && descricao.length <= 200, `description com ${descricao?.length} caracteres`);
    assert.ok(doc.querySelector('meta[name="viewport"]'), "falta viewport");
    assert.equal(doc.documentElement.lang, "pt-BR");
    assert.ok(meta("author"), "falta author");
    assert.match(meta("robots"), /index/, "robots");
    assert.notMatch(meta("robots"), /noindex/, "a página não pode ser noindex");
    const cores = [...doc.querySelectorAll('meta[name="theme-color"]')];
    assert.equal(cores.length, 2, "theme-color para claro e escuro");
    assert.ok(cores.every((c) => /^#[0-9a-f]{6}$/i.test(c.content) && c.media), "theme-color com cor hex e media");
    assert.ok(doc.querySelector('link[rel="icon"]'), "falta favicon");
  });

  test(`${arquivo}: Open Graph completo e coerente com title/description`, async () => {
    const { doc, meta, og } = await head(arquivo);
    assert.equal(og("type"), "website");
    assert.equal(og("locale"), "pt_BR");
    assert.ok(og("site_name"));
    assert.equal(og("title"), doc.title.trim(), "og:title");
    assert.equal(og("description"), meta("description"), "og:description");
    assert.match(og("url") ?? "", /^https:\/\/.+\/$|^https:\/\/.+\.html$/, "og:url absoluta (https)");
    if (arquivo !== "index.html") assert.ok(og("url").endsWith(`/${arquivo}`), "og:url deve terminar no nome da página");
  });
}

test("todas as páginas usam o mesmo domínio/base e cada uma tem título, descrição e og:url próprios", async () => {
  const todos = await Promise.all(PAGINAS.map((p) => head(p.arquivo)));
  const base = (url) => url.replace(/(index\.html|[\w-]+\.html)$/, "");
  const bases = new Set(todos.map((p) => base(p.og("url"))));
  assert.equal(bases.size, 1, `bases diferentes: ${[...bases]}`);
  for (const campo of [(p) => p.doc.title, (p) => p.meta("description"), (p) => p.og("url")]) {
    const valores = todos.map(campo);
    assert.equal(new Set(valores).size, valores.length, `valores repetidos entre páginas: ${valores}`);
  }
});

test("o guia de componentes não é indexado nem seguido", async () => {
  const { meta } = await head("styleguide/index.html");
  assert.match(meta("robots"), /noindex/);
});

test("robots.txt e sitemap.xml (quando existem) bloqueiam styleguide/testes e listam exatamente as páginas", async () => {
  const resposta = await fetch("../robots.txt");
  if (!resposta.ok) return; // arquivos opcionais
  const robots = await resposta.text();
  assert.match(robots, /Disallow: \/styleguide\//);
  assert.match(robots, /Disallow: \/tests\//);
  const sitemapUrl = /^Sitemap: (\S+)$/m.exec(robots)?.[1];
  if (!sitemapUrl) return;
  const xml = new DOMParser().parseFromString(await (await fetch("../sitemap.xml")).text(), "application/xml");
  assert.equal(xml.querySelector("parsererror"), null, "sitemap.xml inválido");
  const locs = [...xml.querySelectorAll("loc")].map((l) => l.textContent).sort();
  const todos = await Promise.all(PAGINAS.map((p) => head(p.arquivo)));
  assert.deepEqual(locs, todos.map((p) => p.og("url")).sort(), "o sitemap deve listar exatamente os og:url");
});