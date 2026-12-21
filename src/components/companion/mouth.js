/**
 * Mouth shapes. The browser's voice gives no sound to analyse, only a note as
 * it reaches each word, so the shapes are read from the spelling between those
 * notes. Recordings are real sound, so there the loudness opens the mouth.
 *
 * [how far open, how rounded]
 */
const SHAPES = {
  a: [0.85, 0], e: [0.5, 0], i: [0.38, 0], y: [0.32, 0], o: [0.62, 0.85], u: [0.34, 1], w: [0.22, 1],
  m: [0, 0.1], b: [0, 0], p: [0, 0], f: [0.12, 0], v: [0.12, 0],
  l: [0.36, 0], r: [0.28, 0.4], h: [0.45, 0], ' ': [0.05, 0],
  // Hindi vowels and their signs
  अ: [0.6, 0], आ: [0.9, 0], 'ा': [0.9, 0], इ: [0.35, 0], ई: [0.35, 0], 'ि': [0.35, 0], 'ी': [0.35, 0],
  उ: [0.32, 1], ऊ: [0.32, 1], 'ु': [0.32, 1], 'ू': [0.32, 1], ए: [0.5, 0], ऐ: [0.65, 0], 'े': [0.5, 0], 'ै': [0.65, 0],
  ओ: [0.6, 0.9], औ: [0.7, 0.7], 'ो': [0.6, 0.9], 'ौ': [0.7, 0.7], 'ं': [0.1, 0], '्': [0.15, 0],
  म: [0, 0.1], ब: [0, 0], प: [0, 0], भ: [0, 0], फ: [0.1, 0],
}
const SHUT = { open: 0, round: 0 }
const PER_SECOND = 14.5 // letters, at an ordinary speaking pace

/**
 * words: { text, from, at, marked, level }
 *   from/at — the letter reached, and when; marked — the voice reports words
 *   level   — loudness, for recordings
 */
export const mouthAt = (words, now) => {
  if (words.level) {
    const v = words.level()
    return { open: v, round: v > 0.05 ? 0.3 + 0.3 * Math.sin(now / 170) : 0 }
  }
  const { text, from, at, marked } = words
  let i = from + ((now - at) / 1000) * PER_SECOND
  if (marked) {
    // Don't run past the word being said
    const space = text.indexOf(' ', from + 1)
    i = Math.min(i, space < 0 ? text.length : space)
  }
  const n = Math.floor(i)
  if (n >= text.length) return SHUT
  const shape = (k) => {
    const c = (text[k] || ' ').toLowerCase()
    if (SHAPES[c]) return SHAPES[c]
    if (/[.,;:!?।]/.test(c)) return [0, 0]
    return /[\u0915-\u0939]/.test(c) ? [0.42, 0] : [0.22, 0]
  }
  const a = shape(n)
  const b = shape(n + 1)
  const t = i - n
  return { open: a[0] + (b[0] - a[0]) * t, round: a[1] + (b[1] - a[1]) * t }
}
