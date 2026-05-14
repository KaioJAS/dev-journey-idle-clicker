<script setup lang="ts">
import type { Upgrade } from '@/data/upgrades'
import { fmt } from '@/utils/format'

defineProps<{
  upgrade: Upgrade
  owned: boolean
  locked: boolean
  canAfford: boolean
}>()

defineEmits<{
  buy: []
}>()
</script>

<template>
  <div
    :class="[
      'flex items-center gap-3 p-3 rounded-lg border mb-2 transition-all duration-200',
      'bg-surface',
      owned
        ? 'border-neon/20 bg-neon/5 cursor-default opacity-70'
        : locked
          ? 'border-subtle opacity-25 pointer-events-none'
          : canAfford
            ? upgrade.type === 'knowledge'
              ? 'border-amber/20 hover:border-amber/50 hover:translate-x-0.5 cursor-pointer'
              : 'border-purple-500/20 hover:border-purple-500/50 hover:translate-x-0.5 cursor-pointer'
            : 'border-subtle opacity-40 cursor-default'
    ]"
    @click="!owned && !locked && canAfford && $emit('buy')"
  >
    <span class="text-2xl shrink-0">{{ upgrade.icon }}</span>
    <div class="flex-1 min-w-0">
      <div class="flex items-center gap-2">
        <p class="text-sm font-semibold text-slate-200">{{ upgrade.name }}</p>
        <span
          v-if="upgrade.type === 'knowledge'"
          class="px-1 py-0.5 rounded text-[8px] font-bold bg-amber/10 text-amber"
        >
          📚
        </span>
        <span
          v-else
          class="px-1 py-0.5 rounded text-[8px] font-bold bg-purple-500/10 text-purple-400"
        >
          ⬆️
        </span>
      </div>
      <p class="text-[10px] text-muted mt-0.5">{{ upgrade.desc }}</p>
      <p class="text-[10px] mt-0.5" :class="upgrade.type === 'knowledge' ? 'text-amber/80' : 'text-purple-400'">
        <template v-if="upgrade.type === 'knowledge'">
          ×{{ upgrade.mult }} produção {{ upgrade.techId }}
        </template>
        <template v-else>
          ×{{ upgrade.mult }} por clique
        </template>
      </p>
    </div>
    <div class="text-right shrink-0">
      <template v-if="owned">
        <p class="text-[11px] text-neon font-semibold">✓ ativo</p>
      </template>
      <template v-else-if="locked">
        <p class="text-[10px] text-muted">🔒 {{ fmt(upgrade.unlock) }} XP</p>
      </template>
      <template v-else>
        <p class="text-sm font-bold" :class="upgrade.type === 'knowledge' ? 'text-amber' : 'text-purple-400'">
          {{ fmt(upgrade.cost) }} XP
        </p>
      </template>
    </div>
  </div>
</template>
