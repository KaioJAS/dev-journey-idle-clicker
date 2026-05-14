<script setup lang="ts">
defineProps<{
  x: number
  y: number
  value: string
}>()
</script>

<template>
  <span
    class="absolute text-neon text-sm font-bold animate-particle pointer-events-none select-none"
    :style="{ left: `${x}px`, top: `${y}px` }"
  >
    +{{ value }}
  </span>
</template>
