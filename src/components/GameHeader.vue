<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '@/stores/game'
import { useTechsStore } from '@/stores/techs'
import { usePrestigeStore } from '@/stores/prestige'
import { useUpgradesStore } from '@/stores/upgrades'
import { fmt } from '@/utils/format'

const game     = useGameStore()
const techs    = useTechsStore()
const prestige = usePrestigeStore()
const upgrades = useUpgradesStore()

const autoText = computed(() => {
  if (techs.totalCount <= 0) return '// comece clicando!'
  const xps = techs.theoreticalXps
  if (xps <= 0) return '// comece clicando!'
  return `// gerando ${fmt(xps)} XP/s automaticamente`
})
</script>

<template>
  <header
    class="flex items-center justify-between flex-wrap gap-2
           px-4 py-3 bg-surface border-b border-subtle z-10"
  >
    <div>
      <p class="text-cyan font-bold tracking-widest uppercase text-sm">
        💻 Dev Journey <span class="text-muted font-normal">// idle clicker</span>
      </p>
      <p class="text-xs text-muted mt-0.5 tracking-wider">{{ autoText }}</p>
    </div>
    <div class="text-right">
      <p class="text-2xl font-extrabold text-neon leading-none">{{ fmt(game.xp) }} XP</p>
      <p class="text-xs text-muted mt-1">Total: {{ fmt(game.total) }} XP</p>
      <p v-if="prestige.lackeys > 0" class="text-[10px] text-yellow-400 mt-0.5">
        ⭐ {{ prestige.lackeys }} lackeys → ×{{ prestige.bonus.toFixed(2) }}
      </p>
    </div>
  </header>
</template>
