<script setup lang="ts">
import { useTechsStore } from '@/stores/techs'
import { useLevel } from '@/composables/useLevel'
import { LEVEL_TECH_THRESHOLD } from '@/data/levels'

const techs = useTechsStore()
const level = useLevel(techs.counts)
</script>

<template>
  <div>
    <p class="text-[10px] uppercase tracking-widest text-muted">Nível Atual</p>
    <p class="text-lg font-bold mt-0.5" :style="{ color: level.current.color }">
      {{ level.current.emoji }} {{ level.current.title }}
    </p>
    <div class="mt-2">
      <div class="h-1.5 bg-subtle rounded-full overflow-hidden">
        <div
          class="h-full rounded-full transition-all duration-500"
          :style="{
            width: `${level.pct}%`,
            backgroundColor: level.current.color,
            boxShadow: `0 0 6px ${level.current.color}`,
          }"
        />
      </div>
      <p class="text-[10px] text-right text-muted mt-1">
        <template v-if="level.next">
          Próximo: {{ level.next.emoji }} {{ level.next.title }}
          <span class="text-slate-400">({{ LEVEL_TECH_THRESHOLD }}× cada tech)</span>
        </template>
        <template v-else>
          🏆 NÍVEL MÁXIMO
        </template>
      </p>
    </div>
  </div>
</template>
