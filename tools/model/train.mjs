/**
 * Trains NIKS AI's model:  npm run train
 *
 * Reads the questions, fits a softmax classifier over hashed words and letter
 * pieces, tests it on questions it hasn't seen (check.mjs), and writes
 * src/assets/model/niks.bin (weights, one byte each) and niks.json.
 */
import fs from 'fs'
import path from 'path'
import { registerHooks } from 'module'

const ROOT = path.resolve(import.meta.dirname, '../..')
// The site's files import each other the way webpack allows; teach Node to.
registerHooks({
  resolve(spec, context, next) {
    if (/assets\/model/.test(spec)) return { url: 'data:text/javascript,export default null', shortCircuit: true }
    if (/^\.\.?\//.test(spec) && !path.extname(spec)) return next(`${spec}.js`, context)
    return next(spec, context)
  },
})
const { featurise } = await import('../../src/components/chat/ownModel.js')
const { rawTokens } = await import('../../src/components/chat/normalize.js')
const { answerTo } = await import('../../src/components/chat/useSemanticBot.js')
const { KNOWLEDGE, SMALLTALK, FALLBACK } = await import('../../src/data/knowledgeBase.js')
const { default: QUESTIONS } = await import('./questions.mjs')
const { default: CHECK } = await import('./check.mjs')

const SIZE = 4096
const ROUNDS = 14
const EACH = 160 // examples per answer, so each gets the same attention
const OFF_TOPIC = 800

// The same questions always give the same model
let seed = 7
const random = () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const pick = (l) => l[Math.floor(random() * l.length)]

const asHe = (q) => q
  .replace(/\byourself\b/g, 'himself').replace(/\byour\b/g, 'his').replace(/\bare you\b/g, 'is he')
  .replace(/\bdo you\b/g, 'does he').replace(/\bhave you\b/g, 'has he').replace(/\byou have\b/g, 'he has')
  .replace(/\b(contact|reach|hire|call|message|about|with|to|for|choose|send) you\b/g, '$1 him').replace(/\byou\b/g, 'he')
const asYou = (q) => q
  .replace(/\bhimself\b/g, 'yourself').replace(/\bhis\b/g, 'your').replace(/\bis he\b/g, 'are you').replace(/\bdoes he\b/g, 'do you')
  .replace(/\bhas he\b/g, 'have you').replace(/\bhe has\b/g, 'you have').replace(/\b(him|he)\b/g, 'you')

const BEFORE = ['so', 'hey', 'ok', 'please', 'can you tell me', 'i want to know', 'tell me', 'hi', 'and', 'could you say', 'well', 'just wondering', 'accha', 'अच्छा', 'ज़रा बताइए']
const AFTER = ['please', 'exactly', 'then', 'by the way', 'right now', 'bhai', 'ji', 'जी', 'actually', 'in short']

/** A question as someone might really type or say it: filler, gaps, slips. */
const mess = (q) => {
  let words = q.split(' ')
  if (random() < 0.3) words = [pick(BEFORE), ...words]
  if (random() < 0.15) words.push(pick(AFTER))
  if (words.length > 3 && random() < 0.25) words.splice(Math.floor(random() * words.length), 1)
  if (random() < 0.3) {
    const i = Math.floor(random() * words.length)
    const w = [...words[i]]
    if (w.length > 3) {
      const k = 1 + Math.floor(random() * (w.length - 2))
      if (random() < 0.5) w.splice(k, 1)
      else [w[k], w[k - 1]] = [w[k - 1], w[k]]
      words[i] = w.join('')
    }
  }
  return words.join(' ')
}

const entries = [...KNOWLEDGE, ...SMALLTALK]
const TALK = new Set(SMALLTALK.map((e) => e.id).filter((id) => id !== 'hire-interest'))
const ids = [...entries.map((e) => e.id), 'unknown']
const heldOut = new Set(CHECK.map(([q]) => q.toLowerCase()))

const examples = []
const words = new Set() // every word it has met
ids.forEach((id, c) => {
  const entry = entries.find((e) => e.id === id)
  if (!QUESTIONS[id]) console.warn(`no questions written for "${id}"`)
  const written = [...(entry ? entry.ask : []), ...(QUESTIONS[id] || [])]
  const all = new Set(written.map((q) => q.toLowerCase()))
  if (!TALK.has(id) && id !== 'unknown') [...all].forEach((q) => { all.add(asHe(q)); all.add(asYou(q)) })
  const usable = [...all].filter((q) => !heldOut.has(q))
  usable.forEach((q) => rawTokens(q).forEach((w) => words.add(w)))
  usable.forEach((q) => examples.push([[...featurise(q, SIZE)], c]))
  for (let i = usable.length; i < (id === 'unknown' ? OFF_TOPIC : EACH); i += 1) examples.push([[...featurise(mess(pick(usable)), SIZE)], c])
})

/* ---- Training: softmax regression with Adagrad ---- */
const N = ids.length
const W = new Float32Array(SIZE * N)
const seen = new Float32Array(SIZE * N).fill(0.02)
const bias = new Float32Array(N)
const g = new Float32Array(N)
const SMOOTH = 0.04
const started = Date.now()
for (let round = 0; round < ROUNDS; round += 1) {
  for (let i = examples.length - 1; i > 0; i -= 1) {
    const k = Math.floor(random() * (i + 1));
    [examples[i], examples[k]] = [examples[k], examples[i]]
  }
  for (const [x, c] of examples) {
    g.set(bias)
    for (const [k, f] of x) for (let j = 0; j < N; j += 1) g[j] += f * W[k * N + j]
    let top = -Infinity
    for (let j = 0; j < N; j += 1) top = Math.max(top, g[j])
    let sum = 0
    for (let j = 0; j < N; j += 1) { g[j] = Math.exp(g[j] - top); sum += g[j] }
    for (let j = 0; j < N; j += 1) {
      g[j] = g[j] / sum - (j === c ? 1 - SMOOTH : 0) - SMOOTH / N
      bias[j] -= 0.002 * g[j]
    }
    for (const [k, f] of x) for (let j = 0; j < N; j += 1) {
      const a = k * N + j
      const d = f * g[j] + 1e-5 * W[a]
      seen[a] += d * d
      W[a] -= (0.35 * d) / Math.sqrt(seen[a])
    }
  }
}

/* ---- One byte per weight ---- */
let big = 0
for (const w of W) big = Math.max(big, Math.abs(w))
const scale = big / 127
const model = { ids, size: SIZE, scale, bias: Array.from(bias, (b) => +b.toFixed(4)), words: [...words].sort(), weights: Int8Array.from(W, (w) => Math.round(w / scale)) }

// Through the whole matcher, keywords and all, just as the site uses it
let right = 0
CHECK.forEach(([q, want]) => {
  const reply = answerTo(q, 'en', model)
  const hit = entries.find((e) => e.en === reply || e.hi === reply)
  const got = hit ? hit.id : reply === FALLBACK.en || reply === FALLBACK.hi ? 'unknown' : 'asks which topic'
  if (want.split(' ').includes(got)) right += 1
  else console.log(`  miss: "${q}" -> ${got}, wanted ${want}`)
})

const OUT = path.join(ROOT, 'src/assets/model')
fs.mkdirSync(OUT, { recursive: true })
const { weights, ...card } = model
fs.writeFileSync(path.join(OUT, 'niks.bin'), weights)
fs.writeFileSync(path.join(OUT, 'niks.json'), `${JSON.stringify(card)}\n`)
console.log(`${examples.length} examples, ${N - 1} answers, ${((Date.now() - started) / 1000).toFixed(0)}s to train`)
console.log(`${right} of ${CHECK.length} unseen questions right; niks.bin is ${(weights.length / 1024).toFixed(0)} KB`)
