/**
 * Traduções centralizadas — pt-BR
 *
 * Organizado por seção/componente.
 * Importe apenas o namespace necessário em cada arquivo:
 *   import { strings } from '../../i18n/ptBR';
 *   // ou desestruture: import { strings } from '../../i18n/ptBR';  strings.filterBar.submit
 */

export const strings = {
  // ─── App shell ─────────────────────────────────────────────────────────────
  app: {
    title: "NextQuest",
    subtitle: "Jogos gratuitos filtrados pelo seu hardware",
    ariaMain: "Recomendação",
    ariaResults: "Jogos recomendados",
    footer: "Dados fornecidos por",
    footerLink: "FreeToGame API",
    footerSuffix: ". Todos os jogos são gratuitos (F2P).",
  },

  // ─── Idle prompt ───────────────────────────────────────────────────────────
  idle: {
    withPanel: "Selecione os filtros ao lado e clique em Recomendar.",
    withoutPanel:
      "Selecione um gênero e sua RAM disponível, depois clique em Recomendar.",
    iconWithPanelDesktop: "👈",
    iconWithPanelMobile: "☝️",
    iconWithoutPanel: "⚙️",
  },

  // ─── Resultados ────────────────────────────────────────────────────────────
  results: {
    swapRandom: "🎲 Sortear outro jogo",
    showMore: "Ver mais jogos disponíveis para a configuração informada",
    loadingMore: "Carregando mais jogos…",
    endSingular: (n: number) => `${n} jogo encontrado com esses filtros.`,
    endPlural: (n: number) => `${n} jogos encontrados com esses filtros.`,
  },

  // ─── Validação (App.tsx) ───────────────────────────────────────────────────
  validation: {
    genresRequired: "Selecione pelo menos 1 gênero ou tag.",
    ramRequired: "Informe a RAM disponível (GB).",
    ramInvalid: "RAM deve ser um número positivo.",
    ramMax: "Valor improvável (máx 512 GB).",
    unknownError: "Erro desconhecido.",
  },

  // ─── FilterBar ─────────────────────────────────────────────────────────────
  filterBar: {
    ariaForm: "Filtros de recomendação",
    labelPlatform: "Plataforma",
    labelGenre: "Gênero / Tag",
    labelRam: "RAM disponível",
    ramPlaceholder: "GB, ex: 8",
    genreAll: "Todos os gêneros",
    genreSingular: (tag: string) => tag,
    genrePlural: (n: number) => `${n} gêneros`,
    selectAll: "Selecionar todos",
    clearSelection: "Limpar seleção",
    advancedFilters: "Filtros Avançados",
    ariaFiltersActive: (n: number) => `${n} filtros ativos`,
    submit: "🎮 Recomendar",
    submitting: "Buscando…",
  },

  // ─── Plataformas ───────────────────────────────────────────────────────────
  platforms: {
    all: "Todos",
    pc: "🖥️ PC",
    browser: "🌐 Navegador",
  },

  // ─── AdvancedPanel ─────────────────────────────────────────────────────────
  advancedPanel: {
    ariaLabel: "Filtros avançados",
    title: "Filtros Avançados",
    clearBtn: (n: number) => `✕ Limpar (${n})`,
  },

  // ─── GameCard ──────────────────────────────────────────────────────────────
  gameCard: {
    featuredBadge: "⭐ Recomendado para você",
    ariaFeatured: "Recomendado para você",
    imgAlt: (title: string) => `Capa de ${title}`,
    metaPlatform: "Plataforma",
    metaRam: "RAM mín.",
    metaDev: "Dev",
    playBtn: "Jogar grátis →",
    platformPc: "🖥️ PC",
    platformBrowser: "🌐 Navegador",
  },

  // ─── States ────────────────────────────────────────────────────────────────
  states: {
    loading: {
      message: "Buscando jogos",
      hint: "Isso pode levar alguns segundos, estamos verificando compatibilidade de RAM para cada candidato.",
    },
    error: {
      message: "Ops! Algo deu errado.",
      hint: "Verifique sua conexão ou tente novamente em alguns instantes.",
    },
    empty: {
      message: "Nenhum jogo encontrado",
      hint: "Não encontramos jogos que combinem com todos os seus filtros. Tente:",
      tips: [
        "Selecionar mais gêneros",
        "Aumentar a RAM disponível",
        'Mudar a plataforma para "PC + Navegador"',
      ],
    },
  },
} as const;
