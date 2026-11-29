/* Currículo: Desenvolvedor Front-End — só conteúdo. Marcadores [Exemplo] = substituir. */
import { PERFIL, contatos } from "../perfil.js";
import { criarAnos } from "../projetos.js";
import { criarCertificacoes } from "../certificacoes.js";
import { criarCompetencias } from "../competencias.js";

export default {
  perfil: { ...PERFIL, funcao: "Desenvolvedor Front-End" },

  sobre: {
    paragrafos: [
      "Estudante do 3º semestre da graduação em Análise e Desenvolvimento de Sistemas e com previsão de formação em 06/2028, sou formado como técnico em informática na Fundação Oswaldo Cruz e estou aberto a oportunidades como estagiário ou Júnior na área de Desenvolvimento Front-End",
      "Possuo conhecimento variado na área de desenvolvimento, o que inclui Design de Interfaces; Conceitos de UI e UX; Tecnologias como HTML5, CSS3 e Javascript; Prompt Engineering e uso de LLMs no fluxo de trabalho; Versionamento de código e trabalho em equipe com Git/Github; Conhecimento em linguagens de programação como Python e C#; Aplicações de uso variado (Excel, Word, Powerpoint, Canva, etc.) e muito mais.",
      "Possuo ainda uma grande bagagem como operador de agentes de IA generativa e suporte de TI, além de estar sempre disposto a usar meu repertório para aprender algo novo, fazendo de mim um profissional muito versátil e eficiente em minhas entregas.",
    ],
    links: contatos("email", "linkedin", "github"),
  },

  competencias: {
    intro: "Competências relacionadas ao meu trabalho como desenvolvedor front-end.",
    // Só ids do catálogo (assets/data/competencias.js), na ordem de exibição.
    itens: criarCompetencias([
      "desenvolvimento-web-desenvolvedor-frontend",
      "versionamento-e-colaboracao",
      "ferramentas-de-desenvolvimento",
      "interfaces-front-end",
      "design-acessibilidade-desenvolvedor-frontend",
      "pesquisa-informacao-desenvolvedor-frontend",
      "performance-manutencao-desenvolvedor-front-end",
      "prompt-engineering-desenvolvedor-front-end",
      "avaliacao-ia-desenvolvedor-frontend",

      "hardware-diagnostico",
      "sistemas-redes-seguranca",
      "agentes-multiagente",
      "devops-agil",
      "ferramentas-escritorio",
      "ingles-intermediario",
    ]),
  },

  projetos: {
    intro: "Interfaces construídas com atenção a detalhes e a quem as usa.",
    // Cada ano lista só os ids do catálogo (assets/data/projetos.js), na ordem de exibição.
    anos: criarAnos({
      2023: {
        imagem: "exibicao_anos/fiocruz.jpeg",
        itens: ["formacao-tecnico-em-informatica-desenvolvedor-frontend"],
      },
      2024: {
        imagem: "exibicao_anos/fiocruz.jpeg",
        itens: ["formacao-tecnico-em-informatica-desenvolvedor-frontend"],
      },
      2025: {
        imagem: "exibicao_anos/fiocruz.jpeg",
        itens: [
          "formacao-tecnico-em-informatica-desenvolvedor-frontend",
          "consultation-station",
          "django-mango",
          "flask-task",
        ],
      },
      2026: {
        itens: [
          "formacao-analise-e-desenvolvimento-de-sistemas-desenvolvedor-frontend",
          "rede-enois",
          "meu-portifolio-online-desenvolvedor-frontend",
          "uni-eletronics",
          "imaginaria-imobiliaria-desenvolvedor-frontend",
          "brawl-stars-brawler-picker-desenvolvedor-frontend",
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
