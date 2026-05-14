import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useStorage } from '@vueuse/core'
import { calcPrestigeBonus, calcPrestigePoints } from '@/utils/math'

/**
 * Prestige — Sistema de Lackeys baseado no "You are Illuminati"
 *
 * Lackeys = 150 × sqrt(Total / 10^9)
 * Bônus = 1 + (lackeys × 0.03)  → +3% por lackey
 *
 * Threshold: 1B XP total para primeiro prestige
 */
const STORAGE_KEY = 'djp-v3'

export const usePrestigeStore = defineStore('prestige', () => {
  const saved = useStorage(STORAGE_KEY, { lackeys: 0 })

  const lackeys = ref(saved.value.lackeys)
  const bonus = ref(calcPrestigeBonus(lackeys.value))

  /** Mínimo de 1B XP total para ativar prestige */
  const PRESTIGE_THRESHOLD = 1_000_000_000

  function canPrestige(totalXp: number): boolean {
    return totalXp >= PRESTIGE_THRESHOLD
  }

  /** Lackeys que serão ganhos ao fazer prestige agora */
  function lackeysForPrestige(totalXp: number): number {
    return calcPrestigePoints(totalXp)
  }

  /** Bônus após o próximo prestige */
  function nextBonusFor(totalXp: number): number {
    const newLackeys = calcPrestigePoints(totalXp)
    return calcPrestigeBonus(lackeys.value + newLackeys)
  }

  function doPrestige(totalXp: number) {
    const newLackeys = calcPrestigePoints(totalXp)
    lackeys.value += Math.max(1, newLackeys)
    bonus.value = calcPrestigeBonus(lackeys.value)
    saved.value = { lackeys: lackeys.value }
  }

  function hydrate() {
    lackeys.value = saved.value.lackeys
    bonus.value = calcPrestigeBonus(lackeys.value)
  }

  return {
    lackeys,
    bonus,
    PRESTIGE_THRESHOLD,
    canPrestige,
    lackeysForPrestige,
    nextBonusFor,
    doPrestige,
    hydrate,
  }
})
