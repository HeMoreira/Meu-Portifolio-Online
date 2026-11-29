/* Currículo: Domador de IAs — só conteúdo. Marcadores [Exemplo] = substituir. */
import { PERFIL, contatos } from "../perfil.js";
import { criarAnos } from "../projetos.js";
import { criarCertificacoes } from "../certificacoes.js";
import { criarCompetencias } from "../competencias.js";

export default {
  perfil: { ...PERFIL, funcao: "Desenvolvedor de IA" },

  sobre: {
    paragrafos: [
      "Estudante do 3º semestre da graduação em Análise e Desenvolvimento de Sistemas com previsão de formação em 06/2028, sou formado como técnico em informática na Fundação Oswaldo Cruz e estou aberto a oportunidades como estagiário ou Júnior na área de Desenvolvimento com IA.",
      "Possuo conhecimento variado na área de desenvolvimento, o que inclui Design de Interfaces; Conceitos de UI e UX; Tecnologias como HTML5, CSS3 e Javascript; Prompt Engineering e uso de LLMs no fluxo de trabalho; Versionamento de código e trabalho em equipe com Git/Github; Conhecimento em linguagens de programação como Python e C#; Aplicações de uso variado (Excel, Word, Powerpoint, Canva, etc.) e muito mais.",
      "Possuo ainda uma grande bagagem como desenvolvedor frontend, backend e suporte de TI, além de estar sempre disposto a usar meu repertório para aprender algo novo, fazendo de mim um profissional muito versátil e eficiente em minhas entregas.",
    ],
    links: contatos("email", "linkedin", "github"),
  },

  competencias: {
    intro: "Não sou apenas um Vibe Coder. Sei o que pedir porque conheço as ferramentas e o processo.",
    // Só ids do catálogo (assets/data/competencias.js), na ordem de exibição.
    itens: criarCompetencias([
      "engenharia-de-software",
      "desenvolvimento-web-desenvolvedor-de-ia",
      "banco-de-dados-desenvolvedor-de-ia",
      "seguranca-e-qualidade-desenvolvedor-de-ia",
      "versionamento-e-colaboracao",
      "automacao-e-integracoes-desenvolvedor-de-ia",
      "ferramentas-de-desenvolvimento",
      "pesquisa-informacao-desenvolvedor-de-ia",
      "performance-manutencao-desenvolvedor-de-ia",
      "prompt-engineering-desenvolvedor-de-ia",
      "desenvolvimento-assistido-por-ia-desenvolvedor-de-ia",
      "agentes-multiagente-desenvolvedor-de-ia",
      "avaliacao-ia-desenvolvedor-de-ia",
      "analise-dados-desenvolvedor-de-ia",

      "hardware-diagnostico",
      "sistemas-redes-seguranca",
      "agentes-multiagente",
      "devops-agil",
      "ferramentas-escritorio",
      "ingles-intermediario",
    ]),
  },

  projetos: {
    intro: "Sites completos desenvolvidos com foco em segurança, escalabilidade e design.",
    // Cada ano lista só os ids do catálogo (assets/data/projetos.js), na ordem de exibição.
    anos: criarAnos({
      2023: {
        imagem: "exibicao_anos/fiocruz.jpeg",
        itens: ["formacao-tecnico-em-informatica-desenvolvedor-de-ia"],
      },
      2024: {
        imagem: "exibicao_anos/fiocruz.jpeg",
        itens: ["formacao-tecnico-em-informatica-desenvolvedor-de-ia"],
      },
      2025: {
        imagem: "exibicao_anos/ai-tests.jpeg",
        itens: [
          "formacao-tecnico-em-informatica-desenvolvedor-de-ia",
          "ai-tests",
          "crazy-chess-2.0"
        ],
      },
      2026: {
        itens: [
          "formacao-analise-e-desenvolvimento-de-sistemas-de-ia",
          "meu-portifolio-online-desenvolvedor-de-ia",
          "exam-flow-automation-desenvolvedor-de-ia",
          "rede-enois",
          "uni-eletronics",
          "imaginaria-imobiliaria-desenvolvedor-de-ia",
          "brawl-stars-brawler-picker-desenvolvedor-de-ia",
        ],
      },
    }),
  },

  certificacoes: {
    intro: "Formações e certificados relevantes para a área.",
    // Só ids do catálogo (assets/data/certificacoes.js), na ordem de exibição.
    itens: criarCertificacoes([
      "fundamentos-de-ti",
      "tecnico-de-informatica",
      "devops-e-agile-culture",
      "agentes-autonomos",
      "ef-set-ingles",
      "cursa-excel",
    ]),
  },
};
