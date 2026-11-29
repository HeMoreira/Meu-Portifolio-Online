/* Integridade estática: dados, referências entre arquivos e recursos que precisam existir.
   Aqui ficam os erros que NÃO derrubam o JavaScript, mas deixam o site quebrado em silêncio:
   id inexistente (o catálogo o ignora), imagem 404, import com caminho errado, página sem dados. */
import { suite, test, warn, assert, openSite } from "./harness.js";
import { CURRICULOS } from "../assets/js/config.js";
import { videoEmbed } from "../assets/js/core.js";
import { CATALOGO } from "../assets/data/projetos.js";
import { CATALOGO_CERTIFICACOES } from "../assets/data/certificacoes.js";
import { CATALOGO_COMPETENCIAS } from "../assets/data/competencias.js";
import inicio from "../assets/data/inicio.js";
import { PERFIL, contatos } from "../assets/data/perfil.js";

const SLUGS = CURRICULOS.map((c) => c.slug);
const url = (path) => new URL(`../${path}`, import.meta.url).href;
const isAbsolute = (src) => /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(src);

async function exists(path) {
  const response = await fetch(url(path), { cache: "no-store" });
  return response.ok;
}

async function text(path) {
  const response = await fetch(url(path), { cache: "no-store" });
  assert.ok(response.ok, `${path} não existe (HTTP ${response.status})`);
  return response.text();
}

/** Garante que cada arquivo exista e junta TODAS as ausências em uma única mensagem. */
async function assertFiles(paths, label) {
  const missing = [];
  for (const path of new Set(paths)) if (!(await exists(path))) missing.push(path);
  assert.deepEqual(missing, [], `${label}: arquivos ausentes`);
}

const image = (src) => (src && !isAbsolute(src) ? [`assets/images/${src}`] : []);

/** Strings entre aspas do primeiro grupo de cada correspondência (ids escritos nos currículos). */
function idsEscritos(source, pattern) {
  return [...source.matchAll(pattern)].flatMap((match) => [...match[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]));
}

const dadosDe = async (slug) => (await import(`../assets/data/curriculos/${slug}.js`)).default;

suite("integridade: catálogos");

test("projetos: campos obrigatórios, 4 métricas de 0–100, vídeos válidos e imagens existentes", async () => {
  const problemas = [];
  const arquivos = [];
  for (const [id, item] of Object.entries(CATALOGO)) {
    if (!/^[a-z0-9.-]+$/.test(id)) problemas.push(`${id}: id só pode ter a-z, 0-9, ponto e hífen (vira âncora #projeto-{id})`);
    if (!item.titulo || !item.descricao) problemas.push(`${id}: faltam titulo/descricao`);
    if (item.tipo && !["projeto", "experiencia"].includes(item.tipo)) problemas.push(`${id}: tipo inválido "${item.tipo}"`);
    if (item.metricas?.length !== 4) problemas.push(`${id}: precisa de exatamente 4 métricas`);
    for (const m of item.metricas ?? []) {
      if (!m.rotulo || !(m.valor >= 0 && m.valor <= 100)) problemas.push(`${id}: métrica inválida ${JSON.stringify(m)}`);
    }
    if (item.repositorio && !/^https:\/\//.test(item.repositorio)) problemas.push(`${id}: repositório deve ser https`);
    if (item.media?.tipo === "imagem") arquivos.push(...image(item.media.src));
    else if (item.media?.tipo === "video" && !videoEmbed(item.media.src)) problemas.push(`${id}: link de vídeo inválido`);
    else if (item.media && !["imagem", "video"].includes(item.media.tipo)) problemas.push(`${id}: media.tipo inválido`);
  }
  assert.deepEqual(problemas, [], "catálogo de projetos:");
  await assertFiles(arquivos, "imagens de projetos");
});

test("certificações: campos obrigatórios e imagens existentes", async () => {
  const problemas = [];
  for (const [id, item] of Object.entries(CATALOGO_CERTIFICACOES)) {
    if (!item.titulo || !item.imagem) problemas.push(`${id}: faltam titulo/imagem`);
    if (item.credencial?.url && !/^https:\/\//.test(item.credencial.url)) problemas.push(`${id}: credencial.url deve ser https`);
    if (item.emissao && !/^\d{4}-\d{2}(-\d{2})?$/.test(item.emissao)) problemas.push(`${id}: emissao fora do formato AAAA-MM[-DD]`);
    if (item.expiracao && !/^(nunca|\d{4}-\d{2}(-\d{2})?)$/.test(item.expiracao)) problemas.push(`${id}: expiracao inválida`);
  }
  assert.deepEqual(problemas, [], "catálogo de certificações:");
  await assertFiles(Object.values(CATALOGO_CERTIFICACOES).flatMap((c) => image(c.imagem)), "imagens de certificações");
});

test("competências: campos obrigatórios, tipo de relação válido e imagens existentes", async () => {
  const problemas = [];
  for (const [id, item] of Object.entries(CATALOGO_COMPETENCIAS)) {
    if (!item.titulo || !item.descricao || !item.imagem) problemas.push(`${id}: faltam titulo/descricao/imagem`);
    if (item.relacao && !["projeto", "experiencia", "certificacao"].includes(item.relacao.tipo)) problemas.push(`${id}: relacao.tipo inválido`);
  }
  assert.deepEqual(problemas, [], "catálogo de competências:");
  await assertFiles(Object.values(CATALOGO_COMPETENCIAS).flatMap((c) => image(c.imagem)), "imagens de competências");
});

warn("competências: relações que apontam para ids inexistentes viram botão \"Indisponível\" (conteúdo pendente)", () => {
  const pendentes = [];
  for (const [id, { relacao }] of Object.entries(CATALOGO_COMPETENCIAS)) {
    const catalogo = relacao?.tipo === "certificacao" ? CATALOGO_CERTIFICACOES : CATALOGO;
    if (relacao && !(relacao.id in catalogo)) pendentes.push(`${id} → ${relacao.tipo} "${relacao.id}"`);
  }
  assert.deepEqual(pendentes, [], "relações sem destino no catálogo:");
});

warn("conteúdo pendente: marcadores [Exemplo]/[Seu Nome] e links de vídeo COLE_O_ID nos dados", async () => {
  const arquivos = [
    "assets/data/inicio.js", "assets/data/perfil.js", "assets/data/projetos.js",
    "assets/data/certificacoes.js", "assets/data/competencias.js",
    ...SLUGS.map((s) => `assets/data/curriculos/${s}.js`),
  ];
  const pendentes = [];
  for (const arquivo of arquivos) {
    const achados = (await text(arquivo)).match(/\[Exemplo\]|\[Seu Nome\]|COLE_O_ID[A-Za-z]*/g) ?? [];
    if (achados.length) pendentes.push(`${arquivo}: ${[...new Set(achados)].join(", ")}`);
  }
  assert.deepEqual(pendentes, [], "marcadores a substituir:");
});

test("perfil e contatos: só https:// ou mailto:, ou nulos (botão desabilitado)", async () => {
  for (const chave of ["email", "linkedin", "github"]) {
    const [contato] = contatos(chave);
    assert.ok(contato?.rotulo, `contato ${chave} sem rótulo`);
    assert.ok(contato.href === null || /^(https:\/\/|mailto:)/.test(contato.href), `${chave}: href inseguro "${contato.href}"`);
  }
  await assertFiles(image(PERFIL.foto.src), "foto de perfil");
});

suite("integridade: currículos");

test("todo currículo tem página, dados e cor próprios", async () => {
  const accents = await text("assets/css/accents.css");
  for (const slug of SLUGS) {
    const html = await text(`${slug}.html`);
    assert.match(html, new RegExp(`<html[^>]*data-accent="${slug}"`), `${slug}.html: <html data-accent> diferente do slug`);
    assert.match(html, new RegExp(`<body[^>]*data-curriculo="${slug}"`), `${slug}.html: <body data-curriculo> diferente do slug`);
    assert.match(html, /<title>[^<]+<\/title>/, `${slug}.html sem <title>`);
    assert.match(html, /assets\/js\/resume-page\.js/, `${slug}.html não carrega resume-page.js`);
    assert.match(accents, new RegExp(`data-accent="${slug}"`), `accents.css sem a identidade "${slug}"`);

    const dados = await dadosDe(slug);
    for (const secao of ["perfil", "sobre", "competencias", "projetos", "certificacoes"]) {
      assert.ok(dados[secao], `${slug}: falta a seção "${secao}"`);
    }
    assert.ok(dados.perfil.nome && dados.perfil.funcao, `${slug}: perfil sem nome/funcao`);
    assert.ok(dados.sobre.paragrafos?.length > 0, `${slug}: sobre sem parágrafos`);
    assert.ok(dados.competencias.itens.length > 0, `${slug}: sem competências`);
    assert.ok(dados.certificacoes.itens.length > 0, `${slug}: sem certificações`);
    const anos = dados.projetos.anos.map((a) => a.ano);
    assert.deepEqual(anos, [...anos].sort((a, b) => a - b), `${slug}: anos fora de ordem`);
    assert.ok(dados.projetos.anos.some((a) => a.itens.length), `${slug}: nenhum projeto em nenhum ano`);
  }
  assert.match(await text("assets/css/accents.css"), /data-accent="inicio"/, "accents.css sem a identidade da home");
});

test("todo id escrito em um currículo existe no catálogo (ids inexistentes são ignorados em silêncio)", async () => {
  const problemas = [];
  for (const slug of SLUGS) {
    const fonte = await text(`assets/data/curriculos/${slug}.js`);
    const conferir = (ids, catalogo, nome) => {
      for (const id of ids) if (!(id in catalogo)) problemas.push(`${slug}: ${nome} "${id}" não existe`);
    };
    conferir(idsEscritos(fonte, /itens:\s*\[([^\]]*)\]/g), CATALOGO, "projeto");
    conferir(idsEscritos(fonte, /criarCompetencias\(\s*\[([^\]]*)\]/g), CATALOGO_COMPETENCIAS, "competência");
    conferir(idsEscritos(fonte, /criarCertificacoes\(\s*\[([^\]]*)\]/g), CATALOGO_CERTIFICACOES, "certificação");

    const dados = await dadosDe(slug);
    const escritosProjetos = idsEscritos(fonte, /itens:\s*\[([^\]]*)\]/g).length;
    const resolvidos = dados.projetos.anos.reduce((n, a) => n + a.itens.length, 0);
    assert.equal(resolvidos, escritosProjetos, `${slug}: a quantidade de projetos resolvidos difere da escrita:`);
  }
  assert.deepEqual(problemas, [], "ids inexistentes:");
});

test("links dos currículos são seguros e as imagens de ano e de perfil existem", async () => {
  const arquivos = [];
  for (const slug of SLUGS) {
    const dados = await dadosDe(slug);
    for (const link of dados.sobre.links ?? []) {
      assert.ok(link.rotulo, `${slug}: link sem rótulo`);
      assert.ok(!link.href || /^(https:\/\/|mailto:)/.test(link.href), `${slug}: link inseguro "${link.href}"`);
    }
    arquivos.push(...image(dados.perfil.foto?.src));
    for (const ano of dados.projetos.anos) arquivos.push(...image(ano.imagem));
  }
  await assertFiles(arquivos, "imagens dos currículos");
});

suite("integridade: página inicial");

test("a home lista exatamente os currículos existentes, cada um com mídia", async () => {
  const slugs = inicio.curriculos.map((c) => c.slug);
  assert.deepEqual([...slugs].sort(), [...SLUGS].sort(), "inicio.js e config.js divergem:");
  const arquivos = image(inicio.perfil.foto?.src);
  for (const area of inicio.curriculos) {
    assert.ok(area.titulo && area.texto, `${area.slug}: área sem titulo/texto`);
    const { midia } = area;
    if (midia.tipo === "video") arquivos.push(...(isAbsolute(midia.src) ? [] : [`assets/videos/${midia.src}`]));
    else arquivos.push(...image(midia.src));
    if (midia.poster) arquivos.push(...image(midia.poster));
  }
  await assertFiles(arquivos, "mídias da home");
  const html = await text("index.html");
  assert.match(html, /<html[^>]*data-accent="inicio"/);
  assert.match(html, /assets\/js\/home-page\.js/);
});

suite("integridade: recursos do site");

test("as páginas linkam CSS, tema, favicon e script de entrada que existem", async () => {
  for (const pagina of ["index.html", "styleguide/index.html", ...SLUGS.map((s) => `${s}.html`)]) {
    const html = await text(pagina);
    const base = pagina.startsWith("styleguide/") ? "styleguide/" : "";
    const refs = [...html.matchAll(/(?:href|src)="([^"#]+)"/g)].map((m) => m[1]).filter((r) => !isAbsolute(r));
    assert.ok(refs.some((r) => r.endsWith("main.css")), `${pagina}: não linka main.css`);
    assert.ok(refs.some((r) => r.endsWith("theme.js")), `${pagina}: não linka theme.js`);
    await assertFiles(refs.map((ref) => new URL(ref, url(base)).href.replace(url(""), "")), `${pagina}: referências`);
  }
});

test("main.css importa só arquivos que existem e todos os componentes estão importados", async () => {
  const main = await text("assets/css/main.css");
  const imports = [...main.matchAll(/@import url\("([^"]+)"\)/g)].map((m) => m[1]);
  assert.ok(imports.length >= 10, "main.css deveria importar a fundação e os componentes");
  await assertFiles(imports.map((i) => `assets/css/${i}`), "imports do main.css");
});

test("todo import estático ou dinâmico de JavaScript resolve (grafo a partir dos pontos de entrada)", async () => {
  const entradas = [
    "assets/js/home-page.js", "assets/js/resume-page.js", "assets/js/game/index.js",
    "assets/js/easter-egg/index.js", "assets/js/easter-egg/secret-mode.js", "assets/js/game/loader.js",
    "styleguide/styleguide.js",
  ];
  const visitados = new Set();
  const quebrados = [];
  const fila = entradas.map((e) => url(e));
  while (fila.length) {
    const atual = fila.pop();
    if (visitados.has(atual)) continue;
    visitados.add(atual);
    const resposta = await fetch(atual, { cache: "no-store" });
    if (!resposta.ok) {
      quebrados.push(atual.replace(url(""), ""));
      continue;
    }
    const codigo = await resposta.text();
    const especificadores = [...codigo.matchAll(/(?:from\s+|import\s*\(\s*|^import\s+)["'](\.{1,2}\/[^"']+)["']/gm)].map((m) => m[1]);
    for (const especificador of especificadores) fila.push(new URL(especificador, atual).href);
  }
  assert.deepEqual(quebrados, [], "imports quebrados:");
  for (const esperado of ["components/modal.js", "easter-egg/transition.js", "game/match.js", "game/world/svg/orb.js"]) {
    assert.ok(visitados.has(url(`assets/js/${esperado}`)), `o grafo não alcançou ${esperado}: o regex de imports parou de funcionar?`);
  }
});

test("resume-page.js valida o slug antes de importar os dados (sem caminhos arbitrários)", async () => {
  const origem = await text("assets/js/resume-page.js");
  assert.match(origem, /SLUG_PATTERN\s*=\s*\/\^\[a-z0-9-\]\+\$\//, "resume-page.js deve validar o slug antes do import()");
});

test("recursos do modo secreto (estilos, fontes, spritesheets) existem", async () => {
  const { MANIFEST } = await import("../assets/js/game/loader.js");
  await assertFiles(MANIFEST.styles.map((s) => `assets/${s}`), "estilos do jogo");
  await assertFiles(MANIFEST.images.map((i) => `assets/${i}`), "spritesheets");
  await assertFiles(["assets/fonts/press-start-2p-latin-400.woff2", "assets/fonts/PRESS-START-2P-OFL.txt"], "fonte pixel");
  const css = await text("assets/css/components/easter-egg.css");
  assert.match(css, /font-family:\s*"Press Start 2P"/, "easter-egg.css deve declarar a fonte pixel");
  const { SPRITESHEET, ENEMY_SHEET, ENEMIES } = await import("../assets/js/game/config.js");
  assert.ok(SPRITESHEET.frame > 0 && ENEMY_SHEET.frame > 0 && ENEMIES.sheets.length === 2, "configuração dos sprites incoerente");
});

suite("integridade: contraste das cores de destaque");

const luminance = (rgb) => {
  const [r, g, b] = rgb.match(/\d+(\.\d+)?/g).slice(0, 3).map((v) => {
    const c = Number(v) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test("texto sobre --accent-fill e --accent-detail sobre os fundos ≥ 4,5:1, nos dois temas, em todas as identidades", async () => {
  const paginas = ["index.html", ...SLUGS.map((s) => `${s}.html`)];
  const falhas = [];
  for (const pagina of paginas) {
    const pg = await openSite(`../${pagina}`);
    const cor = (valor) => {
      const sonda = pg.doc.createElement("i");
      sonda.style.color = valor;
      pg.doc.body.append(sonda);
      const resolvida = pg.win.getComputedStyle(sonda).color;
      sonda.remove();
      return resolvida;
    };
    for (const tema of ["light", "dark"]) {
      pg.win.PortfolioTheme.set(tema);
      const fill = cor("var(--accent-fill)");
      const detail = cor("var(--accent-detail)");
      const pares = [
        ["--on-accent-fill sobre --accent-fill", cor("var(--on-accent-fill)"), fill],
        ["--accent-detail sobre --bg", detail, cor("var(--bg)")],
        ["--accent-detail sobre --surface", detail, cor("var(--surface)")],
        ["--accent-detail sobre --surface-2", detail, cor("var(--surface-2)")],
      ];
      for (const [nome, a, b] of pares) {
        const razao = contraste(a, b);
        if (razao < 4.5) falhas.push(`${pagina} (${tema}) ${nome}: ${razao.toFixed(2)}:1`);
      }
    }
    pg.win.localStorage.removeItem("portfolio-theme");
    pg.close();
  }
  assert.deepEqual(falhas, [], "contraste insuficiente:");
});
