export interface Level {
  title: string
  emoji: string
  color: string
  /** IDs das techs que precisam ter 100+ unidades para atingir este nível */
  requiredTechs: string[]
}

export const LEVELS: Level[] = [
  { title: 'Iniciante Curioso',  emoji: '👶', color: '#777',    requiredTechs: [] },
  { title: 'Aprendiz HTML',      emoji: '🌱', color: '#e34c26', requiredTechs: ['html'] },
  { title: 'Estilizador CSS',    emoji: '🎨', color: '#4158d0', requiredTechs: ['html', 'css'] },
  { title: 'Dev JavaScript',     emoji: '⚡', color: '#f0db4f', requiredTechs: ['html', 'css', 'js'] },
  { title: 'Dev Frontend Jr',    emoji: '🖥️', color: '#42b883', requiredTechs: ['html', 'css', 'js', 'git'] },
  { title: 'Dev Frontend',       emoji: '💻', color: '#61dafb', requiredTechs: ['html', 'css', 'js', 'git', 'vue'] },
  { title: 'Full Stack Dev',     emoji: '🏗️', color: '#4ec9b0', requiredTechs: ['html', 'css', 'js', 'git', 'vue', 'php'] },
  { title: 'Dev Sênior',         emoji: '🧠', color: '#c792ea', requiredTechs: ['html', 'css', 'js', 'git', 'vue', 'php', 'sql'] },
  { title: 'Tech Lead',          emoji: '🎯', color: '#ff9800', requiredTechs: ['html', 'css', 'js', 'git', 'vue', 'php', 'sql', 'docker'] },
  { title: 'CTO',                emoji: '👑', color: '#ffd700', requiredTechs: ['html', 'css', 'js', 'git', 'vue', 'php', 'sql', 'docker', 'cloud'] },
  { title: 'Lenda do Dev',       emoji: '🔥', color: '#ff5555', requiredTechs: ['html', 'css', 'js', 'git', 'vue', 'php', 'sql', 'docker', 'cloud', 'ai', 'startup'] },
]

/** Quantidade mínima de cada tech para progredir de nível */
export const LEVEL_TECH_THRESHOLD = 100
