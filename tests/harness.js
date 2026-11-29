/* ==========================================================================
   harness.js — mini framework de testes SEM dependências (roda no navegador) +
   ajudas para dirigir a página inicial real dentro de um <iframe>.

   Cada teste E2E abre uma página NOVA em um iframe (../index.html): o estado de módulo
   (ex.: a sessão do modo secreto) nunca vaza de um teste para o outro, e o iframe pode
   ser redimensionado para simular a tela encolhendo (≤ 1024px).

   Os tempos de animação são acelerados mudando os objetos exportados por easter-egg/config.js
   (são os MESMOS objetos que o site usa: o import dinâmico do iframe devolve a mesma instância).

   openPage() dirige a home (com atalhos do easter egg); openSite() abre QUALQUER página do site.
   ========================================================================== */

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* ---------------------------------------------------------------- asserções */
export class AssertionError extends Error {}

export const assert = {
  ok(value, message = "esperava um valor verdadeiro") {
    if (!value) throw new AssertionError(message);
  },
  equal(actual, expected, message = "") {
    if (!Object.is(actual, expected)) {
      throw new AssertionError(`${message} esperado ${JSON.stringify(expected)}, recebido ${JSON.stringify(actual)}`.trim());
    }
  },
  deepEqual(actual, expected, message = "") {
    const a = JSON.stringify(actual);
    const b = JSON.stringify(expected);
    if (a !== b) throw new AssertionError(`${message} esperado ${b}, recebido ${a}`.trim());
  },
  near(actual, expected, tolerance, message = "") {
    if (!(Math.abs(actual - expected) <= tolerance)) {
      throw new AssertionError(`${message} esperado ${expected} ±${tolerance}, recebido ${actual}`.trim());
    }
  },
  match(text, regex, message = "") {
    if (!regex.test(String(text))) throw new AssertionError(`${message} "${text}" não casa com ${regex}`.trim());
  },
  notMatch(text, regex, message = "") {
    if (regex.test(String(text))) throw new AssertionError(`${message} "${text}" não deveria casar com ${regex}`.trim());
  },
};

/** Espera `fn()` devolver algo verdadeiro (devolve o valor). Falha com `label` no tempo limite. */
export async function waitFor(fn, { timeout = 8000, interval = 16, label = "condição" } = {}) {
  const start = performance.now();
  let last;
  for (;;) {
    try {
      last = await fn();
      if (last) return last;
    } catch {
      /* ainda não pronto */
    }
    if (performance.now() - start > timeout) throw new AssertionError(`tempo esgotado esperando: ${label}`);
    await sleep(interval);
  }
}

/* ---------------------------------------------------------------- registro/execução */
const registry = [];
let suiteName = "";

export function suite(name) {
  suiteName = name;
}

/** @param {string} name @param {() => Promise<void>|void} fn */
export function test(name, fn, { timeout = 25000, warning = false } = {}) {
  registry.push({ name: suiteName ? `${suiteName} › ${name}` : name, fn, timeout, warning });
}

/**
 * Como test(), mas uma falha vira AVISO e não reprova a execução. Para conteúdo pendente que o
 * site já trata com elegância (ex.: botão "Indisponível"), mas que alguém precisa ver.
 */
export function warn(name, fn, options = {}) {
  test(name, fn, { ...options, warning: true });
}

const openPages = new Set();

export async function runAll({ grep = "", onResult = () => {} } = {}) {
  const results = [];
  for (const t of registry) {
    if (grep && !t.name.toLowerCase().includes(grep.toLowerCase())) continue;
    const started = performance.now();
    let error = null;
    try {
      await Promise.race([
        Promise.resolve().then(t.fn),
        sleep(t.timeout).then(() => {
          throw new AssertionError(`tempo limite do teste (${t.timeout} ms)`);
        }),
      ]);
    } catch (e) {
      error = e;
    }
    for (const page of [...openPages]) page.close(); // nenhum iframe sobrevive ao teste
    const warning = Boolean(error && t.warning);
    const result = {
      name: t.name, ok: !error || warning, warning, ms: Math.round(performance.now() - started),
      error: error ? String(error.stack || error) : null,
    };
    results.push(result);
    onResult(result);
  }
  return results;
}

/* ---------------------------------------------------------------- páginas (iframe) */
/** URL absoluta de um módulo do site (o import() de eval resolve relativo à página que chama, não ao iframe). */
const siteModule = (path) => new URL(`../assets/js/${path}`, location.href).href;

/**
 * Abre ../index.html em um iframe renderizado (rAF precisa rodar) e devolve um "driver".
 * @param {{width?: number, height?: number}} [options]
 */
export async function openPage({ width = 1280, height = 800 } = {}) {
  const frame = document.createElement("iframe");
  Object.assign(frame.style, {
    position: "fixed", left: "0", top: "0", width: `${width}px`, height: `${height}px`,
    border: "0", opacity: "0.01", pointerEvents: "none", zIndex: "-1",
  });
  frame.src = "../index.html";
  document.body.append(frame);
  await new Promise((resolve, reject) => {
    frame.addEventListener("load", resolve, { once: true });
    setTimeout(() => reject(new AssertionError("a página não carregou")), 10000);
  });
  const win = frame.contentWindow;
  const doc = frame.contentDocument;

  const errors = [];
  win.addEventListener("error", (e) => errors.push(`error: ${e.message}`));
  win.addEventListener("unhandledrejection", (e) => errors.push(`rejection: ${e.reason?.message ?? e.reason}`));
  const originalConsoleError = win.console.error.bind(win.console);
  win.console.error = (...args) => {
    errors.push(`console.error: ${args.map(String).join(" ")}`);
    originalConsoleError(...args);
  };

  await waitFor(() => doc.querySelector(".egg"), { label: "o .egg ser montado" });
  await sleep(60); // initEasterEggs roda logo após a montagem

  const q = (selector) => doc.querySelector(selector);
  const qa = (selector) => [...doc.querySelectorAll(selector)];
  const egg = q(".egg");
  const events = []; // todos os eventos egg:* em ordem
  for (const name of ["egg:statechange", "egg:sequence", "egg:secret-entering", "egg:secret-activated", "egg:secret-deactivated"]) {
    egg.addEventListener(name, (event) => events.push({ name, detail: event.detail }));
  }

  // registra a sequência de valores de <html data-secret-mode>
  const secretModes = [];
  new win.MutationObserver(() => {
    const value = doc.documentElement.dataset.secretMode ?? null;
    if (secretModes.at(-1) !== value) secretModes.push(value);
  }).observe(doc.documentElement, { attributes: true, attributeFilter: ["data-secret-mode"] });

  let configModule;
  const page = {
    frame, win, doc, egg, errors, events, secretModes, q, qa,
    game: null,
    get state() {
      return egg.dataset.eggState;
    },
    get mode() {
      return doc.documentElement.dataset.secretMode ?? null;
    },
    close() {
      frame.remove();
      openPages.delete(page);
    },

    /** Importa, DENTRO do iframe, um módulo do site (mesma instância que a página usa). */
    importModule: (path) => win.eval(`import("${siteModule(path)}")`),

    async config() {
      configModule ??= await page.importModule("easter-egg/config.js");
      return configModule;
    },

    /** Acelera animações/transições (o conteúdo do jogo não muda). */
    async fast() {
      const c = await page.config();
      c.NUDGE.duration = 40;
      Object.assign(c.SECRET_TRANSITION, {
        feedbackMs: 120,
        pulses: [70, 70],
        third: { expandMs: 90, retractMs: 90 },
        exit: { expandMs: 70, retractMs: 70 },
        reducedFadeMs: 40,
        reducedFeedbackMs: 60,
      });
      return c;
    },

    async resize(newWidth) {
      frame.style.width = `${newWidth}px`;
      await sleep(150);
    },

    /** Dispara uma tecla no elemento focado (ou no body). */
    key(key, { type = "keydown", target = doc.activeElement ?? doc.body } = {}) {
      const event = new win.KeyboardEvent(type, { key, bubbles: true, cancelable: true });
      (target ?? doc.body).dispatchEvent(event);
      return event;
    },
    async tap(key) {
      page.key(key);
      page.key(key, { type: "keyup" });
      await sleep(20);
    },

    arrow: (dir) => q(`[data-egg-dir="${dir}"]`),
    pad: () => q("[data-egg-pad]"),
    input: () => q(".egg__input"),

    /** Clica numa seta e espera a animação/trava terminar. */
    async pressArrow(dir) {
      page.arrow(dir).click();
      await waitFor(() => !page.pad().dataset.busy, { label: `fim da animação da seta ${dir}` });
    },

    async activate() {
      q(".egg__trigger").click();
      await waitFor(() => page.state === "active", { label: "estado active" });
    },

    async openCode(sequence = ["up", "up", "down", "down", "left", "right", "left", "right"]) {
      await page.activate();
      for (const dir of sequence) await page.pressArrow(dir);
      await waitFor(() => page.state === "code", { label: "estado code" });
    },

    type(text) {
      const input = page.input();
      input.value = text;
      input.dispatchEvent(new win.Event("input", { bubbles: true }));
    },

    /** Caminho completo pela interface até o modo secreto ficar ATIVO ("on"). */
    async enterSecret({ code = "ba" } = {}) {
      await page.fast();
      egg.addEventListener("egg:secret-activated", (event) => (page.game = event.detail.game));
      await page.openCode();
      page.type(code);
      await waitFor(() => page.mode === "on" && page.game, { timeout: 15000, label: "modo secreto ativo" });
      await waitFor(() => !q(".pulse-layer"), { label: "fim da transição de entrada" });
      return page.game;
    },

    /** INTRO → PLAYING pela tecla Enter. */
    async startMatch() {
      await page.tap("Enter");
      await waitFor(() => page.game.state.get().phase === "playing", { timeout: 8000, label: "fase playing" });
    },

    /** Passa pela transição e confirma que a página voltou ao normal. */
    async waitNormal({ state = "idle" } = {}) {
      await waitFor(() => page.mode === null && !q(".pulse-layer") && page.state === state, {
        timeout: 15000,
        label: `página normal (egg em ${state})`,
      });
    },
  };

  openPages.add(page);
  return page;
}

/**
 * Abre qualquer página do site (ex.: "../suporte-de-ti.html") em um iframe e espera `ready`
 * (seletor que só existe depois da montagem). Devolve um driver enxuto, sem o easter egg.
 * Erros lançados DEPOIS do carregamento ficam em `errors`; falhas de montagem aparecem como
 * a mensagem [role="alert"] das páginas de currículo ou como timeout de `ready`.
 * @param {string} path
 * @param {{width?: number, height?: number, ready?: string}} [options]
 */
export async function openSite(path, { width = 1280, height = 900, ready = "main#conteudo" } = {}) {
  const frame = document.createElement("iframe");
  Object.assign(frame.style, {
    position: "fixed", left: "0", top: "0", width: `${width}px`, height: `${height}px`,
    border: "0", opacity: "0.01", pointerEvents: "none", zIndex: "-1",
  });
  frame.src = path;
  document.body.append(frame);
  await new Promise((resolve, reject) => {
    frame.addEventListener("load", resolve, { once: true });
    setTimeout(() => reject(new AssertionError(`a página ${path} não carregou`)), 10000);
  });
  const win = frame.contentWindow;
  const doc = frame.contentDocument;

  const errors = [];
  win.addEventListener("error", (e) => errors.push(`error: ${e.message}`));
  win.addEventListener("unhandledrejection", (e) => errors.push(`rejection: ${e.reason?.message ?? e.reason}`));
  const originalConsoleError = win.console.error.bind(win.console);
  win.console.error = (...args) => {
    errors.push(`console.error: ${args.map(String).join(" ")}`);
    originalConsoleError(...args);
  };

  await waitFor(() => doc.querySelector(ready), { label: `${ready} existir em ${path}` });
  await sleep(50);

  const site = {
    frame, win, doc, errors,
    q: (selector) => doc.querySelector(selector),
    qa: (selector) => [...doc.querySelectorAll(selector)],
    async resize(newWidth) {
      frame.style.width = `${newWidth}px`;
      await sleep(150);
    },
    close() {
      frame.remove();
      openPages.delete(site);
    },
  };
  openPages.add(site);
  return site;
}

/** Tudo o que o modo secreto cria ou altera precisa ter sumido. */
export function assertPageClean(page, { egg = "idle" } = {}) {
  const { doc, q, qa } = page;
  const leftovers = ".game-hud, .game-lives, .game-world, .game-enemies, .game-end, .game-popup, .game-fx, .pulse-layer, .block-flash, .game-intro";
  assert.equal(qa(leftovers).length, 0, "elementos do jogo sobraram:");
  assert.equal(qa("link[data-game-style]").length, 0, "estilos do jogo sobraram:");
  assert.equal(doc.documentElement.dataset.secretMode, undefined, "data-secret-mode sobrou");
  assert.equal(doc.documentElement.dataset.gamePhase, undefined, "data-game-phase sobrou");
  assert.ok(!doc.documentElement.classList.contains("is-secret-transition"), "html.is-secret-transition sobrou");
  assert.equal(qa("[inert]").length, 0, "elementos ficaram inertes");
  assert.equal(qa("[data-media-role]").length, 0, "data-media-role sobrou");
  assert.equal(qa(".block-art").length, 0, "as artes dos blocos sobraram");
  assert.ok(q(".egg__img"), "a foto original não foi devolvida");
  assert.equal(qa('a[aria-disabled="true"]').length, 0, "links continuam travados");
  if (egg) assert.equal(page.state, egg, "estado do egg:");
}

/** Erros inesperados (ignora os `allowed`, p.ex. falha de carga provocada de propósito). */
export function assertNoErrors(page, allowed = []) {
  const unexpected = page.errors.filter((message) => !allowed.some((a) => message.includes(a)));
  assert.equal(unexpected.length, 0, `erros na página: ${unexpected.join(" | ")}`);
}
