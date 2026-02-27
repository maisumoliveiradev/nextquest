# NextQuest

**NextQuest** é um recomendador de jogos gratuitos (F2P) para o seu hardware. Informe seus gêneros favoritos, plataforma e RAM disponível — o app busca, filtra e recomenda jogos compatíveis usando a [FreeToGame API](https://www.freetogame.com).

## Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org) ≥ 18
- [pnpm](https://pnpm.io) ≥ 8 (`npm i -g pnpm`)

### Instalação e execução

```bash
# Clone o repositório
git clone <url-do-repo>
cd game-recommender-app

# Instale as dependências
pnpm install

# Inicie o servidor de desenvolvimento
pnpm dev
```

Acesse **http://localhost:5173** no navegador.

### Outros comandos

```bash
pnpm build       # build de produção (dist/)
pnpm preview     # preview do build de produção
pnpm tsc --noEmit  # checagem de tipos TypeScript
```

---

---

## Tecnologias

| Camada       | Tech                                   |
| ------------ | -------------------------------------- |
| UI           | React 18 + TypeScript                  |
| Build        | Vite                                   |
| Estilos      | CSS Modules                            |
| HTTP / Async | fetch nativo + `@tanstack/react-query` |
| Ícones       | lucide-react                           |

---

## Arquitetura

O projeto segue uma arquitetura **feature-first com separação por camadas**:

```
src/
  app/               # Bootstrap, providers, roteamento
  components/
    feedback/        # Estados genéricos de UI (Loading, Error, Empty)
    layout/          # AppShell (header + footer + wrapper)
    ui/              # Componentes atômicos reutilizáveis (futuro)
  features/
    gameRecommendation/
      api/           # Integração com FreeToGame API
      components/    # Componentes de domínio (FilterForm, ResultPanel…)
      hooks/         # Hook principal de estado e lógica de recomendação
      types/         # Tipos e interfaces do domínio (game.ts, filters.ts)
      utils/         # Funções puras de transformação e filtro
  pages/
    Home/            # Orquestra layout + consumo do hook
  services/
    http/            # Infraestrutura HTTP (cliente, concorrência)
  shared/
    constants/       # Constantes globais (PAGE_SIZE, BATCH_SIZE…)
    hooks/           # Hooks utilitários genéricos (useIntersectionObserver)
    utils/           # Funções auxiliares sem domínio (pickRandom, arrayUtils)
  i18n/              # Strings localizadas (pt-BR)
```

### Responsabilidades por camada

| Camada                                             | Responsabilidade                              | Proibido                   |
| -------------------------------------------------- | --------------------------------------------- | -------------------------- |
| `components/*`, `pages/*`, `features/*/components` | UI pura, renderização                         | Lógica de negócio, HTTP    |
| `features/*/utils`                                 | Transformação e filtragem de dados            | Efeitos colaterais, IO     |
| `features/*/api`                                   | Chamadas à API externa                        | Regra de negócio           |
| `services/http`                                    | Infraestrutura HTTP (fetch, concorrência)     | Qualquer lógica de domínio |
| `shared/*`                                         | Utilitários genéricos sem contexto de domínio | Importar de `features/`    |

### Padrão interno de componente

```
NomeDoComponente/
  index.ts              # Re-exporta o componente e seus tipos
  NomeDoComponente.tsx  # JSX puro, sem lógica de negócio
  styles.module.css     # Estilos escopados (CSS Modules)
  types.ts              # Props e interfaces locais
  hooks.ts              # (opcional) Hook isolável do componente
```

---

## Fluxo de recomendação

```
Usuário preenche filtros (gênero, RAM, plataforma)
  → Home.tsx valida formulário
    → useGameRecommendation.recommend(filters)
      → findCandidates():
          1. fetchGamesFilter() ou fetchGamesList() (todos os gêneros)
          2. Embaralha e limita a MAX_DETAIL_CANDIDATES (48) candidatos
          3. fetchGameDetails() em paralelo — limite de 5 conexões simultâneas
          4. filterGamesByRam() — exclui jogos com RAM mínima > disponível
             Jogos sem informação de RAM são INCLUÍDOS (ausente = não bloqueante)
          5. Ordena por RAM decrescente (maior RAM = mais exigente = exibido primeiro)
      → Exibe 1 jogo (PAGE_SIZE = 1)
      → Pool restante disponível para swapRandom() e loadNext() (BATCH_SIZE = 6)
```

### Controle de concorrência

Chamadas de detalhe são limitadas a **5 requisições paralelas** via `fetchWithConcurrencyLimit` em `services/http/client.ts`. Adicionalmente, apenas os **48 primeiros candidatos** são analisados — isso evita excesso de requisições e mantém tempo de resposta aceitável.

### Regra para RAM ausente

Se o jogo não tem campo `memory` em `minimum_system_requirements`, ele é **incluído** como candidato (trata como compatível). Decisão conservadora: melhor recomendar um jogo sem informação do que descartar potencialmente válidos.

---

## Decisões de projeto

### CSS Modules em vez de styled-components

A especificação prevê `styles.ts` com styled-components. Optou-se por manter **CSS Modules** (`styles.module.css`) porque:

- O projeto já utilizava CSS Modules de forma consistente
- Mudar exigiria nova dependência + reescrita completa de todos os estilos
- CSS Modules oferecem o mesmo benefício de escopo por componente
- Risco de regressão visual sem testes automatizados de UI

### Sem React Router

Não há `react-router-dom` instalado. `src/app/routes.tsx` existe para respeitar a estrutura prevista, mas renderiza `<Home />` diretamente. Quando houver mais páginas, basta substituir o conteúdo de `routes.tsx` pela configuração de rotas.

### Dead code removido

`src/components/FilterForm/` e `src/components/RecommendationCard/` nunca foram importados pelo `App.tsx` ativo. Foram deletados para evitar confusão.

---

## Scripts

```bash
pnpm dev      # Servidor de desenvolvimento
pnpm build    # Compilação TypeScript + build de producao
pnpm lint     # ESLint
```

---

## Possíveis melhorias futuras

- **React Router** — adicionar `react-router-dom` e populer `routes.tsx` com rotas reais
- **Testes** — Jest + Testing Library para hooks e funções utilitárias
- **Skeleton loading** — substituir `LoadingState` por esqueletos por card
- **Cache de detalhes** — usar `useQuery` em vez de `useMutation` para cachear dados individuais
- **i18n real** — migrar `ptBR.ts` para `i18next` (multi-idioma)
- **Componentes UI atômicos** — popular `components/ui/` com `Button`, `Input`, `Card`
