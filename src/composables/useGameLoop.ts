import { ref, onUnmounted } from 'vue'
import { useTechsStore } from '@/stores/techs'
import { useGameStore } from '@/stores/game'

/**
 * Game loop com requestAnimationFrame e delta time real.
 * Avança os timers das techs e adiciona XP ganho.
 */
export function useGameLoop() {
  const techs = useTechsStore()
  const game  = useGameStore()

  let lastTime = 0
  let animFrameId = 0
  const isRunning = ref(false)

  function loop(timestamp: number) {
    if (!isRunning.value) return

    if (lastTime === 0) {
      lastTime = timestamp
    }

    const deltaMs = Math.min(timestamp - lastTime, 1000) // cap at 1s per frame
    lastTime = timestamp

    if (deltaMs > 0) {
      const deltaSeconds = deltaMs / 1000
      const gained = techs.tick(deltaSeconds)
      if (gained > 0) {
        game.gain(gained)
      }
    }

    animFrameId = requestAnimationFrame(loop)
  }

  function start() {
    if (isRunning.value) return
    isRunning.value = true
    lastTime = 0
    animFrameId = requestAnimationFrame(loop)
    game.startAutoSave()
  }

  function stop() {
    isRunning.value = false
    if (animFrameId) {
      cancelAnimationFrame(animFrameId)
      animFrameId = 0
    }
    game.save()
  }

  // Auto-start
  start()

  onUnmounted(() => {
    stop()
  })

  return { isRunning, start, stop }
}
