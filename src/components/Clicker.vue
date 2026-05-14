<script setup lang="ts">
import { ref } from 'vue'
import { useGameStore } from '@/stores/game'
import { useParticles } from '@/composables/useParticles'
import { fmt } from '@/utils/format'
import Particle from './Particle.vue'

const game = useGameStore()
const { particles, spawn } = useParticles()
const clickerRef = ref<HTMLElement | null>(null)

function handleClick(e: MouseEvent) {
  game.click()

  if (clickerRef.value) {
    const rect = clickerRef.value.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top - 20
    spawn(x, y, fmt(game.clickXp))
  }
}
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <div
      ref="clickerRef"
      class="relative w-36 h-36 md:w-40 md:h-40 rounded-full cursor-pointer
             border border-cyan/10 bg-radial-cyan select-none
             transition-transform duration-100 active:scale-90
             flex items-center justify-center"
      @click="handleClick"
    >
      <!-- Pulsing rings -->
      <div
        v-for="i in 3"
        :key="i"
        class="absolute inset-0 rounded-full border border-cyan/10 animate-ring"
        :style="{ animationDelay: `${(i - 1) * 0.8}s` }"
      />

      <!-- Emoji -->
      <span class="text-6xl md:text-7xl relative z-10 drop-shadow-[0_0_16px_rgba(0,212,255,0.38)]">
        💻
      </span>

      <!-- Partículas -->
      <Particle
        v-for="p in particles"
        :key="p.id"
        :x="p.x"
        :y="p.y"
        :value="p.value"
      />
    </div>

    <p class="text-[10px] uppercase tracking-widest text-muted">
      clique para estudar
    </p>
  </div>
</template>
