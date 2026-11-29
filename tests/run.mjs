#!/usr/bin/env node
/* Executa tests/index.html em um Chromium headless e termina com código ≠ 0 se algo falhar.

     npm install                      (uma vez: instala o Playwright, só para os testes)
     npx playwright install chromium  (uma vez: baixa o navegador)
     npm test                         todos os testes
     npm test -- --grep "reinício"    só os testes cujo nome contém o texto

   O site não tem dependências: o servidor estático abaixo usa só o módulo http do Node.
   Sem Playwright, sirva a raiz (python3 -m http.server 8000) e abra /tests/ no navegador. */
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const grepIndex = process.argv.indexOf("--grep");
const grep = grepIndex > 0 ? process.argv[grepIndex + 1] : "";

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".woff2": "font/woff2", ".json": "application/json",
};

const server = http.createServer(async (req, res) => {
  try {
    let file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (!file.startsWith(root)) throw new Error("fora da raiz");
    if ((await stat(file)).isDirectory()) file = path.join(file, "index.html");
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream", "cache-control": "no-store" });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end("não encontrado");
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const url = `http://127.0.0.1:${server.address().port}/tests/index.html${grep ? `?grep=${encodeURIComponent(grep)}` : ""}`;

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.error("Playwright não encontrado. Rode `npm install` e `npx playwright install chromium`,\nou abra /tests/ em um servidor estático.");
  server.close();
  process.exit(2);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
page.on("console", (message) => {
  const text = message.text();
  if (/^(PASS|FAIL|WARN)/.test(text)) console.log(text);
});
// Um arquivo de teste que não carrega (import quebrado, erro de sintaxe) impede window.__TEST_RESULTS__
// de existir: sem esta corrida, a execução ficaria parada até o tempo limite.
const loadError = new Promise((resolve) => {
  page.on("pageerror", (error) => {
    console.error("erro na página de testes:", error.message);
    resolve(error.message);
  });
});
await page.goto(url);
const outcome = await Promise.race([
  page.waitForFunction(() => window.__TEST_RESULTS__?.done, null, { timeout: 15 * 60 * 1000 }).then(() => "done"),
  loadError.then(() => "error"),
]);
if (outcome === "error") {
  await browser.close();
  server.close();
  console.error("\nA página de testes quebrou antes de terminar (veja o erro acima).");
  process.exit(1);
}
const { total, failed, warnings } = await page.evaluate(() => window.__TEST_RESULTS__);
await browser.close();
server.close();
if (total === 0) {
  console.error(`\nNenhum teste executado${grep ? ` para --grep "${grep}"` : ""}.`);
  process.exit(1);
}
const note = warnings ? ` (${warnings} aviso${warnings > 1 ? "s" : ""} de conteúdo pendente: veja as linhas WARN)` : "";
console.log((failed ? `\n${failed} de ${total} testes FALHARAM` : `\nTodos os ${total} testes passaram`) + note);
process.exit(failed ? 1 : 0);
