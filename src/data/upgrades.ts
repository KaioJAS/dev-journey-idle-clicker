/**
 * Upgrades + Conhecimentos — tudo na mesma aba "Upgrades & Conhecimentos"
 *
 * Dois tipos:
 * - 'upgrade': Multiplicador de clique (compra única)
 * - 'knowledge': Multiplicador ×3 de produção para uma tech específica (compra única)
 *
 * Métricas inspiradas em "You are Illuminati":
 * - Upgrades de "Pessoas" = nossos upgrades de clique
 * - Upgrades por produtor = nossos conhecimentos (cada ×3 no lucro)
 *
 * Progressão de conhecimentos: cada tier de tech fica ~10× mais caro.
 * Prestige é a única forma rápida de progredir.
 */

export type UpgradeType = 'upgrade' | 'knowledge'

export interface Upgrade {
  id: string
  type: UpgradeType
  name: string
  icon: string
  cost: number
  mult: number
  unlock: number     // XP total mínimo para desbloquear (0 = sempre disponível)
  desc: string
  techId?: string    // para 'knowledge': qual tech este item multiplica
}

export const UPGRADES: Upgrade[] = [
  // ═══════════════════════════════════════════
  // UPGRADES DE CLIQUE (tipo 'upgrade')
  // Seguem progressão similar aos upgrades de Pessoas do Illuminati
  // ═══════════════════════════════════════════
  { id: 'coffee',   type: 'upgrade', name: 'Café Duplo',          icon: '☕', cost: 50,              mult: 2,  unlock: 0,              desc: 'Dobra a concentração' },
  { id: 'so',       type: 'upgrade', name: 'Stack Overflow',      icon: '🔍', cost: 500,            mult: 2,  unlock: 100,            desc: 'Respostas para tudo' },
  { id: 'vscode',   type: 'upgrade', name: 'VS Code + Plugins',   icon: '💙', cost: 5_000,          mult: 3,  unlock: 1_000,          desc: 'IDE turbinada' },
  { id: 'copilot',  type: 'upgrade', name: 'GitHub Copilot',      icon: '🧠', cost: 50_000,         mult: 3,  unlock: 10_000,         desc: 'IA que programa com você' },
  { id: 'mentor',   type: 'upgrade', name: 'Mentor Sênior',       icon: '👨‍💻', cost: 500_000,       mult: 5,  unlock: 100_000,        desc: 'Orientação especializada' },
  { id: 'boot',     type: 'upgrade', name: 'Bootcamp',            icon: '🏕️', cost: 5_000_000,     mult: 5,  unlock: 1_000_000,      desc: 'Imersão intensiva' },
  { id: 'oss',      type: 'upgrade', name: 'Open Source',         icon: '🌍', cost: 50_000_000,     mult: 10, unlock: 10_000_000,     desc: 'Contribuição global' },
  { id: 'speaker',  type: 'upgrade', name: 'Tech Speaker',        icon: '🎤', cost: 500_000_000,    mult: 10, unlock: 100_000_000,    desc: 'Palestrante internacional' },
  { id: 'angel',    type: 'upgrade', name: 'Angel Investor',      icon: '👼', cost: 5_000_000_000,  mult: 15, unlock: 1_000_000_000,  desc: 'Investindo em startups' },

  // ═══════════════════════════════════════════
  // CONHECIMENTOS — HTML (tier 1)
  // Custo base tech: 4 → Knowledge: ~25K, 100K, 500K
  // Custo ~6000× a 125000× o custo base (caro!)
  // ═══════════════════════════════════════════
  { id: 'html-div',       type: 'knowledge', techId: 'html', name: 'Divs & Estrutura',     icon: '📦', cost: 25_000,          mult: 3, unlock: 5_000,          desc: 'Domínio de layout com divs' },
  { id: 'html-semantic',  type: 'knowledge', techId: 'html', name: 'HTML5 Semântico',      icon: '🏗️', cost: 100_000,        mult: 3, unlock: 25_000,         desc: 'Tags semânticas modernas' },
  { id: 'html-seo',       type: 'knowledge', techId: 'html', name: 'SEO Básico',           icon: '🔎', cost: 500_000,         mult: 3, unlock: 100_000,        desc: 'Meta tags e acessibilidade' },

  // ═══════════════════════════════════════════
  // CONHECIMENTOS — CSS (tier 2, ~10× mais caro que HTML)
  // ═══════════════════════════════════════════
  { id: 'css-flex',       type: 'knowledge', techId: 'css',  name: 'Flexbox',              icon: '📐', cost: 250_000,         mult: 3, unlock: 50_000,         desc: 'Layout flexível' },
  { id: 'css-grid',       type: 'knowledge', techId: 'css',  name: 'CSS Grid',             icon: '🧩', cost: 1_000_000,      mult: 3, unlock: 250_000,        desc: 'Layout em grade' },
  { id: 'css-anim',       type: 'knowledge', techId: 'css',  name: 'Animações CSS',        icon: '✨', cost: 5_000_000,      mult: 3, unlock: 1_000_000,      desc: 'Transições e keyframes' },

  // ═══════════════════════════════════════════
  // CONHECIMENTOS — JavaScript (tier 3, ~10× mais caro que CSS)
  // ═══════════════════════════════════════════
  { id: 'js-async',       type: 'knowledge', techId: 'js',   name: 'Async/Await',          icon: '⏳', cost: 2_500_000,      mult: 3, unlock: 500_000,        desc: 'Programação assíncrona' },
  { id: 'js-ts',          type: 'knowledge', techId: 'js',   name: 'TypeScript',           icon: '🔷', cost: 10_000_000,     mult: 3, unlock: 2_500_000,      desc: 'Tipagem estática' },
  { id: 'js-patterns',    type: 'knowledge', techId: 'js',   name: 'Design Patterns',      icon: '🎯', cost: 50_000_000,     mult: 3, unlock: 10_000_000,     desc: 'Padrões de projeto' },

  // ═══════════════════════════════════════════
  // CONHECIMENTOS — Git (tier 4, ~10× mais caro que JS)
  // Aqui o jogador provavelmente TRAVA sem prestige
  // ═══════════════════════════════════════════
  { id: 'git-branch',     type: 'knowledge', techId: 'git',  name: 'Branching',            icon: '🌿', cost: 25_000_000,     mult: 3, unlock: 5_000_000,      desc: 'Estratégias de branch' },
  { id: 'git-ci',         type: 'knowledge', techId: 'git',  name: 'CI/CD Pipelines',      icon: '🔄', cost: 100_000_000,    mult: 3, unlock: 25_000_000,     desc: 'Integração contínua' },
  { id: 'git-mono',       type: 'knowledge', techId: 'git',  name: 'Monorepo',             icon: '📁', cost: 500_000_000,    mult: 3, unlock: 100_000_000,    desc: 'Gerenciamento de monorepo' },

  // ═══════════════════════════════════════════
  // CONHECIMENTOS — Vue/React (tier 5)
  // ═══════════════════════════════════════════
  { id: 'vue-comp',       type: 'knowledge', techId: 'vue',  name: 'Composables/Hooks',    icon: '🪝', cost: 250_000_000,    mult: 3, unlock: 50_000_000,     desc: 'Lógica reutilizável' },
  { id: 'vue-state',      type: 'knowledge', techId: 'vue',  name: 'State Management',     icon: '🗃️', cost: 1_000_000_000, mult: 3, unlock: 250_000_000,    desc: 'Pinia / Redux' },
  { id: 'vue-ssr',        type: 'knowledge', techId: 'vue',  name: 'SSR / Nuxt / Next',    icon: '🌐', cost: 5_000_000_000,  mult: 3, unlock: 1_000_000_000,  desc: 'Renderização no servidor' },

  // ═══════════════════════════════════════════
  // CONHECIMENTOS — PHP + Laravel (tier 6)
  // ═══════════════════════════════════════════
  { id: 'php-eloquent',   type: 'knowledge', techId: 'php',  name: 'Eloquent ORM',         icon: '💎', cost: 2_500_000_000,  mult: 3, unlock: 500_000_000,    desc: 'Mapeamento objeto-relacional' },
  { id: 'php-queue',      type: 'knowledge', techId: 'php',  name: 'Queues & Jobs',        icon: '📬', cost: 10_000_000_000, mult: 3, unlock: 2_500_000_000,  desc: 'Processamento em fila' },
  { id: 'php-api',        type: 'knowledge', techId: 'php',  name: 'API Resources',        icon: '🔗', cost: 50_000_000_000, mult: 3, unlock: 10_000_000_000, desc: 'APIs RESTful robustas' },

  // ═══════════════════════════════════════════
  // CONHECIMENTOS — SQL (tier 7)
  // ═══════════════════════════════════════════
  { id: 'sql-index',      type: 'knowledge', techId: 'sql',  name: 'Indexação',            icon: '📊', cost: 25_000_000_000,  mult: 3, unlock: 5_000_000_000,   desc: 'Otimização de queries' },
  { id: 'sql-nosql',      type: 'knowledge', techId: 'sql',  name: 'NoSQL',                icon: '🍃', cost: 100_000_000_000, mult: 3, unlock: 25_000_000_000,  desc: 'Redis, MongoDB' },
  { id: 'sql-sharding',   type: 'knowledge', techId: 'sql',  name: 'Sharding',             icon: '🔀', cost: 500_000_000_000, mult: 3, unlock: 100_000_000_000, desc: 'Distribuição de dados' },

  // ═══════════════════════════════════════════
  // CONHECIMENTOS — Docker (tier 8)
  // ═══════════════════════════════════════════
  { id: 'docker-compose', type: 'knowledge', techId: 'docker', name: 'Docker Compose',     icon: '🐙', cost: 250_000_000_000,   mult: 3, unlock: 50_000_000_000,   desc: 'Orquestração local' },
  { id: 'docker-k8s',     type: 'knowledge', techId: 'docker', name: 'Kubernetes',          icon: '☸️', cost: 1_000_000_000_000, mult: 3, unlock: 250_000_000_000,  desc: 'Orquestração de containers' },
  { id: 'docker-mesh',    type: 'knowledge', techId: 'docker', name: 'Service Mesh',        icon: '🕸️', cost: 5_000_000_000_000, mult: 3, unlock: 1_000_000_000_000, desc: 'Istio e observabilidade' },

  // ═══════════════════════════════════════════
  // CONHECIMENTOS — Cloud (tier 9)
  // ═══════════════════════════════════════════
  { id: 'cloud-lambda',   type: 'knowledge', techId: 'cloud', name: 'Serverless',           icon: '⚡', cost: 2_500_000_000_000,  mult: 3, unlock: 500_000_000_000,    desc: 'Lambda / Cloud Functions' },
  { id: 'cloud-iac',      type: 'knowledge', techId: 'cloud', name: 'IaC / Terraform',      icon: '🏗️', cost: 10_000_000_000_000, mult: 3, unlock: 2_500_000_000_000,  desc: 'Infraestrutura como código' },
  { id: 'cloud-multi',    type: 'knowledge', techId: 'cloud', name: 'Multi-Cloud',          icon: '🌍', cost: 50_000_000_000_000, mult: 3, unlock: 10_000_000_000_000, desc: 'AWS + GCP + Azure' },

  // ═══════════════════════════════════════════
  // CONHECIMENTOS — IA & ML (tier 10)
  // ═══════════════════════════════════════════
  { id: 'ai-neural',      type: 'knowledge', techId: 'ai',   name: 'Redes Neurais',        icon: '🧬', cost: 25_000_000_000_000,   mult: 3, unlock: 5_000_000_000_000,    desc: 'Deep Learning' },
  { id: 'ai-llm',         type: 'knowledge', techId: 'ai',   name: 'LLMs',                 icon: '🤖', cost: 100_000_000_000_000,  mult: 3, unlock: 25_000_000_000_000,   desc: 'Modelos de linguagem' },
  { id: 'ai-agents',      type: 'knowledge', techId: 'ai',   name: 'AI Agents',            icon: '🕵️', cost: 500_000_000_000_000,  mult: 3, unlock: 100_000_000_000_000,  desc: 'Agentes autônomos' },

  // ═══════════════════════════════════════════
  // CONHECIMENTOS — Startup (tier 11 — endgame)
  // ═══════════════════════════════════════════
  { id: 'startup-mvp',    type: 'knowledge', techId: 'startup', name: 'MVP',                icon: '🎯', cost: 250_000_000_000_000,   mult: 3, unlock: 50_000_000_000_000,    desc: 'Produto mínimo viável' },
  { id: 'startup-scale',  type: 'knowledge', techId: 'startup', name: 'Escala',             icon: '📈', cost: 1_000_000_000_000_000,  mult: 3, unlock: 250_000_000_000_000,   desc: 'Milhões de usuários' },
  { id: 'startup-ipo',    type: 'knowledge', techId: 'startup', name: 'IPO',                icon: '💰', cost: 5_000_000_000_000_000,  mult: 3, unlock: 1_000_000_000_000_000, desc: 'Abertura de capital' },
]

/** Retorna só os upgrades de clique */
export function getClickUpgrades(): Upgrade[] {
  return UPGRADES.filter(u => u.type === 'upgrade')
}

/** Retorna só os conhecimentos */
export function getKnowledgeUpgrades(): Upgrade[] {
  return UPGRADES.filter(u => u.type === 'knowledge')
}

/** Retorna conhecimentos de uma tech específica */
export function getKnowledgeForTech(techId: string): Upgrade[] {
  return UPGRADES.filter(u => u.type === 'knowledge' && u.techId === techId)
}
