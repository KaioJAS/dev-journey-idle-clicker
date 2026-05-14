export type MilestoneType = 'quantity' | 'time'

export interface Milestone {
  qty: number
  type: MilestoneType
  label: string
}

/**
 * Milestones baseados exatamente no "You are Illuminati":
 * Marcos em 25, 50, 100, 200, 300, 400, 500, e depois a cada 100.
 * Cada marco ×2 lucro OU ×2 velocidade (alternando).
 *
 * No nosso jogo: alternamos Q/T conforme o pedido do user:
 *   5-Q, 10-Q, 25-T, 50-Q, 100-T (originais)
 *   + 200-Q, 300-T, 400-Q, 500-T (extendidos do Illuminati)
 *   + 600-Q, 700-T, 800-Q, 900-T, 1000-Q (late game)
 */
export const MILESTONES: Milestone[] = [
  { qty: 5,    type: 'quantity', label: '5' },
  { qty: 10,   type: 'quantity', label: '10' },
  { qty: 25,   type: 'time',    label: '25' },
  { qty: 50,   type: 'quantity', label: '50' },
  { qty: 100,  type: 'time',    label: '100' },
  { qty: 200,  type: 'quantity', label: '200' },
  { qty: 300,  type: 'time',    label: '300' },
  { qty: 400,  type: 'quantity', label: '400' },
  { qty: 500,  type: 'time',    label: '500' },
  { qty: 600,  type: 'quantity', label: '600' },
  { qty: 700,  type: 'time',    label: '700' },
  { qty: 800,  type: 'quantity', label: '800' },
  { qty: 900,  type: 'time',    label: '900' },
  { qty: 1000, type: 'quantity', label: '1K' },
]

/**
 * Calcula o multiplicador de quantidade (XP por ciclo).
 * Cada milestone de tipo 'quantity' atingido dá ×2.
 */
export function getQuantityMultiplier(count: number): number {
  let mult = 1
  for (const m of MILESTONES) {
    if (m.type === 'quantity' && count >= m.qty) {
      mult *= 2
    }
  }
  return mult
}

/**
 * Calcula o divisor de tempo do ciclo.
 * Cada milestone de tipo 'time' atingido divide o tempo por 2.
 */
export function getTimeMultiplier(count: number): number {
  let div = 1
  for (const m of MILESTONES) {
    if (m.type === 'time' && count >= m.qty) {
      div *= 2
    }
  }
  return div
}

/**
 * Retorna quais milestones foram atingidos para uma dada quantidade.
 */
export function getReachedMilestones(count: number): Milestone[] {
  return MILESTONES.filter(m => count >= m.qty)
}

/**
 * Retorna o próximo milestone a atingir.
 */
export function getNextMilestone(count: number): Milestone | null {
  return MILESTONES.find(m => count < m.qty) ?? null
}
