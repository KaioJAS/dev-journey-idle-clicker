<script setup lang="ts">
import { computed } from 'vue'
import type { Tech } from '@/data/techs'
import { MILESTONES } from '@/data/milestones'
import { fmt } from '@/utils/format'

const props = defineProps<{
  tech: Tech
  count: number
  cost: number
  canAfford: boolean
  timer: number
  effectiveTime: number
  effectiveXp: number
}>()

defineEmits<{
  buy: []
}>()

const timerPct = computed(() => {
  if (props.count <= 0) return 0
  return Math.min(props.timer * 100, 100)
})

const displayTime = computed(() => {
  const t = props.effectiveTime
  if (t >= 3600) return `${(t / 3600).toFixed(1)}h`
  if (t >= 60) return `${(t / 60).toFixed(1)}min`
  if (t >= 1) return `${t.toFixed(1)}s`
  return `${(t * 1000).toFixed(0)}ms`
})

/** Mostra apenas os primeiros 6 milestones na badge */
const visibleMilestones = computed(() => MILESTONES.slice(0, 6))
</script>

<template>
  <div
    :class="[
      'relative rounded-lg border mb-2 overflow-hidden',
      'bg-surface transition-all duration-200',
      canAfford
        ? 'border-neon/30 hover:border-neon/60 cursor-pointer'
        : 'border-subtle opacity-60 cursor-default'
    ]"
  >
    <!-- Timer bar background -->
    <div
      v-if="count > 0"
      class="absolute inset-0 bg-cyan/5 transition-none"
      :style="{ width: `${timerPct}%` }"
    />

    <!-- Content -->
    <div class="relative flex items-center gap-3 p-3" @click="canAfford && $emit('buy')">
      <span class="text-2xl shrink-0">{{ tech.icon }}</span>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2">
          <p class="text-sm font-semibold text-slate-200">{{ tech.name }}</p>
          <span
            v-if="count > 0"
            class="px-1.5 py-0.5 rounded-full bg-cyan/10 text-cyan text-[10px] font-bold"
          >
            ×{{ count }}
          </span>
        </div>
        <p class="text-[10px] text-muted mt-0.5">{{ tech.desc }}</p>

        <!-- Timer info -->
        <div v-if="count > 0" class="flex items-center gap-3 mt-1">
          <p class="text-[10px] text-purple-400">
            +{{ fmt(effectiveXp) }} XP/ciclo
          </p>
          <p class="text-[10px] text-cyan/70">
            ⏱️ {{ displayTime }}
          </p>
        </div>
        <div v-else class="mt-1">
          <p class="text-[10px] text-muted">
            +{{ fmt(tech.xpPerCycle) }} XP/ciclo • ⏱️ {{ displayTime }}
          </p>
        </div>

        <!-- Milestones -->
        <div class="flex items-center gap-1 mt-1.5 flex-wrap">
          <span
            v-for="m in visibleMilestones"
            :key="m.qty"
            :class="[
              'px-1 py-0.5 rounded text-[8px] font-bold',
              count >= m.qty
                ? m.type === 'quantity'
                  ? 'bg-neon/20 text-neon'
                  : 'bg-cyan/20 text-cyan'
                : 'bg-subtle/50 text-muted/50'
            ]"
          >
            {{ m.label }}{{ m.type === 'quantity' ? 'Q' : 'T' }}
          </span>
        </div>
      </div>
      <div class="text-right shrink-0">
        <p class="text-sm font-bold text-neon">{{ fmt(cost) }} XP</p>
      </div>
    </div>

    <!-- Timer bar at bottom -->
    <div v-if="count > 0" class="h-0.5 bg-subtle">
      <div
        class="h-full bg-cyan transition-none"
        :style="{ width: `${timerPct}%` }"
      />
    </div>
  </div>
</template>
