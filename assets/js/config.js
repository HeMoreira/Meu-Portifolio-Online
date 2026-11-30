/* ==========================================================================
   config.js — fonte única de verdade para dados globais do site.
   ========================================================================== */

/** Seções de todo currículo, na ordem da navegação. O id vira #id na página. */
export const SECTIONS = [
  { id: "sobre", label: "Sobre" },
  { id: "competencias", label: "Competências" },
  { id: "projetos", label: "Projetos e Experiência" },
  { id: "certificacoes", label: "Certificações" },
];

/** Seções da página inicial (navegação do header da home). */
export const HOME_SECTIONS = [
  { id: "apresentacao", label: "Apresentação" },
  { id: "curriculos", label: "Currículos" },
];

/**
 * Os currículos. O slug é, ao mesmo tempo:
 *   - a página                    → {slug}.html (na raiz)
 *   - o arquivo de dados          → assets/data/curriculos/{slug}.js
 *   - a identidade de cor (CSS)   → <html data-accent="{slug}">
 */
export const CURRICULOS = [
  { slug: "suporte-de-ti", rotulo: "Técnico de Informática" },
  { slug: "desenvolvedor-frontend", rotulo: "Desenvolvedor Front-End" },
  { slug: "domador-de-ias", rotulo: "Desenvolvedor de IA" },
  { slug: "desenvolvedor-versatil", rotulo: "Desenvolvedor Versátil" },
];
