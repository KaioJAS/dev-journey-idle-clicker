<script setup lang="ts">
import { usePrestigeStore } from '@/stores/prestige'
import { useGameStore } from '@/stores/game'
import { fmt } from '@/utils/format'

const prestige = usePrestigeStore()
const game     = useGameStore()

function confirmPrestige() {
  if (!prestige.canPrestige(game.total)) return

  const lackeys = prestige.lackeysForPrestige(game.total)
  const nextBonus = prestige.nextBonusFor(game.total)

  const confirmed = window.confirm(
    `⭐ Prestige\n\n` +
    `Você ganhará +${lackeys} lackey(s).\n` +
    `Cada lackey dá +3% em TUDO.\n` +
    `Seu bônus total aumentará para ×${nextBonus.toFixed(2)}.\n` +
    `Todo o XP, tecnologias, upgrades e conhecimentos serão zerados.\n\n` +
    `Continuar?`
  )

  if (confirmed) {
    game.doPrestige()
  }
}
</script>

<template>
  <div class="space-y-4">
    <div class="bg-surface border border-subtle rounded-lg p-4 space-y-3">
      <h3 class="text-sm font-bold text-yellow-400 uppercase tracking-wider">
        ⭐ Prestige — Sistema de Lackeys
      </h3>

      <div class="space-y-2 text-sm">
        <div class="flex justify-between">
          <span class="text-muted">Lackeys acumulados:</span>
          <span class="text-slate-200 font-semibold">{{ prestige.lackeys }}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-muted">Bônus por Lackey:</span>
          <span class="text-yellow-400 font-semibold">+3% cada</span>
        </div>
        <div class="flex justify-between">
          <span class="text-muted">Bônus total atual:</span>
          <span class="text-yellow-400 font-semibold">×{{ prestige.bonus.toFixed(2) }} em tudo</span>
        </div>
      </div>

      <hr class="border-subtle" />

      <div class="space-y-1.5 text-[11px]">
        <p class="text-muted font-semibold uppercase tracking-wider">Próximo prestige:</p>
        <p class="text-neon">
          ✓ +{{ prestige.lackeysForPrestige(game.total) }} lackey(s) novos
        </p>
        <p class="text-neon">
          ✓ Bônus aumenta para ×{{ prestige.nextBonusFor(game.total).toFixed(2) }}
        </p>
        <p class="text-red-400/80">✗ XP, tecnologias, upgrades e conhecimentos são zerados</p>
        <p class="text-yellow-400/60">⭐ Lackeys acumulados são mantidos para sempre</p>
      </div>

      <hr class="border-subtle" />

      <div class="text-[11px] space-y-1">
        <p class="text-muted">
          Disponível a partir de {{ fmt(prestige.PRESTIGE_THRESHOLD) }} XP total
        </p>
        <p :class="prestige.canPrestige(game.total) ? 'text-neon' : 'text-red-400/60'">
          Seu total atual: {{ fmt(game.total) }} XP
          {{ prestige.canPrestige(game.total) ? '✓' : '✗' }}
        </p>
      </div>

      <!-- Explicação da mecânica -->
      <div class="bg-subtle/30 rounded-lg p-3 text-[10px] text-muted space-y-1">
        <p class="font-semibold text-slate-400">ℹ️ Como funciona:</p>
        <p>• Cada lackey dá +3% de bônus em TODA produção e cliques</p>
        <p>• 10 lackeys = ×1.30 | 100 lackeys = ×4.00 | 500 = ×16.00</p>
        <p>• Lackeys = 150 × √(XP Total / 1B)</p>
        <p>• Quanto mais XP total, mais lackeys por prestige</p>
        <p>• O prestige é a forma de desbloquear techs mais caras!</p>
      </div>

      <button
        :disabled="!prestige.canPrestige(game.total)"
        class="w-full py-3 rounded-lg border font-semibold text-sm tracking-wider
               transition-all duration-200
               disabled:opacity-30 disabled:cursor-not-allowed
               enabled:border-yellow-500/40 enabled:text-yellow-400
               enabled:hover:bg-yellow-500/10 enabled:hover:border-yellow-500/70
               enabled:hover:shadow-[0_0_20px_rgba(234,179,8,0.2)]"
        @click="confirmPrestige"
      >
        ⭐ Confirmar Prestige
      </button>
    </div>
  </div>
</template>
