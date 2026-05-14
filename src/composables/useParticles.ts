import { ref } from 'vue'

export interface Particle {
  id: number
  x: number
  y: number
  value: string
}

let nextId = 0

/**
 * Gerencia partículas de feedback visual ao clicar.
 * Cada partícula vive por 1100ms e depois é removida automaticamente.
 */
export function useParticles() {
  const particles = ref<Particle[]>([])

  function spawn(x: number, y: number, value: string) {
    const id = nextId++
    // Adiciona variação aleatória na posição
    const offsetX = (Math.random() - 0.5) * 60
    const particle: Particle = { id, x: x + offsetX, y, value }
    particles.value.push(particle)

    setTimeout(() => {
      particles.value = particles.value.filter(p => p.id !== id)
    }, 1100)
  }

  return {
    particles,
    spawn,
  }
}
