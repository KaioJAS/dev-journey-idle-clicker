<script setup lang="ts">
import { useGameStore } from '@/stores/game'
import { useTechsStore } from '@/stores/techs'
import { useUpgradesStore } from '@/stores/upgrades'
import { fmt } from '@/utils/format'

const game      = useGameStore()
const techs     = useTechsStore()
const upgrades  = useUpgradesStore()
</script>

<template>
  <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-2">
    <div class="bg-surface border border-subtle rounded-lg p-2.5">
      <p class="text-[10px] uppercase tracking-widest text-muted mb-1">XP / Clique</p>
      <p class="text-base font-bold text-neon">{{ fmt(game.clickXp) }}</p>
    </div>
    <div class="bg-surface border border-subtle rounded-lg p-2.5">
      <p class="text-[10px] uppercase tracking-widest text-muted mb-1">XP / s</p>
      <p class="text-base font-bold text-neon">{{ fmt(game.xps) }}</p>
    </div>
    <div class="bg-surface border border-subtle rounded-lg p-2.5">
      <p class="text-[10px] uppercase tracking-widest text-muted mb-1">Tecnologias</p>
      <p class="text-base font-bold text-cyan">{{ techs.totalCount }}</p>
    </div>
    <div class="bg-surface border border-subtle rounded-lg p-2.5">
      <p class="text-[10px] uppercase tracking-widest text-muted mb-1">Conhecimentos</p>
      <p class="text-base font-bold text-amber">{{ upgrades.knowledgeCount }}</p>
    </div>
  </div>
</template>
