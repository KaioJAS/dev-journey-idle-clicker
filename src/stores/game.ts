import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { useStorage } from '@vueuse/core'
import { usePrestigeStore } from './prestige'
import { useUpgradesStore } from './upgrades'
import { useTechsStore } from './techs'
import { UPGRADES } from '@/data/upgrades'

const STORAGE_KEY = 'djg-v3'

/** Cap de offline: 4 horas em segundos */
const OFFLINE_CAP_SECONDS = 4 * 60 * 60

interface GameSave {
  xp: number
  total: number
  techCounts: Record<string, number>
  techTimers: Record<string, number>
  ownedUpgrades: string[]
  lastSaveTimestamp: number
}

const DEFAULT_SAVE: GameSave = {
  xp: 0,
  total: 0,
  techCounts: {},
  techTimers: {},
  ownedUpgrades: [],
  lastSaveTimestamp: Date.now(),
}

export const useGameStore = defineStore('game', () => {
  const prestige = usePrestigeStore()
  const upgrades = useUpgradesStore()
  const techs    = useTechsStore()

  const saved = useStorage<GameSave>(STORAGE_KEY, { ...DEFAULT_SAVE })

  const xp    = ref(saved.value.xp)
  const total = ref(saved.value.total)

  /** XP ganho offline ao retornar (para o popup) */
  const offlineXpGained = ref(0)
  const offlineTimeCapped = ref(0)
  const showOfflinePopup = ref(false)

  let initialized = false

  function init() {
    if (initialized) return
    initialized = true
    prestige.hydrate()
    if (saved.value.techCounts) techs.loadState(saved.value.techCounts)
    if (saved.value.techTimers) techs.loadTimers(saved.value.techTimers)
    if (saved.value.ownedUpgrades) upgrades.loadState(saved.value.ownedUpgrades)

    // Calcular ganho offline
    const lastSave = saved.value.lastSaveTimestamp || Date.now()
    const now = Date.now()
    const offlineSeconds = Math.min(
      (now - lastSave) / 1000,
      OFFLINE_CAP_SECONDS
    )

    if (offlineSeconds > 10 && techs.totalCount > 0) {
      const gained = techs.simulateOffline(offlineSeconds)
      if (gained > 0) {
        xp.value += gained
        total.value += gained
        offlineXpGained.value = gained
        offlineTimeCapped.value = offlineSeconds
        showOfflinePopup.value = true
      }
    }
  }

  /** XP ganho por clique (upgrades × prestige) */
  const clickXp = computed(() => upgrades.clickMultiplier * prestige.bonus)

  /** XP/s teórico total (para display) */
  const xps = computed(() => techs.theoreticalXps)

  function gain(v: number) {
    xp.value    += v
    total.value += v
  }

  function click() {
    gain(clickXp.value)
  }

  function buyTech(id: string) {
    const cost = techs.costFor(id)
    if (xp.value >= cost) {
      xp.value -= cost
      techs.buy(id)
    }
  }

  /** Comprar qualquer upgrade ou conhecimento (unified) */
  function buyUpgrade(id: string) {
    const upgrade = UPGRADES.find(u => u.id === id)
    if (!upgrade) return
    if (upgrades.isOwned(id)) return
    if (xp.value < upgrade.cost) return
    if (total.value < upgrade.unlock) return
    xp.value -= upgrade.cost
    upgrades.buy(id)
  }

  function reset() {
    xp.value    = 0
    total.value = 0
    techs.reset()
    upgrades.reset()
  }

  function doPrestige() {
    if (!prestige.canPrestige(total.value)) return
    prestige.doPrestige(total.value)
    reset()
  }

  function hardReset() {
    reset()
    saved.value = { ...DEFAULT_SAVE, lastSaveTimestamp: Date.now() }
  }

  function dismissOfflinePopup() {
    showOfflinePopup.value = false
  }

  // Auto-save periódico
  let saveTimer: ReturnType<typeof setInterval> | null = null

  function startAutoSave() {
    if (saveTimer) return
    saveTimer = setInterval(save, 5000)
  }

  function save() {
    saved.value = {
      xp: xp.value,
      total: total.value,
      techCounts: { ...techs.counts },
      techTimers: { ...techs.timers },
      ownedUpgrades: [...upgrades.owned],
      lastSaveTimestamp: Date.now(),
    }
  }

  watch(
    [() => techs.totalCount, () => upgrades.owned.length],
    () => { save() }
  )

  return {
    xp,
    total,
    clickXp,
    xps,
    gain,
    click,
    buyTech,
    buyUpgrade,
    doPrestige,
    reset,
    hardReset,
    offlineXpGained,
    offlineTimeCapped,
    showOfflinePopup,
    dismissOfflinePopup,
    startAutoSave,
    save,
    init,
  }
})
