/* Seção #sobre: foto circular, nome (h1), função, parágrafos e links.
   Em telas pequenas só o 1º parágrafo aparece; "Ler mais" revela os demais (a regra de tela está no CSS). */
import { h, assetUrl, srOnly, nextId } from "../core.js";
import { icon } from "../icons.js";

const isExternal = (href) => /^https?:\/\//i.test(href);

function createLink(link, index) {
  // Contato ainda não informado (href vazio): botão desabilitado, nunca um link fictício
  if (!link.href) {
    return h(
      "button",
      { class: "btn btn--outline", type: "button", disabled: true },
      link.rotulo,
      srOnly(" (ainda não informado)"),
    );
  }
  const external = isExternal(link.href);
  return h(
    "a",
    {
      class: `btn ${index === 0 ? "btn--primary" : "btn--outline"}`,
      href: link.href,
      target: external ? "_blank" : null,
      rel: external ? "noopener noreferrer" : null,
    },
    link.rotulo,
    external ? icon("external") : null,
    external ? srOnly(" (abre em nova aba)") : null,
  );
}

/**
 * @param {{nome: string, funcao: string, foto?: {src: string, alt?: string}}} perfil
 * @param {{paragrafos: string[], links?: {rotulo: string, href: string}[]}} sobre
 */
/** Texto com o 1º parágrafo sempre visível e os demais atrás do botão "Ler mais" (só aparece em tela pequena). */
function createProse(paragrafos = []) {
  const [first, ...rest] = paragrafos;
  const prose = h("div", { class: "prose", "data-expandido": "false" }, first ? h("p", {}, first) : null);
  if (!rest.length) return prose;

  const extraId = nextId("sobre-mais");
  const label = h("span", {}, "Ler mais");
  const toggle = h(
    "button",
    { class: "btn-text sobre__mais", type: "button", "aria-expanded": "false", "aria-controls": extraId },
    label,
    icon("down"),
  );
  toggle.addEventListener("click", () => {
    const expanded = prose.dataset.expandido !== "true";
    prose.dataset.expandido = String(expanded);
    toggle.setAttribute("aria-expanded", String(expanded));
    label.textContent = expanded ? "Ler menos" : "Ler mais";
  });
  // O texto revelado fica acima do botão, que passa a ser "Ler menos"
  prose.append(h("div", { class: "prose sobre__extra", id: extraId }, ...rest.map((p) => h("p", {}, p))), toggle);
  return prose;
}

export function createSobre(perfil, sobre) {
  const foto = perfil.foto
    ? h("img", {
        class: "avatar sobre__foto",
        src: assetUrl("images", perfil.foto.src),
        alt: perfil.foto.alt ?? "",
        width: 208,
        height: 208,
        decoding: "async",
      })
    : null;

  return h(
    "section",
    { class: "section", id: "sobre", "aria-labelledby": "sobre-titulo" },
    h(
      "div",
      { class: "container sobre" },
      foto,
      h(
        "div",
        { class: "sobre__texto" },
        h("h1", { id: "sobre-titulo" }, perfil.nome),
        h("p", { class: "sobre__funcao" }, perfil.funcao),
        createProse(sobre.paragrafos),
        sobre.links?.length
          ? h("div", { class: "btn-group" }, ...sobre.links.map(createLink))
          : null,
      ),
    ),
  );
}
