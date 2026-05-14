/**
 * Formata números com sufixos do "You are Illuminati".
 * K, M, B, T, Qa, Qi, Sx, Sp, Oc, No, Dc...
 */
const SUFFIXES = [
  '', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No',
  'Dc', 'Ud', 'Dd', 'Td', 'Qad', 'Qid', 'Sxd', 'Spd', 'Ocd', 'Nod', 'Vg',
]

export function fmt(n: number): string {
  if (n < 0) return `-${fmt(-n)}`
  if (n < 1000) return n.toLocaleString('pt-BR', { maximumFractionDigits: 1 })

  let tier = 0
  let scaled = n
  while (scaled >= 1000 && tier < SUFFIXES.length - 1) {
    scaled /= 1000
    tier++
  }

  if (scaled >= 100) return `${scaled.toFixed(0)} ${SUFFIXES[tier]}`
  if (scaled >= 10) return `${scaled.toFixed(1)} ${SUFFIXES[tier]}`
  return `${scaled.toFixed(2)} ${SUFFIXES[tier]}`
}
