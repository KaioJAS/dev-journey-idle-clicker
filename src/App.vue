<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useGameStore } from '@/stores/game'
import { useTechsStore } from '@/stores/techs'
import { useUpgradesStore } from '@/stores/upgrades'
import { usePrestigeStore } from '@/stores/prestige'
import { useGameLoop } from '@/composables/useGameLoop'
import { TECHS } from '@/data/techs'
import { UPGRADES, getClickUpgrades, getKnowledgeUpgrades } from '@/data/upgrades'
import GameHeader from '@/components/GameHeader.vue'
import LevelBar from '@/components/LevelBar.vue'
import Clicker from '@/components/Clicker.vue'
import StatsGrid from '@/components/StatsGrid.vue'
import TechCard from '@/components/TechCard.vue'
import UpgradeCard from '@/components/UpgradeCard.vue'
import PrestigePanel from '@/components/PrestigePanel.vue'
import OfflinePopup from '@/components/OfflinePopup.vue'

const game     = useGameStore()
const techs    = useTechsStore()
const upgrades = useUpgradesStore()
const prestige = usePrestigeStore()

onMounted(() => {
  game.init()
})

useGameLoop()

// Tab ativa no painel direito
type Tab = 'techs' | 'upgrades' | 'prestige'
const activeTab = ref<Tab>('techs')

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: 'techs',    label: 'Tecnologias',     icon: '🔧' },
  { id: 'upgrades', label: 'Upgrades & Conhecimentos', icon: '⬆️' },
  { id: 'prestige', label: 'Prestige',        icon: '⭐' },
]

// Sub-filtro na aba de upgrades
type UpgradeFilter = 'all' | 'upgrade' | 'knowledge'
const upgradeFilter = ref<UpgradeFilter>('all')

const filteredUpgrades = computed(() => {
  if (upgradeFilter.value === 'upgrade') return getClickUpgrades()
  if (upgradeFilter.value === 'knowledge') return getKnowledgeUpgrades()
  return UPGRADES
})

// Hard reset com confirmação dupla
function handleHardReset() {
  const confirmed = window.confirm(
    '⚠️ Reset Total\n\nIsso apagará TODO o progresso, incluindo prestige e lackeys.\nEssa ação é irreversível!\n\nContinuar?'
  )
  if (confirmed) {
    const doubleConfirm = window.confirm('Tem certeza ABSOLUTA? Último aviso!')
    if (doubleConfirm) {
      game.hardReset()
      localStorage.removeItem('djp-v3')
      localStorage.removeItem('djg-v3')
      location.reload()
    }
  }
}
</script>

<template>
  <div class="flex flex-col min-h-screen bg-base font-mono text-slate-300">
    <!-- Background effects -->
    <div class="fixed inset-0 bg-grid pointer-events-none z-0" />
    <div class="fixed inset-0 bg-scanlines pointer-events-none z-0" />

    <!-- Offline popup -->
    <OfflinePopup />

    <!-- Header -->
    <GameHeader />

    <!-- Main content -->
    <main class="flex flex-1 overflow-hidden flex-col md:flex-row relative z-10">
      <!-- Painel esquerdo -->
      <aside
        class="w-full md:w-72 lg:w-80 border-b md:border-b-0 md:border-r border-subtle
               flex flex-col gap-4 p-4 overflow-y-auto"
      >
        <LevelBar />
        <Clicker />
        <StatsGrid />

        <!-- Botão Prestige (atalho) -->
        <button
          :disabled="!prestige.canPrestige(game.total)"
          class="w-full py-3 rounded-lg border font-semibold text-sm tracking-wider
                 transition-all duration-200
                 disabled:opacity-30 disabled:cursor-not-allowed
                 enabled:border-yellow-500/40 enabled:text-yellow-400
                 enabled:hover:bg-yellow-500/10 enabled:hover:border-yellow-500/70
                 enabled:hover:shadow-[0_0_20px_rgba(234,179,8,0.2)]"
          @click="activeTab = 'prestige'"
        >
          ⭐ Prestige — Ganhar Lackeys
        </button>

        <!-- Botão Reset -->
        <button
          class="w-full py-2 rounded-lg border border-red-900/30 text-red-500/50
                 text-xs tracking-wider transition-all duration-200
                 hover:border-red-500/50 hover:text-red-400/80 hover:bg-red-500/5"
          @click="handleHardReset"
        >
          🗑️ Reset Total
        </button>
      </aside>

      <!-- Painel direito -->
      <section class="flex-1 flex flex-col overflow-hidden">
        <!-- Tabs -->
        <div class="flex border-b border-subtle overflow-x-auto">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            :class="[
              'px-4 py-3 text-sm font-semibold tracking-wider whitespace-nowrap',
              'transition-all duration-200 border-b-2',
              activeTab === tab.id
                ? 'text-cyan border-cyan'
                : 'text-muted border-transparent hover:text-slate-400 hover:border-subtle'
            ]"
            @click="activeTab = tab.id"
          >
            {{ tab.icon }} {{ tab.label }}
          </button>
        </div>

        <!-- Conteúdo das tabs -->
        <div class="flex-1 overflow-y-auto p-4">
          <!-- Tab: Tecnologias -->
          <div v-if="activeTab === 'techs'">
            <TechCard
              v-for="tech in TECHS"
              :key="tech.id"
              :tech="tech"
              :count="techs.counts[tech.id] ?? 0"
              :cost="techs.costFor(tech.id)"
              :can-afford="game.xp >= techs.costFor(tech.id)"
              :timer="techs.timers[tech.id] ?? 0"
              :effective-time="techs.effectiveTimeFor(tech.id)"
              :effective-xp="techs.effectiveXpFor(tech.id)"
              @buy="game.buyTech(tech.id)"
            />
          </div>

          <!-- Tab: Upgrades & Conhecimentos (unificados) -->
          <div v-if="activeTab === 'upgrades'">
            <!-- Sub-filtros -->
            <div class="flex gap-2 mb-4">
              <button
                v-for="f in [
                  { id: 'all', label: 'Todos' },
                  { id: 'upgrade', label: '⬆️ Upgrades' },
                  { id: 'knowledge', label: '📚 Conhecimentos' },
                ]"
                :key="f.id"
                :class="[
                  'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 border',
                  upgradeFilter === f.id
                    ? 'text-cyan border-cyan bg-cyan/10'
                    : 'text-muted border-subtle hover:text-slate-400 hover:border-slate-600'
                ]"
                @click="upgradeFilter = f.id as UpgradeFilter"
              >
                {{ f.label }}
              </button>
            </div>

            <!-- Lista -->
            <UpgradeCard
              v-for="upgrade in filteredUpgrades"
              :key="upgrade.id"
              :upgrade="upgrade"
              :owned="upgrades.isOwned(upgrade.id)"
              :locked="!upgrades.isUnlocked(upgrade, game.total)"
              :can-afford="game.xp >= upgrade.cost"
              @buy="game.buyUpgrade(upgrade.id)"
            />
          </div>

          <!-- Tab: Prestige -->
          <div v-if="activeTab === 'prestige'">
            <PrestigePanel />
          </div>
        </div>
      </section>
    </main>
  </div>
</template>
