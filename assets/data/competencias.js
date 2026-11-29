/* ==========================================================================
   Catálogo CENTRAL de competências.
   Cada definição fica em uma constante; os currículos selecionam ids e ordem.
   Relações podem apontar para projetos, experiências ou certificações.
   ========================================================================== */

// Desenvolvimento de software
const engenhariaDeSoftware = {
  titulo: "Lógica e Engenharia de Software",
  descricao: "Aplicação de algoritmos, estruturas de dados, orientação a objetos e análise de requisitos para decompor problemas e construir soluções organizadas, legíveis e fáceis de manter.",
  imagem: "competencias/codigo.svg",
};

const desenvolvimentoWeb = {
  titulo: "Desenvolvimento Web e Frameworks",
  descricao: "Construção de aplicações com HTML, CSS, JavaScript, Python (Django e Flask) e C# (ASP.NET), integrando interfaces, regras de negócio, rotas e serviços.",
  imagem: "competencias/servidor.svg",
};

const bancosDeDados = {
  titulo: "Bancos de Dados e Persistência",
  descricao: "Modelagem relacional, consultas SQL, operações CRUD e persistência com SQLite e ORMs, incluindo organização dos dados e migrações para preservar consistência.",
  imagem: "competencias/banco-de-dados.svg",
};

const segurancaEQualidade = {
  titulo: "Segurança, Qualidade e Testes",
  descricao: "Validação de entradas, autenticação, atenção a riscos comuns, testes automatizados, depuração e revisão técnica para reduzir falhas e melhorar a confiabilidade das aplicações.",
  imagem: "competencias/acessibilidade.svg",
};

const versionamentoEColaboracao = {
  titulo: "Versionamento e Colaboração",
  descricao: "Uso de Git e GitHub para controlar versões, organizar alterações, documentar decisões e colaborar em projetos, incluindo divisão de tarefas e integração de contribuições.",
  imagem: "competencias/comunicacao.svg",
};

const automacaoEIntegracoes = {
  titulo: "Automação e Integração de Sistemas",
  descricao: "Desenvolvimento de scripts, ferramentas CLI e fluxos em Python, integrando APIs e serviços, com tratamento de erros, persistência de estado e recuperação de falhas.",
  imagem: "competencias/automacao.svg",
};

const ferramentasDeDesenvolvimento = {
  titulo: "Ferramentas e Fluxo de Desenvolvimento",
  descricao: "Utilização de editores, terminais, documentação e plataformas de colaboração para planejar, implementar, testar e manter software com organização e rastreabilidade.",
  imagem: "competencias/ferramentas.svg",
};

const interfacesFrontEnd = {
  titulo: "Interfaces Front-End e Responsividade",
  descricao: "Criação de páginas semânticas com HTML5, CSS3 e JavaScript, aplicando Flexbox, Grid e princípios responsivos para diferentes dispositivos e tamanhos de tela.",
  imagem: "competencias/interface.svg",
};

const designAcessibilidade = {
  titulo: "UI, UX e Acessibilidade",
  descricao: "Aplicação de hierarquia visual, consistência, contraste, navegação intuitiva e acessibilidade, considerando semântica, teclado, formulários e diferentes necessidades de uso.",
  imagem: "competencias/acessibilidade.svg",
};

const pesquisaInformacao = {
  titulo: "Pesquisa e Arquitetura da Informação",
  descricao: "Análise de referências e públicos para organizar conteúdos, reduzir ruído visual e apresentar informações de forma clara, permitindo consultas rápidas ou aprofundadas.",
  imagem: "competencias/pesquisa.svg",
};

const performanceManutencao = {
  titulo: "Performance e Manutenção de Interfaces",
  descricao: "Atenção à compatibilidade, carregamento, organização do código e manutenção de páginas, identificando problemas de desempenho e experiência durante revisões e testes.",
  imagem: "competencias/automacao.svg",
};

const promptEngineering = {
  titulo: "Prompt Engineering e Uso de LLMs",
  descricao: "Transformação de objetivos em instruções claras para LLMs, com contexto, restrições e critérios de validação, refinando prompts para respostas consistentes e úteis.",
  imagem: "competencias/codigo.svg",
};

const desenvolvimentoAssistidoPorIA = {
  titulo: "Desenvolvimento Assistido por IA",
  descricao: "Uso de Claude, ChatGPT e Gemini em implementação, pesquisa e documentação, mantendo sob responsabilidade própria as decisões técnicas, a revisão e a validação.",
  imagem: "competencias/ia.svg",
};

const agentesMultiagente = {
  titulo: "Agentes Autônomos e Orquestração",
  descricao: "Planejamento de agentes especializados e fluxos coordenados, definindo responsabilidades, contexto compartilhado, saídas estruturadas e pontos de supervisão humana.",
  imagem: "competencias/ia.svg",
};

const avaliacaoIA = {
  titulo: "Avaliação e Validação de IA",
  descricao: "Comparação de modelos com critérios padronizados, testes reproduzíveis e revisão humana, verificando respostas e código gerado antes de incorporá-los ao trabalho.",
  imagem: "competencias/pesquisa.svg",
};

const analiseDados = {
  titulo: "Modelagem Matemática e Análise de Dados",
  descricao: "Estruturação de dados e critérios com lógica, fórmulas, Excel e Python para calcular possibilidades, comparar resultados e apoiar decisões baseadas em dados.",
  imagem: "competencias/banco-de-dados.svg",
};

const devopsAgil = {
  titulo: "DevOps e Metodologias Ágeis",
  descricao: "Conhecimentos de cultura DevOps, Scrum, Kanban e práticas ágeis para organizar entregas, acompanhar tarefas, colaborar em equipe e melhorar continuamente processos.",
  imagem: "competencias/automacao.svg",
};

const hardwareDiagnostico = {
  titulo: "Hardware, Periféricos e Diagnóstico",
  descricao: "Conhecimentos de componentes, montagem, operação e manutenção de computadores e periféricos, com identificação de falhas e procedimentos básicos preventivos e corretivos.",
  imagem: "competencias/servidor.svg",
};

const sistemasRedesSeguranca = {
  titulo: "Sistemas Operacionais, Redes e Segurança",
  descricao: "Instalação e configuração de Windows e Linux, drivers, programas e conectividade; fundamentos de TCP/IP, Wi-Fi, VPN e proteção de contas e dispositivos.",
  imagem: "competencias/rede.svg",
};

const suporteUsuario = {
  titulo: "Suporte Técnico e Atendimento ao Usuário",
  descricao: "Triagem de solicitações, investigação de incidentes e orientação na resolução de problemas, com comunicação empática, registro de procedimentos e acompanhamento das demandas.",
  imagem: "competencias/suporte.svg",
};

const ferramentasEscritorio = {
  titulo: "Ferramentas de Escritório e Documentação",
  descricao: "Uso de Excel, Word, PowerPoint e Canva para organizar dados, elaborar planilhas, documentos e apresentações, além de registrar informações e procedimentos.",
  imagem: "competencias/documentacao.svg",
};

const comunicacaoDidatica = {
  titulo: "Comunicação e Didática",
  descricao: "Experiência explicando programação a iniciantes, estruturando conteúdos e orientando pessoas com diferentes idades e níveis de familiaridade com tecnologia.",
  imagem: "competencias/comunicacao.svg",
};

const inglesIntermediario = {
  titulo: "Inglês escrito e falado",
  descricao: "Com nota 56/100 na certificação do EF SET, sou capaz de ler documentação técnica, escrever em inglês e manter conversas escritas e faladas na lingua inglesa.",
  imagem: "competencias/comunicacao.svg",
};

// Catálogo público: descrições centralizadas e relações com evidências
export const CATALOGO_COMPETENCIAS = {

  "engenharia-de-software": { ...engenhariaDeSoftware, relacao: { tipo: "projeto", id: "crazy-chess-2.0" } },

  "desenvolvimento-web-desenvolvedor": { ...desenvolvimentoWeb, relacao: { tipo: "projeto", id: "imaginaria-imobiliaria-desenvolvedor" } },
  "desenvolvimento-web-desenvolvedor-frontend": { ...desenvolvimentoWeb, relacao: { tipo: "projeto", id: "imaginaria-imobiliaria-desenvolvedor-frontend" } },
  "desenvolvimento-web-desenvolvedor-de-ia": { ...desenvolvimentoWeb, relacao: { tipo: "projeto", id: "imaginaria-imobiliaria-desenvolvedor-de-ia" } },

  "banco-de-dados-desenvolvedor": { ...bancosDeDados, relacao: { tipo: "projeto", id: "brawl-stars-brawler-picker-desenvolvedor" } },
  "banco-de-dados-desenvolvedor-de-ia": { ...bancosDeDados, relacao: { tipo: "projeto", id: "brawl-stars-brawler-picker-desenvolvedor-de-ia" } },

  "seguranca-e-qualidade-desenvolvedor": { ...segurancaEQualidade, relacao: { tipo: "projeto", id: "exam-flow-automation-desenvolvedor" } },
  "seguranca-e-qualidade-desenvolvedor-de-ia": { ...segurancaEQualidade, relacao: { tipo: "projeto", id: "exam-flow-automation-desenvolvedor-de-ia" } },

  "versionamento-e-colaboracao": { ...versionamentoEColaboracao, relacao: { tipo: "projeto", id: "rede-enois" } },
  "versionamento-e-colaboracao-suporte-de-ti": { ...versionamentoEColaboracao, relacao: { tipo: "projeto", id: "uni-eletronics" } },

  "automacao-e-integracoes-desenvolvedor": { ...automacaoEIntegracoes, relacao: { tipo: "projeto", id: "exam-flow-automation-desenvolvedor" } },
  "automacao-e-integracoes-desenvolvedor-de-ia": { ...automacaoEIntegracoes, relacao: { tipo: "projeto", id: "exam-flow-automation-desenvolvedor-de-ia" } },
  "automacao-e-integracoes-suporte-de-ti": { ...automacaoEIntegracoes, relacao: { tipo: "projeto", id: "exam-flow-automation-suporte-de-ti" } },

  "ferramentas-de-desenvolvimento": { ...ferramentasDeDesenvolvimento },

  "interfaces-front-end": { ...interfacesFrontEnd, relacao: { tipo: "projeto", id: "meu-portifolio-online-desenvolvedor-frontend" } },

  "design-acessibilidade-desenvolvedor-frontend": { ...designAcessibilidade, relacao: { tipo: "projeto", id: "imaginaria-imobiliaria-desenvolvedor-frontend" } },

  "pesquisa-informacao-desenvolvedor": { ...pesquisaInformacao, relacao: { tipo: "projeto", id: "brawl-stars-brawler-picker-desenvolvedor" } },
  "pesquisa-informacao-desenvolvedor-frontend": { ...pesquisaInformacao, relacao: { tipo: "projeto", id: "brawl-stars-brawler-picker-desenvolvedor-frontend" } },
  "pesquisa-informacao-desenvolvedor-de-ia": { ...pesquisaInformacao, relacao: { tipo: "projeto", id: "brawl-stars-brawler-picker-desenvolvedor-de-ia" } },

  "performance-manutencao-desenvolvedor": { ...performanceManutencao, relacao: { tipo: "projeto", id: "meu-portifolio-online-desenvolvedor" } },
  "performance-manutencao-desenvolvedor-front-end": { ...performanceManutencao, relacao: { tipo: "projeto", id: "meu-portifolio-online-desenvolvedor-frontend" } },
  "performance-manutencao-desenvolvedor-de-ia": { ...performanceManutencao, relacao: { tipo: "projeto", id: "meu-portifolio-online-desenvolvedor-de-ia" } },

  "prompt-engineering-desenvolvedor": { ...promptEngineering, relacao: { tipo: "projeto", id: "exam-flow-automation-desenvolvedor" } },
  "prompt-engineering-desenvolvedor-front-end": { ...promptEngineering, relacao: { tipo: "projeto", id: "meu-portifolio-online-desenvolvedor-frontend" } },
  "prompt-engineering-desenvolvedor-de-ia": { ...promptEngineering, relacao: { tipo: "projeto", id: "exam-flow-automation-desenvolvedor-de-ia" } },

  "desenvolvimento-assistido-por-ia-desenvolvedor": { ...desenvolvimentoAssistidoPorIA, relacao: { tipo: "projeto", id: "exam-flow-automation-desenvolvedor" } },
  "desenvolvimento-assistido-por-ia-desenvolvedor-de-ia": { ...desenvolvimentoAssistidoPorIA, relacao: { tipo: "projeto", id: "exam-flow-automation-desenvolvedor-de-ia" } },

  "agentes-multiagente-desenvolvedor": { ...agentesMultiagente, relacao: { tipo: "projeto", id: "exam-flow-automation-desenvolvedor" } },
  "agentes-multiagente-desenvolvedor-de-ia": { ...agentesMultiagente, relacao: { tipo: "projeto", id: "exam-flow-automation-desenvolvedor-de-ia" } },

  "avaliacao-ia-desenvolvedor": { ...avaliacaoIA, relacao: { tipo: "projeto", id: "meu-portifolio-online-desenvolvedor" } },
  "avaliacao-ia-desenvolvedor-frontend": { ...avaliacaoIA, relacao: { tipo: "projeto", id: "meu-portifolio-online-desenvolvedor-frontend" } },
  "avaliacao-ia-desenvolvedor-de-ia": { ...avaliacaoIA, relacao: { tipo: "projeto", id: "meu-portifolio-online-desenvolvedor-de-ia" } },

  "analise-dados-desenvolvedor": { ...analiseDados, relacao: { tipo: "projeto", id: "brawl-stars-brawler-picker-desenvolvedor" } },
  "analise-dados-desenvolvedor-de-ia": { ...analiseDados, relacao: { tipo: "projeto", id: "brawl-stars-brawler-picker-desenvolvedor-de-ia" } },

  "comunicacao-didatica-suporte-de-ti": { ...comunicacaoDidatica, relacao: { tipo: "projeto", id: "professor-de-python-suporte-de-ti" } },

  "suporte-usuario-suporte-de-ti": { ...suporteUsuario, relacao: { tipo: "projeto", id: "formacao-tecnico-em-informatica-suporte-de-ti" } },


  // Certificações
  "hardware-diagnostico": { ...hardwareDiagnostico, relacao: { tipo: "certificacao", id: "tecnico-de-informatica" } },
  "sistemas-redes-seguranca": { ...sistemasRedesSeguranca, relacao: { tipo: "certificacao", id: "fundamentos-de-ti" } },
  "agentes-multiagente": { ...agentesMultiagente, relacao: { tipo: "certificacao", id: "agentes-autonomos" } },
  "devops-agil": { ...devopsAgil, relacao: { tipo: "certificacao", id: "devops-e-agile-culture" } },
  "ferramentas-escritorio": { ...ferramentasEscritorio, relacao: { tipo: "certificacao", id: "cursa-excel" } },
  "ingles-intermediario": { ...inglesIntermediario, relacao: { tipo: "certificacao", id: "ef-set-ingles" } },

};

/** Devolve a competência do catálogo ou null quando o id não existe. */
export function resolverCompetencia(id, catalogo = CATALOGO_COMPETENCIAS) {
  const base = typeof id === "string" ? catalogo[id] : null;
  if (!base) {
    console.warn(`Competência "${id}" não existe no catálogo (assets/data/competencias.js).`);
    return null;
  }
  return { ...base, id };
}

/** Cria a lista de competências de um currículo na ordem informada. */
export function criarCompetencias(ids = [], catalogo = CATALOGO_COMPETENCIAS) {
  return ids.map((id) => resolverCompetencia(id, catalogo)).filter(Boolean);
}
