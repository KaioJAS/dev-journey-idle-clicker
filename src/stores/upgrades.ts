import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { UPGRADES, getKnowledgeForTech, type Upgrade } from '@/data/upgrades'

/**
 * Store unificado para Upgrades + Conhecimentos.
 * Ambos são compras únicas na mesma aba.
 */
export const useUpgradesStore = defineStore('upgrades', () => {
  const owned = ref<string[]>([])

  /** Multiplicador cumulativo dos upgrades de CLIQUE */
  const clickMultiplier = computed(() =>
    owned.value.reduce((acc, id) => {
      const upgrade = UPGRADES.find(u => u.id === id)
      return (upgrade && upgrade.type === 'upgrade') ? acc * upgrade.mult : acc
    }, 1)
  )

  /**
   * Multiplicador de knowledge para uma tech específica.
   * Base 1 × (mult de cada knowledge comprado para esta tech).
   */
  function knowledgeMultiplierFor(techId: string): number {
    const techKnowledge = getKnowledgeForTech(techId)
    let mult = 1
    for (const k of techKnowledge) {
      if (owned.value.includes(k.id)) {
        mult *= k.mult
      }
    }
    return mult
  }

  /** Total de conhecimentos comprados */
  const knowledgeCount = computed(() =>
    owned.value.filter(id => {
      const u = UPGRADES.find(x => x.id === id)
      return u?.type === 'knowledge'
    }).length
  )

  function isUnlocked(upgrade: Upgrade, totalXp: number): boolean {
    return totalXp >= upgrade.unlock
  }

  function isOwned(id: string): boolean {
    return owned.value.includes(id)
  }

  function buy(id: string) {
    if (!owned.value.includes(id)) {
      owned.value.push(id)
    }
  }

  function reset() {
    owned.value = []
  }

  function loadState(state: string[]) {
    owned.value = state
  }

  return {
    owned,
    clickMultiplier,
    knowledgeMultiplierFor,
    knowledgeCount,
    isUnlocked,
    isOwned,
    buy,
    reset,
    loadState,
  }
})
