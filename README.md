# 🎮 Game Recommender

Ferramenta web que recomenda **1 jogo gratuito aleatório** com base em preferências de gênero, plataforma e RAM disponível. Dados fornecidos pela [FreeToGame API](https://www.freetogame.com/api-doc).

---

## 🚀 Como rodar localmente

### Pré-requisitos

- Node.js 18+
- npm 9+

### Passos

```bash
# 1. Clone ou extraia o projeto
cd game-recommender-app

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:5173` no navegador.

> **Nota sobre CORS:** Em desenvolvimento, o Vite faz proxy de todas as requisições `/api/*` para `https://www.freetogame.com`, evitando erros de CORS nativamente. Nenhuma configuração extra é necessária.

### Build para produção

```bash
npm run build
npm run preview
```

> ⚠️ **CORS em produção:** O proxy do Vite funciona apenas em dev. Para deploy, você precisará de um backend proxy (ex: Cloudflare Worker, Netlify Function ou servidor Express) que repassa as chamadas para a FreeToGame API.

---

## 🏗️ Arquitetura de pastas

```
src/
├── types/
│   └── game.ts               # Contratos TypeScript (GameListItem, GameDetails, etc.)
├── services/
│   └── api.ts                # Funções puras de I/O: fetchGamesList, fetchGameDetails,
│                             # fetchWithConcurrencyLimit
├── utils/
│   └── gameUtils.ts          # Lógica de negócio pura sem React:
│                             # parseRamRequirement, filterByRam, pickRandom,
│                             # deduplicateById, excludeById, AVAILABLE_GENRES
├── hooks/
│   └── useGameRecommendation.ts  # Orquestra React Query + utilitários,
│                                 # expõe estado limpo (status, game, error)
│                                 # + recommend() + recommendAnother()
├── components/
│   ├── FilterForm/           # Form com multi-select de gêneros, plataforma, RAM
│   ├── RecommendationCard/   # Card com thumbnail, metadados e ações
│   └── States/               # LoadingState, ErrorState, EmptyState
├── App.tsx                   # Wire-up: conecta hook → FilterForm → RecommendationCard
├── App.module.css            # Layout principal (header, grid, footer)
└── main.tsx                  # React root + QueryClientProvider
```

**Regras de responsabilidade:**

- `types/` — apenas interfaces/tipos, zero lógica
- `services/` — apenas chamadas HTTP, sem transformação de negócio
- `utils/` — funções puras e testáveis (sem React, sem efeitos colaterais)
- `hooks/` — orquestra React Query + utils, expõe estado limpo para a UI
- `components/` — apenas apresentação e interação, zero lógica de negócio no JSX

---

## ⚙️ Escolhas técnicas

### React Query (TanStack Query) — `useMutation`

Optou-se por `useMutation` em vez de `useQuery` pois a busca é **disparada pelo usuário** (submit do formulário), não automática. Isso dá controle explícito sobre quando buscar e evita re-fetches indesejados.

### CSS Modules

Escopo de estilos por componente sem dependências externas, compilação zero-runtime, ótima performance e autocomplete no TypeScript via `*.module.css`.

### Design tokens via CSS custom properties

Todas as cores, raios e sombras são definidos em `:root` em `index.css`, com suporte automático a **modo claro/escuro** via `@media (prefers-color-scheme: light)`.

### Proxy Vite para CORS

Em vez de adicionar um prefixo CORS proxy público (ex: `cors-anywhere`), o `vite.config.ts` configura um proxy local que redireciona `/api/*` → `https://www.freetogame.com`. Limpo, zero latência extra e sem dependência de terceiros no dev.

---

## 🧠 Lógica de RAM — decisões de design

### Fluxo completo

1. Faz **uma única request** ao endpoint `/filter?tag=mmorpg.shooter&platform=pc`
   - API aceita múltiplos gêneros separados por `.` — elimina N chamadas paralelas
2. Embaralha e **limita a 20 candidatos** (`MAX_DETAIL_CANDIDATES` em `gameUtils.ts`)
3. Busca detalhes de cada candidato com **concorrência limitada a 5** simultâneos
   - Rate limit da API: 10 req/s — nossa concorrência=5 mantém margem segura
4. Parseia `minimum_system_requirements.memory` com regex (`GB` e `MB`)
5. Filtra: `ramMinima <= ramInformada`
6. Exibe 1 aleatório; os demais ficam em pool para "Recomendar outro"

### Estratégia para jogos sem requisito de RAM

Jogos que **não possuem `minimum_system_requirements.memory`** são **incluídos** como candidatos.

**Justificativa:** Jogos de navegador não requerem instalação (qualquer hardware os roda). Jogos PC sem ficha técnica preenchida são casos raros — excluí-los penalizaria sem razão. O card exibe `—` no campo RAM mínima, informando o usuário.

> Para mudar para "excluir jogos sem info de RAM", troque `return true` por `return false` no `filterByRam` em `utils/gameUtils.ts`.

### Limite de candidatos

O limite de 20 candidatos balanceia qualidade vs. performance. Com 5 chamadas simultâneas, o tempo médio de resposta é 1–3s. Ajuste `MAX_DETAIL_CANDIDATES` conforme necessário.

---

## 📋 Validações do formulário

| Campo      | Regra                                       |
| ---------- | ------------------------------------------- |
| Gêneros    | Obrigatório — ao menos 1 selecionado        |
| RAM        | Obrigatório, número positivo, máximo 512 GB |
| Plataforma | Seleção única com default "PC + Navegador"  |

Validação ocorre no submit e em tempo real após o primeiro submit tentado (padrão "touched" para evitar ruído no primeiro render).

---

## 🎯 Funcionalidades

- ✅ Multi-select de gêneros com tags clicáveis (toggle)
- ✅ Seleção de plataforma (PC / Navegador / Ambos)
- ✅ Input de RAM com validação
- ✅ Estados: loading · erro · sem resultados · sucesso
- ✅ Card de recomendação com thumbnail, gênero, plataforma, RAM mínima, descrição
- ✅ Botão "Recomendar outro" — reutiliza a lista filtrada (sem nova chamada à API)
- ✅ Esgotamento de sugestões: aviso quando não há mais candidatos
- ✅ Responsivo (mobile-first, grid colapsando em tela pequena)
- ✅ Acessibilidade: `aria-live`, `role="alert"`, `aria-checked`, `aria-busy`
- ✅ Suporte a modo escuro/claro via CSS custom properties

---

## ⚠️ Limitações conhecidas

1. **CORS em produção:** O proxy Vite é só pra dev. Para produção, é necessário um backend intermediário.
2. **Limite de candidatos:** Com gêneros de poucos jogos + RAM muito baixa, pode não encontrar nenhum resultado. Amplie `MAX_DETAIL_CANDIDATES` ao custo de mais tempo de resposta.
3. **API sem chave:** A FreeToGame API é pública, mas pode ter rate limiting ou instabilidade eventual.
4. **Dados desatualizados:** A API não garante que todos os jogos ainda estão disponíveis.

---

## 🛠️ Scripts disponíveis

```bash
npm run dev      # Servidor de desenvolvimento com HMR
npm run build    # Build de produção (TypeScript + Vite)
npm run preview  # Serve o build de produção localmente
npm run lint     # ESLint
```
