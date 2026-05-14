<script setup lang="ts">
import { useGameStore } from '@/stores/game'
import { fmt } from '@/utils/format'

const game = useGameStore()

function formatTime(seconds: number): string {
  if (seconds >= 3600) {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    return `${hours}h ${mins}min`
  }
  if (seconds >= 60) {
    return `${Math.floor(seconds / 60)}min`
  }
  return `${Math.floor(seconds)}s`
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="game.showOfflinePopup"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
    >
      <div
        class="bg-surface border border-subtle rounded-xl p-6 mx-4
               max-w-sm w-full shadow-2xl shadow-cyan/10 text-center space-y-4"
      >
        <p class="text-3xl">⏰</p>
        <h3 class="text-lg font-bold text-slate-200">Bem-vindo de volta!</h3>
        <p class="text-sm text-muted">
          Enquanto você estava fora por
          <span class="text-cyan font-semibold">{{ formatTime(game.offlineTimeCapped) }}</span>,
          suas tecnologias continuaram produzindo:
        </p>
        <p class="text-2xl font-extrabold text-neon">
          +{{ fmt(game.offlineXpGained) }} XP
        </p>
        <p class="text-[10px] text-muted">
          Máximo offline: 4 horas de produção
        </p>
        <button
          class="w-full py-3 rounded-lg border border-cyan/40 text-cyan font-semibold
                 text-sm tracking-wider transition-all duration-200
                 hover:bg-cyan/10 hover:border-cyan/70
                 hover:shadow-[0_0_20px_rgba(0,212,255,0.2)]"
          @click="game.dismissOfflinePopup()"
        >
          ✓ Coletar
        </button>
      </div>
    </div>
  </Teleport>
</template>
