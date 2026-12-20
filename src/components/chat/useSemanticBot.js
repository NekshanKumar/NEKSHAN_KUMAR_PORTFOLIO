import { useCallback, useEffect, useRef, useState } from 'react'
import {
  KNOWLEDGE as PORTFOLIO_ENTRIES,
  SMALLTALK,
  COMMANDS,
  FALLBACK,
  NEAR_MISS,
  TOPIC_LABELS,
  GREETING,
} from '../../data/knowledgeBase'
import {
  STOP,
  rawTokens,
  contentTokens,
  repairTokens,
  bigrams,
  rescueProperNoun,
} from './normalize'

// Portfolio answers and small talk are matched the same way.
const KNOWLEDGE = [...PORTFOLIO_ENTRIES, ...SMALLTALK]

/**
 * NIKS AI's matcher: all-MiniLM-L6-v2, an open-source sentence-transformer
 * running fully in the browser through transformers.js (ONNX Runtime Web).
 *
 * ~23MB quantised — it loads like a site asset rather than an install, needs no
 * API key and no server, and works without WebGPU. It only decides WHICH
 * answer a question is asking for; the answers themselves are hand-written in
 * knowledgeBase.js, so the bot can't invent facts about Nekshan.
 */
const MODEL_ID = 'Xenova/all-MiniLM-L6-v2'

// Below this we admit we don't know rather than guess. Tuned so an off-topic
// question ("where did he go to college") falls through instead of latching
// onto a stray shared word.
const MIN_SCORE = 0.42

// Between this and MIN_SCORE the question is close enough to name a topic but
// not to answer — usually mangled speech. We ask rather than guess.
const NEAR_MISS_SCORE = 0.28

const GREETING_RE =
  /^(hi+|hey+|hello+|yo|hiya|namaste|namaskar|नमस्ते|नमस्कार|हैलो|हाय|good (morning|afternoon|evening))(?![\p{L}\p{N}])[\s,!.]*(there|niks|niks ai|bot|buddy|friend|everyone|दोस्त|जी)?[\s!.?]*$/iu
const DEVANAGARI_RE = /[ऀ-ॿ]/

export const isHindi = (text) => DEVANAGARI_RE.test(text)

/** Every token any entry can match on — used to spot words worth repairing. */
const buildVocabulary = () => {
  const vocab = new Set()
  KNOWLEDGE.forEach((entry) => {
    entry.keys.forEach((k) => vocab.add(k.toLowerCase()))
    contentTokens(entry.ask.join(' ')).forEach((t) => vocab.add(t))
    contentTokens(entry.id.replace(/-/g, ' ')).forEach((t) => vocab.add(t))
  })
  return vocab
}
const VOCABULARY = buildVocabulary()

/**
 * Words that pin a question to the portfolio rather than to the bot.
 * Without this, "can you walk me through the experience" reads as a question
 * about NIKS AI (it says "you") and gets answered with the capabilities list.
 */
const PORTFOLIO_SIGNAL = new Set([
  'experience', 'experienced', 'career', 'background', 'project', 'projects',
  'portfolio', 'skill', 'skills', 'stack', 'technology', 'technologies',
  'tech', 'framework', 'frameworks', 'company', 'companies', 'employer',
  'employers', 'role', 'job', 'work', 'worked', 'years', 'year', 'resume',
  'cv', 'contact', 'email', 'phone', 'whatsapp', 'linkedin', 'github',
  'salary', 'education', 'college', 'degree', 'team', 'teamsize', 'lead',
  'leadership', 'services', 'service', 'react', 'reactjs', 'angular',
  'nextjs', 'javascript', 'tailwind', 'bootstrap', 'wealthmax', 'pharmit',
  'peoplecentral', 'nekshan', 'kumar', 'hrms', 'crm', 'reme', 'abby',
  'amply', 'mortgage', 'client', 'domains', 'industry', 'industries',
])

const SECOND_PERSON = new Set([
  'you', 'your', 'yours', 'yourself', 'tum', 'tumhara', 'aap', 'aapka',
  'तुम', 'आप', 'आपका', 'तुम्हारा', 'तुम्हें',
])

const THIRD_PERSON = new Set([
  'he', 'his', 'him', 'nekshan', 'kumar', 'उनका', 'उनसे', 'उनकी', 'उनके',
  'उन्होंने', 'नेक्शन', 'unka', 'unke', 'unki',
])

/**
 * "Who are you" is about the bot; "who is he" is about Nekshan. Any portfolio
 * signal word settles it in Nekshan's favour, however the question is phrased.
 */
const isAboutBot = (tokens) => {
  if (tokens.some((t) => PORTFOLIO_SIGNAL.has(t))) return false
  if (tokens.some((t) => THIRD_PERSON.has(t))) return false
  return tokens.some((t) => SECOND_PERSON.has(t))
}

/**
 * Near-identical stems only — "projects"/"project", never "listen"/"list".
 * Loose prefix matching was previously answering unrelated questions.
 */
const isStemMatch = (token, key) => {
  if (token.length < 5 || key.length < 5) return false
  const [short, long] = key.length <= token.length ? [key, token] : [token, key]
  return long.startsWith(short) && long.length - short.length <= 2
}

/**
 * Question words carry no topic. They sit in several entries' phrasings, so
 * left unchecked "who won the world cup" looks like a question about who
 * Nekshan is. They still count toward coverage — they just can't carry a
 * match on their own.
 */
const INTERROGATIVES = new Set([
  'who', 'what', 'where', 'when', 'why', 'how', 'which', 'whose', 'whom',
])

const bagFor = (entry) =>
  new Set([
    ...entry.keys.map((k) => k.toLowerCase()),
    ...contentTokens(entry.ask.join(' ')),
    ...contentTokens(entry.id.replace(/-/g, ' ')),
  ])

const BAGS = new Map(KNOWLEDGE.map((entry) => [entry.id, bagFor(entry)]))

/**
 * How many entries each token appears in. A word in one entry ("wealthmax",
 * "college") identifies a question; a word in ten ("company", "experience")
 * barely narrows it. Without this, a generic word tied with a specific one and
 * array order decided — which is how "his work at Wealthmax" ended up
 * answering with his job title.
 */
const DOC_FREQ = (() => {
  const freq = new Map()
  BAGS.forEach((bag) => {
    bag.forEach((token) => freq.set(token, (freq.get(token) || 0) + 1))
  })
  return freq
})()

// An unrecognised word is treated as maximally distinctive and unmatched, so
// off-topic questions are pushed down rather than ignored.
const weightOf = (token) => {
  const df = DOC_FREQ.get(token)
  return df ? 1 / df : 1
}

// A single highly distinctive word is enough on its own — speech recognition
// mangles the words around a proper noun far more often than the noun itself.
const DISTINCTIVE = 0.5

/** Lexical overlap — carries Hinglish and English tech terms inside Hindi text. */
const keywordScore = (tokens, entry, extras) => {
  if (!tokens.length) return 0
  const bag = BAGS.get(entry.id) || bagFor(entry)

  // Product-name entries only fire when the product is actually named, so
  // "can i hire him" doesn't get answered with the Hire Central project.
  // Rescued bigrams count too: "with max" is Wealthmax being misheard.
  if (entry.requires) {
    const named = entry.requires.some(
      (r) =>
        tokens.includes(r) ||
        extras.includes(r) ||
        tokens.some((t) => isStemMatch(t, r))
    )
    if (!named) return 0
  }

  let exact = 0
  let matched = 0
  let floor = 0

  tokens.forEach((t) => {
    const w = weightOf(t)
    if (bag.has(t)) {
      exact += 1
      matched += w
      if (w >= DISTINCTIVE && !INTERROGATIVES.has(t)) floor = Math.max(floor, w * 0.9)
    } else if ([...bag].some((k) => isStemMatch(t, k))) {
      matched += w * 0.6
    }
  })

  // A proper noun recovered from mangled speech is strong evidence even
  // though it never appeared as a token of its own.
  extras.forEach((t) => {
    if (!bag.has(t)) return
    const w = weightOf(t)
    exact += 1
    matched += w
    if (w >= DISTINCTIVE) floor = Math.max(floor, w * 0.9)
  })

  // Short questions must land a real word, not a lookalike, or we end up
  // confidently answering something nobody asked.
  if (tokens.length <= 2 && exact === 0) return 0

  const total = tokens.reduce((sum, t) => sum + weightOf(t), 0)
  const coverage = total > 0 ? matched / total : 0

  // Half how much of the question this entry accounts for, half how telling
  // the single most distinctive word it matched was.
  return Math.min(coverage * 0.5 + floor * 0.5, 1)
}

const dot = (a, b) => {
  let sum = 0
  for (let i = 0; i < a.length; i += 1) sum += a[i] * b[i]
  return sum
}

/** Recognised spoken/typed commands, e.g. "clear chat". */
const COMMAND_PHRASES = COMMANDS.map((cmd) => ({
  id: cmd.id,
  done: cmd.done,
  // Kept as word runs, not a joined string: matching on a substring let
  // "clear all" shrink to "clear" and swallow "clear explanation of his role".
  runs: cmd.phrases
    .map((p) => rawTokens(p))
    .filter((words) => words.length >= 2),
}))

const containsRun = (words, run) => {
  for (let i = 0; i + run.length <= words.length; i += 1) {
    let hit = true
    for (let j = 0; j < run.length; j += 1) {
      if (words[i + j] !== run[j]) {
        hit = false
        break
      }
    }
    if (hit) return true
  }
  return false
}

export const matchCommand = (question) => {
  const words = rawTokens(question)
  if (words.length < 2) return null
  return (
    COMMAND_PHRASES.find((cmd) => cmd.runs.some((run) => containsRun(words, run))) ||
    null
  )
}

/** status: idle | loading | ready | error */
export const useSemanticBot = () => {
  const [status, setStatus] = useState('idle')
  const [progress, setProgress] = useState({ text: '', ratio: 0 })
  const embedderRef = useRef(null)
  const entryVectorsRef = useRef(null)
  const loadingRef = useRef(false)

  useEffect(
    () => () => {
      embedderRef.current = null
    },
    []
  )

  const load = useCallback(async () => {
    if (loadingRef.current || embedderRef.current) return
    loadingRef.current = true
    setStatus('loading')

    try {
      const { pipeline, env } = await import('@xenova/transformers')

      // Weights come from the HF CDN; nothing is bundled or self-hosted.
      env.allowLocalModels = false

      const embedder = await pipeline('feature-extraction', MODEL_ID, {
        quantized: true,
        progress_callback: (p) => {
          if (p.status === 'progress' && p.total) {
            setProgress({ text: p.file || '', ratio: (p.loaded || 0) / p.total })
          }
        },
      })

      // Embed every answer's question phrasings once, up front.
      const texts = KNOWLEDGE.map((entry) => entry.ask.join('. '))
      const output = await embedder(texts, { pooling: 'mean', normalize: true })
      const [rows, dim] = output.dims
      const flat = output.data

      const vectors = []
      for (let r = 0; r < rows; r += 1) {
        vectors.push(flat.slice(r * dim, (r + 1) * dim))
      }

      embedderRef.current = embedder
      entryVectorsRef.current = vectors
      setStatus('ready')
    } catch (err) {
      console.error('[NIKS AI] matcher failed to load', err)
      embedderRef.current = null
      setStatus('error')
    } finally {
      loadingRef.current = false
    }
  }, [])

  /** Returns the written answer for a question, in the requested language. */
  const answer = useCallback(async (question, lang = 'en') => {
    const useHindi = lang === 'hi' || isHindi(question)
    const pick = (obj) => (useHindi ? obj.hi : obj.en)

    if (GREETING_RE.test(question.trim())) return pick(GREETING)

    const raw = rawTokens(question)
    const base = raw.filter((t) => !STOP.has(t))

    // Questions aimed at the bot can only be answered by small talk.
    const aboutBot = isAboutBot(raw)
    const candidates = aboutBot ? SMALLTALK : KNOWLEDGE

    // No content words at all ("tell me about him") — that's the intro.
    if (!aboutBot && base.length === 0) {
      const intro = PORTFOLIO_ENTRIES.find((e) => e.id === 'intro')
      if (intro) return pick(intro)
    }

    // Give unknown words one chance to be a mangled proper noun, and try
    // adjacent pairs too — "with max" is Wealthmax split across two words.
    const tokens = repairTokens(base, VOCABULARY)
    const extras = bigrams(base)
      .map((b) => rescueProperNoun(b))
      .filter((b) => b && !tokens.includes(b))

    const lexical = candidates.map((entry) => keywordScore(tokens, entry, extras))

    let semantic = candidates.map(() => 0)
    if (embedderRef.current && entryVectorsRef.current && !aboutBot) {
      const out = await embedderRef.current(question, {
        pooling: 'mean',
        normalize: true,
      })
      // Vectors are normalised, so the dot product is the cosine similarity.
      semantic = entryVectorsRef.current.map((vec) => dot(vec, out.data))
    }

    let best = -1
    let bestScore = 0
    candidates.forEach((entry, i) => {
      const score = Math.max(semantic[i], lexical[i] * 0.95) + lexical[i] * 0.15
      if (score > bestScore) {
        bestScore = score
        best = i
      }
    })

    if (best >= 0 && bestScore >= MIN_SCORE) return pick(candidates[best])

    // Close, but not close enough to answer — name the topic and ask.
    if (best >= 0 && bestScore >= NEAR_MISS_SCORE) {
      const labels = useHindi ? TOPIC_LABELS.hi : TOPIC_LABELS.en
      const label = labels[candidates[best].id]
      if (label) return (useHindi ? NEAR_MISS.hi : NEAR_MISS.en)(label)
    }

    // Bot-directed questions with no match get the capability list, which is
    // more useful than "I don't know" when someone is asking what this is.
    if (aboutBot) {
      const caps = SMALLTALK.find((e) => e.id === 'capabilities')
      if (caps) return pick(caps)
    }

    return pick(FALLBACK)
  }, [])

  return { status, progress, load, answer }
}
