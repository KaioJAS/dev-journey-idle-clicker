# 💻 Dev Journey — Idle Clicker

Jogo idle inspirado em Cookie Clicker, onde o jogador evolui de iniciante em HTML até CTO,
comprando tecnologias e upgrades para gerar XP automaticamente.

---

## 🎯 Conceito

O clique representa **estudo**. Quanto mais você estuda (clica), mais XP ganha.
Com XP você desbloqueia tecnologias que estudam por você (idle), e upgrades que
multiplicam a eficiência dos cliques. O jogador evolui por títulos de carreira conforme
acumula XP total.

A curva de dificuldade é proposital: nas fases finais fica matematicamente inviável
progredir sem usar o sistema de **Prestige** — que zera o progresso mas concede um
bônus permanente e multiplicativo que torna a próxima corrida muito mais rápida.

---

## 🎨 Visual e UI

> Referência direta: o protótipo gerado em artifact.
> **Não copiar o código** — usar como referência visual e de UX.

### Tema geral

Todas as cores são definidas como tokens no `tailwind.config.ts` e usadas via classes
utilitárias. Não usar valores arbitrários (`[#00d4ff]`) espalhados — centralizar tudo
na config.

| Token | Valor | Uso |
|---|---|---|
| `cyan` (primário) | `#00d4ff` | bordas, glows, destaque |
| `neon` (ganhos) | `#39ff14` | XP, valores positivos |
| `amber` (upgrades) | `#ff9533` | upgrades, alertas |
| `surface` | `#0f1117` | cards, header |
| `base` | `#0c0e14` | background geral |
| `border` | `#1a1f2e` | bordas sutis |

Fonte: **JetBrains Mono** — declarada no `index.html` via Google Fonts e configurada
no Tailwind como `font-mono` override.

### Fundo

Dois elementos `fixed inset-0 pointer-events-none` no `App.vue`:
- **Grid**: `background-image` com dois `linear-gradient` cruzados em `rgba(0,212,255,.025)`, `background-size: 44px 44px`
- **Scanlines**: `repeating-linear-gradient` horizontal, 4px de repeat, opacidade 4%

Ambos ficam com `z-0`; todo o conteúdo em `z-10` ou acima.

### Layout

```
┌─────────────────────────────────────────────────────┐
│                      HEADER                          │
│  Logo + subtítulo            XP atual / XP total    │
├────────────────────┬────────────────────────────────┤
│                    │  TABS: Tecnologias │ Upgrades  │
│    PAINEL LEFT     │        Prestige               │
│                    ├────────────────────────────────┤
│  • Nível + barra   │                                │
│  • Clicker         │       LISTA DE CARDS           │
│  • Stats grid      │       (scroll independente)    │
│  • Botão prestige  │                                │
│  • Botão reset     │                                │
│                    │                                │
└────────────────────┴────────────────────────────────┘
```

Mobile — stack vertical (breakpoint `md` do Tailwind = 768px):

```
[ HEADER ]
[ NÍVEL + BARRA ]
[ CLICKER centralizado ]
[ STATS em grid 4 colunas ]
[ TABS com scroll horizontal ]
[ LISTA ]
```

### Tailwind — classes de layout base

```html
<!-- App.vue estrutura -->
<div class="flex flex-col min-h-screen bg-base font-mono text-slate-300">
  <GameHeader />
  <main class="flex flex-1 overflow-hidden flex-col md:flex-row">
    <aside class="w-full md:w-72 lg:w-80 border-b md:border-b-0 md:border-r border-border
                  flex flex-col gap-4 p-4 overflow-y-auto">
      <!-- painel esquerdo -->
    </aside>
    <section class="flex-1 flex flex-col overflow-hidden">
      <!-- tabs + lista -->
    </section>
  </main>
</div>
```

---

### Componentes visuais em detalhe

#### Header

```html
<header class="flex items-center justify-between flex-wrap gap-2
               px-4 py-3 bg-surface border-b border-border z-10">
  <div>
    <p class="text-cyan font-bold tracking-widest uppercase text-sm">
      💻 Dev Journey <span class="text-border font-normal">// idle clicker</span>
    </p>
    <p class="text-xs text-border mt-0.5 tracking-wider">{{ autoText }}</p>
  </div>
  <div class="text-right">
    <p class="text-2xl font-extrabold text-neon leading-none">{{ fmt(xp) }} XP</p>
    <p class="text-xs text-border mt-1">Total: {{ fmt(total) }} XP</p>
  </div>
</header>
```

#### Barra de nível

- Label `text-[9px] uppercase tracking-widest text-border`
- Nome do nível: `text-lg font-bold` com cor dinâmica via `:style`
- Track: `h-1 bg-border rounded-full overflow-hidden`
- Fill: `h-full rounded-full transition-all duration-500 shadow-[0_0_6px_currentColor]`
- Texto de progresso: `text-[9px] text-right text-border mt-1`

#### Clicker

- Wrapper: `flex flex-col items-center gap-3`
- Círculo: `relative w-36 h-36 md:w-40 md:h-40 rounded-full cursor-pointer
            border border-cyan/10 bg-radial-cyan select-none
            transition-transform duration-100 active:scale-90`
- Rings: 3 `div` absolutos com `rounded-full border border-cyan/10 animate-ring`
  com `animation-delay` escalonado via `:style`
- Emoji: `text-6xl md:text-7xl relative z-10 drop-shadow-[0_0_16px_#00d4ff60]`
- Partícula: `absolute text-neon text-sm font-bold animate-particle pointer-events-none`
- Hint: `text-[9px] uppercase tracking-widest text-border`

#### Cards de Tecnologia

```html
<div :class="[
  'flex items-center gap-3 p-3 rounded-lg border cursor-pointer mb-2',
  'bg-surface transition-all duration-200',
  canAfford
    ? 'border-neon/20 hover:border-neon/50 hover:translate-x-0.5'
    : 'border-border opacity-40 cursor-default'
]">
  <span class="text-2xl shrink-0">{{ tech.icon }}</span>
  <div class="flex-1 min-w-0">
    <p class="text-sm font-semibold text-slate-200">{{ tech.name }}</p>
    <p class="text-[10px] text-border mt-0.5">{{ tech.desc }}</p>
    <p class="text-[10px] text-purple-400/60 mt-0.5">+{{ tech.xps }} XP/s por unidade</p>
  </div>
  <div class="text-right shrink-0">
    <p class="text-sm font-bold text-neon">{{ fmt(cost) }} XP</p>
    <span v-if="count > 0"
          class="inline-block mt-1 px-2 py-0.5 rounded-full
                 bg-cyan/10 text-cyan text-[10px] font-bold">
      ×{{ count }}
    </span>
  </div>
</div>
```

#### Cards de Upgrade

Mesma estrutura, com variações:
- Disponível: `border-amber/20 hover:border-amber/50`
- Comprado/Ativo: `border-neon/20 bg-neon/5 cursor-default opacity-70`
- Locked (XP total insuficiente): `border-border opacity-25 pointer-events-none`
- Badge ativo: `text-[11px] text-neon` com `✓ ativo`

#### Stats Grid

```html
<div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-2">
  <div class="bg-surface border border-border rounded-lg p-2.5">
    <p class="text-[9px] uppercase tracking-widest text-border mb-1">XP / Clique</p>
    <p class="text-base font-bold text-neon">{{ fmt(clickMult) }}</p>
  </div>
  <!-- repetir para XP/s, Tecnologias, Upgrades -->
</div>
```

> `sm:grid-cols-4 md:grid-cols-2` — no mobile médio abre 4 colunas,
> no desktop volta a 2 para caber no painel lateral estreito.

#### Botão Prestige

```html
<button :disabled="!canPrestige"
        class="w-full py-3 rounded-lg border font-semibold text-sm tracking-wider
               transition-all duration-200
               disabled:opacity-30 disabled:cursor-not-allowed
               enabled:border-yellow-500/40 enabled:text-yellow-400
               enabled:hover:bg-yellow-500/10 enabled:hover:border-yellow-500/70
               enabled:hover:shadow-[0_0_20px_rgba(234,179,8,0.2)]">
  ⭐ Prestige — Recomeçar com bônus
</button>
```

---

## 🧠 Dados do jogo

### Tecnologias (11 itens)

| id | Nome | Ícone | Custo base | XP/s |
|---|---|---|---|---|
| html | HTML | 🌐 | 15 | 0.1 |
| css | CSS | 🎨 | 100 | 0.5 |
| js | JavaScript | ⚡ | 500 | 4 |
| git | Git & GitHub | 🐙 | 1.500 | 10 |
| vue | Vue / React | ⚛️ | 5.000 | 35 |
| php | PHP + Laravel | 🐘 | 20.000 | 120 |
| sql | Banco de Dados | 🗄️ | 60.000 | 450 |
| docker | Docker & DevOps | 🐳 | 200.000 | 1.800 |
| cloud | Cloud / AWS | ☁️ | 800.000 | 7.000 |
| ai | IA & ML | 🤖 | 3.000.000 | 28.000 |
| startup | Sua Startup | 🚀 | 15.000.000 | 150.000 |

Custo escala por unidade: `baseCost × 1.15 ^ quantidade`

### Upgrades (7 itens)

| id | Nome | Ícone | Custo | Mult clique | Unlock (XP total) |
|---|---|---|---|---|---|
| coffee | Café Duplo | ☕ | 50 | ×2 | 0 |
| so | Stack Overflow | 🔍 | 400 | ×2 | 50 |
| vscode | VS Code + Plugins | 💙 | 3.000 | ×3 | 500 |
| copilot | GitHub Copilot | 🧠 | 20.000 | ×5 | 5.000 |
| mentor | Mentor Sênior | 👨‍💻 | 150.000 | ×8 | 30.000 |
| boot | Bootcamp | 🏕️ | 1.000.000 | ×15 | 200.000 |
| oss | Open Source | 🌍 | 5.000.000 | ×25 | 1.000.000 |

Multiplicadores são cumulativos — comprar todos resulta em `×2×2×3×5×8×15×25` por clique.

### Níveis (10 títulos)

| XP total | Título | Emoji | Cor |
|---|---|---|---|
| 0 | Iniciante Curioso | 👶 | `#777` |
| 100 | Aprendiz HTML | 🌱 | `#e34c26` |
| 1.000 | Estilizador CSS | 🎨 | `#4158d0` |
| 5.000 | Dev JavaScript | ⚡ | `#f0db4f` |
| 20.000 | Dev Frontend | 🖥️ | `#42b883` |
| 100.000 | Full Stack Dev | 🏗️ | `#4ec9b0` |
| 500.000 | Dev Sênior | 🧠 | `#c792ea` |
| 2.000.000 | Tech Lead | 🎯 | `#ff9800` |
| 10.000.000 | CTO | 👑 | `#ffd700` |
| 100.000.000 | Lenda do Dev | 🔥 | `#ff5555` |

---

## ⭐ Sistema de Prestige

### Por que existe

A curva de custo das tecnologias (`×1.15` por unidade) cresce exponencialmente.
A partir da 7ª ou 8ª tecnologia, comprar mais de 20-30 unidades de cada fica
matematicamente inviável dentro de uma corrida normal — o XP/s não acompanha mais
o custo das próximas compras. Esse é o momento em que o prestige se torna atraente.

### Condição para ativar

O botão de Prestige só é habilitado quando o jogador atinge `totalXP ≥ 100.000`.
Abaixo disso, o bônus seria irrisório e só frustraria o jogador iniciante.

### O que o prestige faz

1. **Zera**: XP atual, XP total, contadores de tecnologias, upgrades comprados
2. **Incrementa**: `prestigeCount` (contador permanente, nunca zera)
3. **Concede**: `prestigeBonus` — multiplicador permanente aplicado em tudo

### Fórmula do bônus

```ts
// math.ts
export const calcPrestigeBonus = (count: number): number => {
  // +50% por prestige, crescimento desacelerado
  // 1 prestige → ×1.5 | 2 → ×2.25 | 5 → ×7.6 | 10 → ×57
  return Math.pow(1.5, count)
}
```

O bônus é aplicado como multiplicador global sobre XP/clique e XP/s das tecnologias:

```ts
// game.ts
gain(v: number) {
  const boosted = v * this.prestigeBonus
  this.xp    += boosted
  this.total += boosted
}
```

### UI da aba Prestige

```
┌──────────────────────────────────────────────┐
│  ⭐ PRESTIGE                                  │
│                                              │
│  Prestiges realizados: 3                     │
│  Bônus atual: ×3.37 em tudo                 │
│                                              │
│  Próximo prestige:                           │
│  ✓ Bônus aumenta para ×5.06                 │
│  ✗ XP, tecnologias e upgrades são zerados   │
│                                              │
│  Disponível a partir de 100.000 XP total    │
│  Seu total atual: 4.200.000 XP ✓            │
│                                              │
│  [ ⭐ Confirmar Prestige ]                   │
└──────────────────────────────────────────────┘
```

### Store do prestige

Separado em `stores/prestige.ts`:
- state: `count: number`, `bonus: number`
- getter: `canPrestige(totalXp)` → `totalXp >= 100_000`
- action: `doPrestige()` — incrementa count, recalcula bonus, dispara reset nos outros stores
- O `count` e `bonus` **nunca são zerados** — persistem em chave própria no localStorage

---

## 📈 Curva de dificuldade

A tabela abaixo mostra quantas unidades são viáveis por corrida sem prestige:

| Tecnologia | ~Unidades viáveis | Custo total acumulado |
|---|---|---|
| HTML | 80+ | < 10K XP |
| CSS | 60+ | < 50K XP |
| JavaScript | 40+ | < 500K XP |
| Git | 30 | ~2M XP |
| Vue/React | 20 | ~15M XP |
| PHP/Laravel | 15 | ~80M XP |
| SQL | 10 | ~500M XP |
| Docker | 7 | ~3B XP |
| Cloud | 5 | ~20B XP |
| IA & ML | 3 | barreira real |
| Startup | 1-2 | prestige obrigatório |

A partir de IA & ML sem prestige, o XP/s necessário para comprar a próxima unidade
em tempo razoável não é mais atingível — o jogador percebe naturalmente que precisa
do prestige para continuar.

---

## 🏗️ Estrutura do projeto

```
dev-journey/
├── docker-compose.yml
├── Dockerfile
├── .dockerignore
│
├── index.html                ← importa JetBrains Mono
├── vite.config.ts
├── tailwind.config.ts        ← cores e tokens do jogo
├── postcss.config.js
├── tsconfig.json
├── package.json
│
└── src/
    ├── main.ts
    ├── App.vue               ← layout, fundo, game loop
    │
    ├── assets/
    │   └── main.css          ← @tailwind + animações custom
    │
    ├── data/
    │   ├── techs.ts
    │   ├── upgrades.ts
    │   └── levels.ts
    │
    ├── stores/
    │   ├── game.ts           ← xp, total, gain, click, save/load
    │   ├── techs.ts          ← counts, buy, totalXps
    │   ├── upgrades.ts       ← owned, buy, multiplier
    │   └── prestige.ts       ← count, bonus, doPrestige
    │
    ├── composables/
    │   ├── useGameLoop.ts
    │   ├── useParticles.ts
    │   └── useLevel.ts
    │
    ├── utils/
    │   ├── format.ts
    │   └── math.ts           ← techCost + calcPrestigeBonus
    │
    └── components/
        ├── GameHeader.vue
        ├── LevelBar.vue
        ├── Clicker.vue
        ├── StatsGrid.vue
        ├── TechCard.vue
        ├── UpgradeCard.vue
        ├── PrestigePanel.vue
        └── Particle.vue
```

---

## 🐳 Docker — rodar sem instalar nada

### Dockerfile

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]
```

> `--host` é obrigatório para o Vite expor a porta fora do container.

### docker-compose.yml

```yaml
services:
  dev-journey:
    build: .
    ports:
      - "5173:5173"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development
```

O volume `/app/node_modules` evita que o bind mount sobrescreva o `node_modules`
instalado dentro do container.

### .dockerignore

```
node_modules
dist
.git
*.md
```

### Comandos

```bash
# primeira vez — build da imagem e instala deps
docker compose up --build

# demais vezes
docker compose up

# rodar em background
docker compose up -d

# ver logs
docker compose logs -f

# parar
docker compose down

# instalar nova dependência sem rebuild
docker compose exec dev-journey npm install nome-do-pacote
```

Acesso: `http://localhost:5173` — hot reload via volume mount.

---

## ⚙️ Configuração inicial

### package.json

```json
{
  "name": "dev-journey",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vue-tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "vue": "^3.4.0",
    "pinia": "^2.1.0",
    "@vueuse/core": "^10.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "typescript": "^5.0.0",
    "vite": "^5.0.0",
    "vue-tsc": "^1.8.0"
  }
}
```

### tailwind.config.ts

```ts
import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        base:    '#0c0e14',
        surface: '#0f1117',
        border:  '#1a1f2e',
        cyan:    '#00d4ff',
        neon:    '#39ff14',
        amber:   '#ff9533',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
} satisfies Config
```

### postcss.config.js

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### src/assets/main.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Apenas o que o Tailwind não cobre nativamente */

@keyframes ring-pulse {
  0%, 100% { opacity: .3; transform: scale(1); }
  50%       { opacity: .9; transform: scale(1.04); }
}

@keyframes particle-up {
  0%   { opacity: 1; transform: translateY(0) scale(1); }
  100% { opacity: 0; transform: translateY(-75px) scale(.7); }
}

.animate-ring     { animation: ring-pulse 2.5s ease-in-out infinite; }
.animate-particle { animation: particle-up 1.1s ease forwards; }

.bg-grid {
  background-image:
    linear-gradient(rgba(0,212,255,.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,212,255,.025) 1px, transparent 1px);
  background-size: 44px 44px;
}

.bg-scanlines {
  background: repeating-linear-gradient(
    0deg, transparent, transparent 3px,
    rgba(0,0,0,.04) 3px, rgba(0,0,0,.04) 4px
  );
}

.bg-radial-cyan {
  background: radial-gradient(circle, rgba(0,212,255,.08) 0%, transparent 70%);
}
```

> Regra: se existe classe Tailwind que resolve, usar ela. CSS manual só para
> `@keyframes` e gradientes complexos que não têm utilitário.

### vite.config.ts

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: { alias: { '@': resolve(__dirname, 'src') } },
  server: { host: true, port: 5173 },
})
```

### src/main.ts

```ts
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@/assets/main.css'
import App from './App.vue'

createApp(App).use(createPinia()).mount('#app')
```

---

## 📦 Passo a passo de implementação

### 1. Dados

Criar os arrays em `src/data/`. Objetos simples, sem lógica.

```ts
// data/techs.ts
export const TECHS = [
  { id: 'html', name: 'HTML', icon: '🌐', cost: 15, xps: 0.1, desc: 'A fundação de tudo' },
  // ...
]
```

### 2. Utils

`format.ts` — `fmt(n: number): string`
- ≥ 1B → `"X.XXB"` | ≥ 1M → `"X.XXM"` | ≥ 1K → `"X.XK"` | demais → `toLocaleString('pt-BR')`

`math.ts`:

```ts
export const techCost = (base: number, qty: number): number =>
  Math.floor(base * Math.pow(1.15, qty))

export const calcPrestigeBonus = (count: number): number =>
  Math.pow(1.5, count)
```

### 3. Stores

**Ordem: prestige → upgrades → techs → game**

`stores/prestige.ts`:
- state: `count: number` (persistido separado), `bonus: number` (derivado do count)
- getter: `canPrestige` — depende do `total` do game store
- action: `doPrestige()` — incrementa count, recalcula bonus, chama `game.reset()`
- Chave localStorage: `'djp-v1'` (nunca zerada)

`stores/upgrades.ts`:
- state: `owned: string[]`
- getter: `multiplier` — `owned.reduce((acc, id) => acc * UPGRADES.find(u => u.id === id)!.mult, 1)`
- action: `buy(id)`, `reset()`

`stores/techs.ts`:
- state: `counts: Record<string, number>`
- getter: `totalXps` — soma `tech.xps * (counts[tech.id] ?? 0)` para cada tech
- getter: `costFor(id)` — `techCost(tech.cost, counts[id] ?? 0)`
- action: `buy(id)`, `reset()`

`stores/game.ts`:
- state: `xp: number`, `total: number`
- getter: `clickXp` — `upgrades.multiplier * prestige.bonus`
- getter: `xps` — `techs.totalXps * prestige.bonus`
- action: `click()` → `gain(clickXp)`
- action: `gain(v)` → `xp += v; total += v`
- action: `reset()` — zera xp e total, chama reset de techs e upgrades
- Save: `useStorage('djg-v1', { xp, total })` do VueUse

### 4. Composables

`useGameLoop.ts`:

```ts
import { useIntervalFn } from '@vueuse/core'

export function useGameLoop() {
  const techs    = useTechsStore()
  const game     = useGameStore()
  const prestige = usePrestigeStore()

  useIntervalFn(() => {
    if (techs.totalXps > 0) {
      game.gain((techs.totalXps * prestige.bonus) / 20)
    }
  }, 50)
}
```

`useParticles.ts` — array reativo `{ id, x, y, value }`, `spawn(x, y, value)` remove após 1100ms

`useLevel.ts` — recebe `total`, retorna `{ current, next, pct }`

### 5. Componentes

Ordem de implementação (do mais simples ao mais complexo):

1. `Particle.vue` — props `{ x, y, value }`, classes `animate-particle` e `:style` de posição
2. `StatsGrid.vue` — leitura pura dos stores, sem interação
3. `LevelBar.vue` — usa `useLevel`, barra com `transition-all duration-500`
4. `TechCard.vue` — props tech + count + canAfford, emite `buy`
5. `UpgradeCard.vue` — props upgrade + owned + locked + canAfford, emite `buy`
6. `PrestigePanel.vue` — lê prestige store, exibe preview, botão com `window.confirm`
7. `Clicker.vue` — usa `useParticles`, 3 rings com `animate-ring` e `animation-delay` via `:style`
8. `GameHeader.vue` — lê xp e total do game store
9. `App.vue` — monta layout, instancia `useGameLoop()`

### 6. Responsividade com Tailwind — mobile-first

Escrever o estilo base para mobile e sobrescrever com prefixos de breakpoint.
Nenhum `@media` manual no código Vue — tudo via Tailwind.

| Breakpoint | Mudança |
|---|---|
| base (< 640px) | coluna única, stats 2×2, tabs overflow-x |
| `sm:` (640px) | stats 4 colunas |
| `md:` (768px) | layout dois painéis lado a lado |
| `lg:` (1024px) | painel esquerdo levemente mais largo |

Padrão de classes de responsividade mais usadas no projeto:

```
flex-col md:flex-row
w-full md:w-72 lg:w-80
grid-cols-2 sm:grid-cols-4 md:grid-cols-2
text-5xl md:text-6xl
p-3 md:p-4
```

### 7. Persistência

- Save do jogo: `useStorage('djg-v1', defaultState)` no `game.ts`
- Save do prestige: `useStorage('djp-v1', { count: 0 })` no `prestige.ts`
- VueUse sincroniza automaticamente com o localStorage a cada mudança
- Versionar chaves para migração limpa ao mudar estrutura

---

## ✅ Checklist

**Setup**
- [ ] Docker rodando com hot reload em `localhost:5173`
- [ ] Tailwind configurado com tokens de cor e fonte
- [ ] JetBrains Mono carregando
- [ ] Animações custom no `main.css`

**Dados e lógica**
- [ ] Arrays em `/data` criados
- [ ] `fmt`, `techCost` e `calcPrestigeBonus` funcionando
- [ ] Store `prestige` com count persistido em chave separada
- [ ] Store `upgrades` com multiplicador cumulativo correto
- [ ] Store `techs` com custo escalonado e xps calculado
- [ ] Store `game` aplicando bônus de prestige no gain
- [ ] Game loop idle funcionando a 50ms

**Interface**
- [ ] Clicker com animação de clique e partículas
- [ ] Rings pulsando com delays escalonados
- [ ] Barra de nível com cor dinâmica e transição suave
- [ ] Cards de tecnologia com estados ok/no/comprado
- [ ] Cards de upgrade com estados disponível/locked/ativo
- [ ] Aba Prestige com preview do próximo bônus
- [ ] Botão prestige habilitado só após 100K XP total
- [ ] Confirmação antes de executar prestige

**Responsividade**
- [ ] Mobile (< 640px): coluna única, stats 2×2
- [ ] Tablet (640px): stats 4 colunas
- [ ] Desktop (768px+): dois painéis lado a lado
- [ ] Tabs com scroll horizontal em telas pequenas
- [ ] Nenhum `@media` manual fora do `main.css`

**Persistência**
- [ ] Save do jogo persiste entre reloads
- [ ] Save do prestige persiste entre reloads
- [ ] Reset limpa jogo mas mantém prestige

---

## 🔥 Melhorias futuras (fora do escopo inicial)

- Achievements desbloqueáveis por marcos
- Sons de clique e de compra
- Animação de level up em tela cheia
- Export/import de save em JSON
- Histórico de prestiges com data e bônus conquistado
