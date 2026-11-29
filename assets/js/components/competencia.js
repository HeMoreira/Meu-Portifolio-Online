/* Competências: grid de cards viráveis, revelados aos poucos.
   Cada card tem duas faces: frente (imagem, título, "Ver detalhes", link) e verso (texto, "Voltar", link).
   O grid mostra 4 cards em tela de 1 coluna, ou 2 fileiras nas demais, e "Ver mais competências"
   revela o mesmo tanto de novo até acabarem. */
import { h, assetUrl, anchorId, srOnly } from "../core.js";
import { icon } from "../icons.js";

const ACTION_LABEL = { projeto: "Ver projeto", experiencia: "Ver experiência", certificacao: "Ver certificação" };
const FLIP_MS = 160;
const PERSPECTIVE = "perspective(900px)";
const ROWS_PER_STEP = 2;
const CARDS_PER_STEP_SINGLE_COLUMN = 4;

/** Vira o card: gira até ficar de lado, troca a face (a altura muda aqui, sem ser vista) e termina de girar. */
async function flip(card) {
  if (card.dataset.flipping) return;
  const next = card.dataset.virado !== "true";
  const swap = () => {
    card.dataset.virado = String(next);
    card.querySelector(next ? ".competencia__voltar" : ".competencia__virar")?.focus({ preventScroll: true });
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return swap();

  card.dataset.flipping = "true";
  try {
    await card.animate(
      [{ transform: `${PERSPECTIVE} rotateY(0deg)` }, { transform: `${PERSPECTIVE} rotateY(90deg)` }],
      { duration: FLIP_MS, easing: "ease-in" },
    ).finished;
    swap();
    await card.animate(
      [{ transform: `${PERSPECTIVE} rotateY(-90deg)` }, { transform: `${PERSPECTIVE} rotateY(0deg)` }],
      { duration: FLIP_MS, easing: "ease-out" },
    ).finished;
  } catch {
    /* animação cancelada (card removido da página no meio do giro) */
  } finally {
    delete card.dataset.flipping;
  }
}

/**
 * @param {{
 *   titulo: string, descricao: string, imagem: string, imagemAlt?: string,
 *   relacao?: {tipo: "projeto"|"experiencia"|"certificacao", id: string}
 * }} item
 * @param {Set<string>} [destinos] ids de âncora realmente existentes na página.
 *   Se informado, uma relação que aponte para fora dele vira botão indisponível
 *   (nunca um link quebrado).
 */
export function createCompetencia(item, destinos) {
  const { relacao } = item;
  const target = relacao ? anchorId(relacao.tipo, relacao.id) : null;
  const valid = target && (!destinos || destinos.has(target));

  if (relacao && !valid) console.warn(`Competência "${item.titulo}": destino #${target} não existe.`);

  /** O botão de link existe nas duas faces; só uma delas está visível por vez. */
  const createAction = () =>
    valid
      ? h(
          "a",
          { class: "btn btn--neutral btn--sm", href: `#${target}` },
          icon("link"),
          ACTION_LABEL[relacao.tipo] ?? ACTION_LABEL.projeto,
          srOnly(` relacionado a ${item.titulo}`),
        )
      : h(
          "button",
          { class: "btn btn--neutral btn--sm", type: "button", disabled: true },
          icon("link"),
          "Indisponível",
          srOnly(`: ainda não há projeto ou certificado relacionado a ${item.titulo}`),
        );

  const card = h(
    "article",
    { class: "card competencia", "data-virado": "false" },
    h(
      "div",
      { class: "competencia__face competencia__frente" },
      h("img", {
        class: "avatar",
        src: assetUrl("images", item.imagem),
        alt: item.imagemAlt ?? "", // decorativa por padrão: o título já descreve
        width: 104,
        height: 104,
        loading: "lazy",
        decoding: "async",
      }),
      h("h3", {}, item.titulo),
      h(
        "button",
        { class: "btn-text competencia__virar", type: "button", onclick: () => flip(card) },
        "Ver detalhes",
        icon("flip"),
        srOnly(` de ${item.titulo}`),
      ),
      createAction(),
    ),
    h(
      "div",
      { class: "competencia__face competencia__verso" },
      h("h3", { class: "visually-hidden" }, item.titulo),
      h("p", { class: "competencia__desc" }, item.descricao),
      h(
        "div",
        { class: "competencia__acoes" },
        h(
          "button",
          { class: "btn-text competencia__voltar", type: "button", onclick: () => flip(card) },
          icon("prev"),
          "Voltar",
          srOnly(` ao resumo de ${item.titulo}`),
        ),
        createAction(),
      ),
    ),
  );
  return card;
}

export function createCompetenciasGrid(itens = [], destinos) {
  const lista = h(
    "ul",
    { class: "grid grid--cards", role: "list" },
    ...itens.map((item) => h("li", {}, createCompetencia(item, destinos))),
  );
  const items = [...lista.children];
  const more = h("button", { class: "btn btn--outline", type: "button" }, "Ver mais competências", icon("down"));
  const footer = h("div", { class: "competencias__mais" }, more);

  let steps = 1;
  let lastWidth = -1;

  /** Quantos cards entram por vez: 4 em 1 coluna; nas demais, ROWS_PER_STEP fileiras completas. */
  const perStep = () => {
    const columns = getComputedStyle(lista).gridTemplateColumns.split(" ").filter(Boolean).length;
    return columns <= 1 ? CARDS_PER_STEP_SINGLE_COLUMN : columns * ROWS_PER_STEP;
  };

  const update = () => {
    const limit = perStep() * steps;
    items.forEach((li, i) => (li.hidden = i >= limit));
    footer.hidden = limit >= items.length;
  };

  more.addEventListener("click", () => {
    const firstNew = perStep() * steps;
    steps += 1;
    update();
    // Sem o botão, o foco se perderia: leva-o ao primeiro card que acabou de aparecer
    if (footer.hidden) items[firstNew]?.querySelector(".competencia__virar")?.focus();
  });

  // O nº de colunas depende da largura: recalcula só quando ela muda (esconder cards muda a altura, não a largura)
  new ResizeObserver(() => {
    if (lista.clientWidth === lastWidth) return;
    lastWidth = lista.clientWidth;
    // Fora do callback: mudar o layout aqui dentro gera "ResizeObserver loop completed with undelivered notifications"
    requestAnimationFrame(update);
  }).observe(lista);
  update();

  return h("div", { class: "competencias" }, lista, footer);
}
