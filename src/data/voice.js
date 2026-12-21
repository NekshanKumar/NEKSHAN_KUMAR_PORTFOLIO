import { KNOWLEDGE, SMALLTALK, GREETING, FALLBACK } from './knowledgeBase'

/**
 * Finds Nekshan's own recordings. Any audio file in src/assets/voice/en or /hi
 * is picked up when the site is built; there is no list to maintain. Whatever
 * has no recording is read by the browser's voice.
 */
const files = require.context('../assets/voice', true, /\.(mp3|m4a|mp4|aac|wav|ogg|opus|webm)$/i)

const CLIPS = {}
files.keys().forEach((path) => {
  // "./en/tour-about.mp3" -> "en/tour-about"
  const name = path.replace(/^\.\//, '').replace(/\.\w+$/, '').toLowerCase()
  const asset = files(path)
  CLIPS[name] = asset.default || asset
})

// Generated clips come with a .json of when each line ends, as shares of the
// whole; for the rest, useNarrator goes by the length of the text.
const marks = require.context('../assets/voice', true, /\.json$/i)
const LINE_ENDS = {}
marks.keys().forEach((path) => {
  const clip = CLIPS[path.replace(/^\.\//, '').replace(/\.json$/i, '').toLowerCase()]
  if (clip) LINE_ENDS[clip] = marks(path)
})
export const lineEnds = (clip) => LINE_ENDS[clip]

const ENTRIES = [
  ...KNOWLEDGE,
  ...SMALLTALK,
  { id: 'greeting', ...GREETING },
  { id: 'fallback', ...FALLBACK },
]

export const tourClip = (stopId, lang) =>
  CLIPS[`${lang.startsWith('hi') ? 'hi' : 'en'}/tour-${stopId}`] || null

const entryOf = (text) => ENTRIES.find((e) => e.en === text || e.hi === text)

/** Which written answer this is. */
export const answerId = (text) => (entryOf(text) || {}).id

/** The recording of a written answer, looked up by the answer's own text. */
export const answerClip = (text) => {
  const entry = entryOf(text)
  if (!entry) return null
  return CLIPS[`${entry.hi === text ? 'hi' : 'en'}/${entry.id}`] || null
}
