import { computed, type Ref } from 'vue'
import { LEVELS, LEVEL_TECH_THRESHOLD } from '@/data/levels'

export interface LevelInfo {
  current: typeof LEVELS[number]
  next: typeof LEVELS[number] | null
  pct: number
  index: number
}

/**
 * Calcula o nível atual do jogador com base nas techs compradas.
 * Para subir de nível, precisa ter ≥ LEVEL_TECH_THRESHOLD (100) de cada tech requerida.
 */
export function useLevel(counts: Record<string, number>) {
  return computed<LevelInfo>(() => {
    let idx = 0

    for (let i = LEVELS.length - 1; i >= 0; i--) {
      const level = LEVELS[i]
      const meetsRequirements = level.requiredTechs.every(
        techId => (counts[techId] ?? 0) >= LEVEL_TECH_THRESHOLD
      )
      if (meetsRequirements) {
        idx = i
        break
      }
    }

    const current = LEVELS[idx]
    const next    = idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null

    // Calcular progresso até o próximo nível
    let pct = 100
    if (next) {
      // Progresso baseado na tech que falta completar
      const missingTechs = next.requiredTechs.filter(
        techId => (counts[techId] ?? 0) < LEVEL_TECH_THRESHOLD
      )
      if (missingTechs.length > 0) {
        // Progresso da primeira tech faltante
        const firstMissing = missingTechs[0]
        const currentCount = counts[firstMissing] ?? 0
        pct = Math.min((currentCount / LEVEL_TECH_THRESHOLD) * 100, 99.9)
      }
    }

    return { current, next, pct, index: idx }
  })
}
