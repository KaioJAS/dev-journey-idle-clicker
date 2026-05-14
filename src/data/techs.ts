export interface Tech {
  id: string
  name: string
  icon: string
  cost: number        // custo base da primeira unidade
  baseTime: number    // segundos para completar 1 ciclo
  xpPerCycle: number  // XP produzido ao completar 1 ciclo
  desc: string
}

/**
 * Produtores mapeados 1:1 da mecânica "You are Illuminati".
 *
 * Proporções seguidas do MD de métricas:
 * - Custo base cresce ~12× entre tiers (como no Illuminati)
 * - Tempo base cresce progressivamente (0.6→3→6→12→24→96→384→1536→6144→30720)
 *   Aqui adaptado: 0.6→3→6→12→24→96→384→1536→6144→24576→86400
 * - XP/ciclo escala como lucro base do Illuminati
 * - Custo por unidade: base × 1.15^N (exato do MD)
 */
export const TECHS: Tech[] = [
  // Custo:4   Lucro:1       Tempo:0.6s  → PPS: 1.67
  { id: 'html',    name: 'HTML',            icon: '🌐', cost: 4,            baseTime: 0.6,    xpPerCycle: 1,             desc: 'A fundação de tudo' },
  // Custo:60  Lucro:60      Tempo:3s    → PPS: 20
  { id: 'css',     name: 'CSS',             icon: '🎨', cost: 60,           baseTime: 3,      xpPerCycle: 60,            desc: 'Deixando tudo bonito' },
  // Custo:720 Lucro:540     Tempo:6s    → PPS: 90
  { id: 'js',      name: 'JavaScript',      icon: '⚡', cost: 720,          baseTime: 6,      xpPerCycle: 540,           desc: 'Lógica e interatividade' },
  // Custo:8640 Lucro:4320   Tempo:12s   → PPS: 360
  { id: 'git',     name: 'Git & GitHub',    icon: '🐙', cost: 8_640,        baseTime: 12,     xpPerCycle: 4_320,         desc: 'Versionamento de código' },
  // Custo:103680 Lucro:51840 Tempo:24s  → PPS: 2160
  { id: 'vue',     name: 'Vue / React',     icon: '⚛️', cost: 103_680,      baseTime: 24,     xpPerCycle: 51_840,        desc: 'Frameworks modernos' },
  // Custo:1244160 Lucro:622080 Tempo:96s → PPS: 6480
  { id: 'php',     name: 'PHP + Laravel',   icon: '🐘', cost: 1_244_160,    baseTime: 96,     xpPerCycle: 622_080,       desc: 'Backend robusto' },
  // Custo:14929920 Lucro:7464960 Tempo:384s → PPS: 19440
  { id: 'sql',     name: 'Banco de Dados',  icon: '🗄️', cost: 14_929_920,   baseTime: 384,    xpPerCycle: 7_464_960,     desc: 'Persistência e queries' },
  // Custo:179159040 Lucro:89579520 Tempo:1536s → PPS: 58320
  { id: 'docker',  name: 'Docker & DevOps', icon: '🐳', cost: 179_159_040,  baseTime: 1536,   xpPerCycle: 89_579_520,    desc: 'Containerização e CI/CD' },
  // Custo:2149908480 Lucro:1074954240 Tempo:6144s → PPS: 174960
  { id: 'cloud',   name: 'Cloud / AWS',     icon: '☁️', cost: 2_149_908_480,  baseTime: 6144,   xpPerCycle: 1_074_954_240,   desc: 'Infraestrutura escalável' },
  // Custo:25798901760 Lucro:12899450880 Tempo:30720s → PPS: 419904
  { id: 'ai',      name: 'IA & ML',         icon: '🤖', cost: 25_798_901_760, baseTime: 30720,  xpPerCycle: 12_899_450_880,  desc: 'Inteligência artificial' },
  // Endgame: ~12× do anterior
  { id: 'startup', name: 'Sua Startup',     icon: '🚀', cost: 309_586_821_120, baseTime: 86400,  xpPerCycle: 154_793_410_560, desc: 'Sua própria empresa tech' },
]
