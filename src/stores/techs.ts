import { defineStore } from 'pinia'
import { reactive, computed, ref } from 'vue'
import { TECHS } from '@/data/techs'
import { techCost, calcEffectiveTime, calcEffectiveXp } from '@/utils/math'
import { getQuantityMultiplier, getTimeMultiplier } from '@/data/milestones'
import { useUpgradesStore } from './upgrades'
import { usePrestigeStore } from './prestige'

export const useTechsStore = defineStore('techs', () => {
  const upgrades = useUpgradesStore()
  const prestige = usePrestigeStore()

  /** Quantidade comprada de cada tech */
  const counts = reactive<Record<string, number>>(
    Object.fromEntries(TECHS.map(t => [t.id, 0]))
  )

  /** Progresso do timer de cada tech (0.0 → 1.0) */
  const timers = reactive<Record<string, number>>(
    Object.fromEntries(TECHS.map(t => [t.id, 0]))
  )

  /** XP gerado por segundo (calculado como média real) */
  const realXps = ref(0)
  const _xpBuffer: number[] = []
  const _xpBufferTime = ref(0)

  /** Quantidade total de tecnologias compradas */
  const totalCount = computed(() =>
    Object.values(counts).reduce((sum, c) => sum + c, 0)
  )

  /** Custo atual para comprar mais uma unidade de uma tecnologia */
  function costFor(id: string): number {
    const tech = TECHS.find(t => t.id === id)
    if (!tech) return Infinity
    return techCost(tech.cost, counts[id] ?? 0)
  }

  /** Tempo efetivo do ciclo para uma tech (em segundos) */
  function effectiveTimeFor(id: string): number {
    const tech = TECHS.find(t => t.id === id)
    if (!tech) return Infinity
    const count = counts[id] ?? 0
    if (count <= 0) return tech.baseTime
    const timeMult = getTimeMultiplier(count)
    return calcEffectiveTime(tech.baseTime, count, timeMult)
  }

  /** XP efetivo por ciclo para uma tech */
  function effectiveXpFor(id: string): number {
    const tech = TECHS.find(t => t.id === id)
    if (!tech) return 0
    const count = counts[id] ?? 0
    if (count <= 0) return 0
    const qtyMult = getQuantityMultiplier(count)
    const knowledgeMult = upgrades.knowledgeMultiplierFor(id)
    return calcEffectiveXp(tech.xpPerCycle, qtyMult, knowledgeMult, prestige.bonus)
  }

  /** XP/s teórico total */
  const theoreticalXps = computed(() => {
    let total = 0
    for (const tech of TECHS) {
      const count = counts[tech.id] ?? 0
      if (count <= 0) continue
      const xpPerCycle = effectiveXpFor(tech.id)
      const time = effectiveTimeFor(tech.id)
      total += xpPerCycle / time
    }
    return total
  })

  /**
   * Avança todos os timers pelo delta em segundos.
   * Retorna o XP total ganho neste tick.
   */
  function tick(deltaSeconds: number): number {
    let totalGained = 0

    for (const tech of TECHS) {
      const count = counts[tech.id] ?? 0
      if (count <= 0) continue

      const cycleTime = effectiveTimeFor(tech.id)
      const xpPerCycle = effectiveXpFor(tech.id)

      const progress = deltaSeconds / cycleTime
      timers[tech.id] = (timers[tech.id] ?? 0) + progress

      while (timers[tech.id] >= 1) {
        timers[tech.id] -= 1
        totalGained += xpPerCycle
      }
    }

    // Atualizar XP/s real (média dos últimos 3 segundos)
    _xpBuffer.push(totalGained)
    _xpBufferTime.value += deltaSeconds
    if (_xpBufferTime.value >= 3) {
      const totalInBuffer = _xpBuffer.reduce((a, b) => a + b, 0)
      realXps.value = totalInBuffer / _xpBufferTime.value
      _xpBuffer.length = 0
      _xpBufferTime.value = 0
    }

    return totalGained
  }

  /**
   * Simula produção offline (avança timers em lote).
   */
  function simulateOffline(seconds: number): number {
    let totalGained = 0

    for (const tech of TECHS) {
      const count = counts[tech.id] ?? 0
      if (count <= 0) continue

      const cycleTime = effectiveTimeFor(tech.id)
      const xpPerCycle = effectiveXpFor(tech.id)

      const remainingProgress = timers[tech.id] ?? 0
      const totalTime = seconds + (remainingProgress * cycleTime)
      const completedCycles = Math.floor(totalTime / cycleTime)
      const leftoverTime = totalTime - (completedCycles * cycleTime)

      totalGained += completedCycles * xpPerCycle
      timers[tech.id] = leftoverTime / cycleTime
    }

    return totalGained
  }

  function buy(id: string) {
    if (counts[id] !== undefined) {
      counts[id]++
    }
  }

  function reset() {
    for (const key of Object.keys(counts)) {
      counts[key] = 0
      timers[key] = 0
    }
    realXps.value = 0
    _xpBuffer.length = 0
    _xpBufferTime.value = 0
  }

  function loadState(state: Record<string, number>) {
    for (const [key, value] of Object.entries(state)) {
      if (counts[key] !== undefined) {
        counts[key] = value
      }
    }
  }

  function loadTimers(state: Record<string, number>) {
    for (const [key, value] of Object.entries(state)) {
      if (timers[key] !== undefined) {
        timers[key] = value
      }
    }
  }

  return {
    counts,
    timers,
    realXps,
    totalCount,
    theoreticalXps,
    costFor,
    effectiveTimeFor,
    effectiveXpFor,
    tick,
    simulateOffline,
    buy,
    reset,
    loadState,
    loadTimers,
  }
})
