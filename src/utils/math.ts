/**
 * Calcula o custo escalonado de uma tecnologia.
 * Custo cresce exponencialmente: baseCost × 1.15^qty
 * (Exato do MD: Multiplicador_Custo = 1.15)
 */
export function techCost(base: number, qty: number): number {
  return Math.floor(base * Math.pow(1.15, qty))
}

/**
 * Prestige — Sistema de Lackeys baseado no "You are Illuminati"
 *
 * Fórmula do MD: Lackeys = 150 × sqrt(Total / 10^15)
 * Adaptada: Pontos = 150 × sqrt(Total / 10^9)
 * (Usamos 10^9 em vez de 10^15 porque nosso jogo tem escala menor no início)
 *
 * Primeiro prestige viável com ~1B de XP total → ganha ~4-5 pontos
 */
export function calcPrestigePoints(totalXp: number): number {
  if (totalXp < 1_000_000_000) return 0  // 1B mínimo
  return Math.floor(150 * Math.sqrt(totalXp / 1_000_000_000))
}

/**
 * Bônus dos Lackeys — baseado no MD:
 * "Cada Lackey concede +3% nos lucros"
 * Bônus_Total = 1 + (Lackeys × 0.03)
 *
 * Exemplos:
 *   0 lackeys → ×1.00 (sem bônus)
 *   10 lackeys → ×1.30
 *   50 lackeys → ×2.50
 *   100 lackeys → ×4.00
 *   500 lackeys → ×16.00
 *   1000 lackeys → ×31.00
 */
export function calcPrestigeBonus(lackeys: number): number {
  return 1 + (lackeys * 0.03)
}

/**
 * Calcula o tempo efetivo de um ciclo de produção.
 * O tempo base é dividido pelos milestones de tempo.
 * NÃO reduz por quantidade — apenas milestones controlam velocidade
 * (como no Illuminati, onde o tempo é fixo exceto por milestones/upgrades).
 */
export function calcEffectiveTime(
  baseTime: number,
  _count: number,
  timeDivisor: number
): number {
  const effective = baseTime / timeDivisor
  // Mínimo de 0.05s (produção "instantânea" como no Illuminati)
  return Math.max(effective, 0.05)
}

/**
 * Calcula o XP efetivo por ciclo.
 * Base × milestoneQty × knowledgeMult × prestigeBonus
 */
export function calcEffectiveXp(
  xpPerCycle: number,
  quantityMult: number,
  knowledgeMult: number,
  prestigeBonus: number
): number {
  return xpPerCycle * quantityMult * knowledgeMult * prestigeBonus
}
