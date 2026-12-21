import { rawTokens } from './normalize'
import weightsUrl from '../../assets/model/niks.bin'
import card from '../../assets/model/niks.json'

/**
 * NIKS AI's own model: a small classifier trained for this site alone, by
 * tools/model/train.mjs, from tools/model/questions.mjs. It reads a question
 * and says which answer it is after, or that the portfolio has none.
 *
 * It ships with the site and runs in the visitor's browser: no third-party
 * model, licence, key or server.
 */

/** Where a piece of text lands in the model's inputs. */
const slot = (text, size) => {
  let h = 2166136261
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  h ^= h >>> 15
  return (h >>> 0) % size
}

/**
 * A question as the model sees it: its words, neighbouring pairs, and the
 * three and four letter pieces of each word, which is how it copes with
 * spelling mistakes and word endings.
 */
export const featurise = (question, size) => {
  const words = rawTokens(question)
  const found = new Map()
  const add = (key, w) => {
    const k = slot(key, size)
    found.set(k, (found.get(k) || 0) + w)
  }
  words.forEach((word, i) => {
    add(`w:${word}`, 1)
    add(`p:${words[i - 1] || '^'} ${word}`, 0.7)
    const w = `<${word}>`
    for (let n = 3; n <= 4; n += 1)
      for (let k = 0; k + n <= w.length; k += 1) add(`c:${w.slice(k, k + n)}`, 0.32)
  })
  if (words.length) add(`p:${words[words.length - 1]} $`, 0.7)
  let sum = 0
  found.forEach((v) => { sum += v * v })
  const norm = Math.sqrt(sum) || 1
  found.forEach((v, k) => found.set(k, v / norm))
  return found
}

/** Probability of each answer, by id. */
export const predict = ({ ids, size, scale, weights, bias }, question) => {
  const n = ids.length
  const sums = Float32Array.from(bias)
  featurise(question, size).forEach((v, k) => {
    for (let c = 0; c < n; c += 1) sums[c] += v * weights[k * n + c] * scale
  })
  const top = Math.max(...sums)
  const odds = sums.map((s) => Math.exp(s - top))
  const total = odds.reduce((a, b) => a + b, 0)
  return Object.fromEntries(ids.map((id, i) => [id, odds[i] / total]))
}

export const loadModel = async () => {
  const res = await fetch(weightsUrl)
  if (!res.ok) throw new Error(`model: ${res.status}`)
  return { ...card, weights: new Int8Array(await res.arrayBuffer()) }
}
