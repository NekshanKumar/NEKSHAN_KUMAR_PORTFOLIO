/**
 * Query normalisation for NIKS AI.
 *
 * Split out from the matcher so it can be unit-tested without React.
 *
 * Three jobs, all driven by what actually went wrong in real use:
 *  1. Hindi speech recognition writes English words in Devanagari —
 *     "एक्सपीरियंस", "कांटेक्ट", "प्रोजेक्ट". Those are transliterated back to
 *     Latin so a single English key matches both scripts.
 *  2. Speech recognition mangles proper nouns. "Wealthmax" came back as
 *     "with Max", "Wells neck" and "welkemax" in one session. Known
 *     mishearings are mapped outright; the rest are caught phonetically.
 *  3. Grammar and conversational filler ("walk me through…", "निकाल कर दो")
 *     inflate the denominator in scoring and push real keyword hits below the
 *     confidence threshold, so they're stripped.
 */

/** Multi-word mishearings and phrasings, replaced before tokenising. */
const PHRASE_ALIASES = [
  // "Wealthmax" is the single most-mangled word in voice input.
  [/\bwith\s+max\b/g, 'wealthmax'],
  [/\bwealth\s+max\b/g, 'wealthmax'],
  [/\bwelth\s+max\b/g, 'wealthmax'],
  [/\bwells\s+max\b/g, 'wealthmax'],
  [/\bwells\s+neck\b/g, 'wealthmax'],
  [/\bwell\s+max\b/g, 'wealthmax'],
  [/\bwelcome\s+max\b/g, 'wealthmax'],
  [/\bwealth\s+marks?\b/g, 'wealthmax'],
  [/\bवेल्थ\s+मैक्स\b/g, 'wealthmax'],
  // Other proper nouns that arrive in pieces.
  [/\bpeople\s+central\b/g, 'peoplecentral people central'],
  [/\bpeople's\s+central\b/g, 'peoplecentral people central'],
  [/\bpharm\s*it\b/g, 'pharmit'],
  [/\bfarm\s*it\b/g, 'pharmit'],
  [/\bpharma\s*it\b/g, 'pharmit'],
  [/\bhire\s+central\b/g, 'hirecentral hire central'],
  [/\bhigher\s+central\b/g, 'hirecentral hire central'],
  [/\babby\s+bot\b/g, 'abby bot'],
  [/\bng\s+terminal\b/g, 'terminal'],
  [/\bamply\s+finance\b/g, 'amply finance'],
  [/\bnext\s*\.?\s*js\b/g, 'nextjs'],
  [/\breact\s*\.?\s*js\b/g, 'reactjs react'],
  [/\bnode\s+based\b/g, 'nodebased node'],
  [/\bno[\s-]code\b/g, 'nocode'],
  [/\bmulti[\s-]tenant\b/g, 'multitenant multi tenant'],
  [/\bteam\s+size\b/g, 'teamsize team size'],
  [/\b(many|much)\s+(people|members|developers|engineers)\b/g, 'teamsize team $2'],
  [/\bphone\s+number\b/g, 'phone number'],
  [/\bnotice\s+period\b/g, 'notice period'],
  // Conversational openers that carry no topic signal.
  [/\b(walk|take|guide|run)\s+me\s+(through|thru)\b/g, ' '],
  [/\b(tell|talk to|brief)\s+me\s+about\b/g, ' '],
  [/\bi\s*(a|')m\s+(talking|asking)\s+about\b/g, ' '],
  [/\bcould\s+you\s+(just|please)?\b/g, ' '],
]

/**
 * Devanagari spellings of English words, and Hindi words with a direct English
 * counterpart in the answer bank. Mapping them here means entry `keys` stay in
 * Latin only — one key covers both scripts.
 */
const TOKEN_ALIASES = {
  // English written in Devanagari by Hindi speech recognition
  'एक्सपीरियंस': 'experience', 'एक्सपीरिएंस': 'experience', 'अनुभव': 'experience',
  'तजुर्बा': 'experience', 'कांटेक्ट': 'contact', 'कॉन्टैक्ट': 'contact',
  'कॉंटैक्ट': 'contact', 'संपर्क': 'contact', 'प्रोजेक्ट': 'project',
  'प्रोजेक्ट्स': 'projects', 'प्रॉजेक्ट': 'project', 'परियोजना': 'project',
  'स्किल': 'skill', 'स्किल्स': 'skills', 'कौशल': 'skills',
  'कंपनी': 'company', 'कम्पनी': 'company', 'कंपनियाँ': 'companies',
  'कंपनियां': 'companies', 'कंपनियों': 'companies',
  'टीम': 'team', 'फोन': 'phone', 'फ़ोन': 'phone', 'मोबाइल': 'mobile',
  'नंबर': 'number', 'नम्बर': 'number', 'ईमेल': 'email', 'इमेल': 'email',
  'मेल': 'email', 'रिज्यूमे': 'resume', 'रेज्यूमे': 'resume', 'सीवी': 'cv',
  'रोल': 'role', 'भूमिका': 'role', 'पद': 'role',
  'काम': 'work', 'वर्क': 'work', 'नौकरी': 'job', 'जॉब': 'job',
  'साल': 'years', 'वर्ष': 'years', 'ईयर': 'year',
  'टेक्नोलॉजी': 'technology', 'तकनीक': 'technology', 'टेक': 'tech',
  'रिएक्ट': 'react', 'एंगुलर': 'angular', 'एंग्युलर': 'angular',
  'एआई': 'ai', 'हायर': 'hire', 'हायरिंग': 'hiring',
  'सैलरी': 'salary', 'वेतन': 'salary', 'तनख्वाह': 'salary', 'तनख़्वाह': 'salary', 'पैसा': 'salary',
  'पढ़ाई': 'education', 'शिक्षा': 'education', 'एजुकेशन': 'education',
  'कॉलेज': 'college', 'डिग्री': 'degree',
  'वेल्थमैक्स': 'wealthmax', 'वेल्थ': 'wealthmax',
  'व्हाट्सएप': 'whatsapp', 'वाट्सएप': 'whatsapp', 'लिंक्डइन': 'linkedin',
  'गिटहब': 'github', 'इंस्टाग्राम': 'instagram',
  'सर्विस': 'service', 'सर्विसेज': 'services', 'सेवा': 'services',
  'लीड': 'lead', 'डेवलपर': 'developer', 'इंजीनियर': 'engineer',
  'फ्रंटएंड': 'frontend', 'वेबसाइट': 'website', 'नाम': 'name',
  'रहते': 'live', 'रहता': 'live', 'कौन': 'who', 'कहाँ': 'where', 'कहां': 'where', 'शहर': 'city',
  'सुनाई': 'hear', 'आवाज़': 'audio', 'आवाज': 'audio',
  'मदद': 'help', 'धन्यवाद': 'thanks', 'शुक्रिया': 'thanks',
  'अलविदा': 'bye', 'नमस्कार': 'bye', 'हाल': 'how',
  'नेतृत्व': 'leadership', 'नेक्शन': 'nekshan', 'कुमार': 'kumar',
  'इतिहास': 'history', 'चैट': 'chat', 'क्लियर': 'clear', 'मिटा': 'clear',
  'हिस्ट्री': 'history', 'डिलीट': 'delete',
  // Hinglish written in Latin
  kaun: 'who', kahan: 'where', kaha: 'where', rehte: 'live', rahte: 'live',
  anubhav: 'experience', sampark: 'contact', kaushal: 'skills',
  naukri: 'job', kaam: 'work', saal: 'years', shehar: 'city',
  padhai: 'education', shiksha: 'education', vetan: 'salary', tankhwah: 'salary',
  paisa: 'salary', shukriya: 'thanks', dhanyavad: 'thanks',
  alvida: 'bye', namaskar: 'bye', madad: 'help', sunai: 'hear',
  netritva: 'leadership', khoobi: 'strengths', safar: 'career',
}

/**
 * Distinctive portfolio nouns worth recovering from a garbled transcript.
 * Deliberately a curated list, not every key — fuzzy-matching the whole
 * vocabulary invites exactly the false positives this is meant to prevent.
 */
const PROPER_NOUNS = [
  'wealthmax', 'peoplecentral', 'pharmit', 'nekshan', 'amply', 'reme',
  'abby', 'terminal', 'hirecentral', 'hrms', 'angular', 'reactjs',
  'nextjs', 'javascript', 'tailwind', 'bootstrap', 'signalr', 'monorepo',
  'mortgage', 'protection', 'applicant', 'attendance', 'reimbursement',
  'microservices', 'multitenant', 'experience', 'portfolio', 'projects',
  'companies', 'leadership', 'education', 'contact', 'resume', 'services',
]

/** Vowel-light skeleton — survives the vowel damage speech recognition does. */
const skeleton = (word) =>
  word
    .replace(/[^a-z]/g, '')
    .replace(/(.)\1+/g, '$1')
    .replace(/(?!^)[aeiou]/g, '')

const levenshtein = (a, b) => {
  if (a === b) return 0
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i]
    for (let j = 1; j <= b.length; j += 1) {
      row[j] = Math.min(
        prev[j] + 1,
        row[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      )
    }
    prev = row
  }
  return prev[b.length]
}

const PROPER_SKELETONS = PROPER_NOUNS.map((n) => ({ noun: n, skel: skeleton(n) }))

/**
 * Best proper-noun match for a token the vocabulary doesn't know, or null.
 * Thresholds are tight on purpose: a wrong rescue is worse than none.
 */
export const rescueProperNoun = (token) => {
  if (token.length < 4) return null
  if (PROPER_NOUNS.includes(token)) return token

  const skel = skeleton(token)
  if (skel.length < 3) return null

  let best = null
  let bestCost = Infinity
  PROPER_SKELETONS.forEach(({ noun, skel: target }) => {
    if (Math.abs(skel.length - target.length) > 2) return
    const cost = levenshtein(skel, target)
    const budget = target.length >= 6 ? 2 : 1
    if (cost <= budget && cost < bestCost) {
      bestCost = cost
      best = noun
    }
  })
  return best
}

/** Grammar and filler only — never a word that identifies a topic. */
export const STOP = new Set([
  // English grammar + conversational filler
  'what', 'is', 'his', 'he', 'the', 'a', 'an', 'of', 'does', 'do', 'and',
  'to', 'for', 'in', 'on', 'me', 'tell', 'about', 'can', 'you', 'i', 'has',
  'have', 'with', 'are', 'was', 'at', 'it', 'him', 'did', 'give', 'show',
  'please', 'just', 'okay', 'ok', 'so', 'like', 'some', 'any', 'all', 'that',
  'this', 'these', 'those', 'be', 'been', 'am', 'were', 'will', 'would',
  'could', 'should', 'my', 'your', 'their', 'here', 'from', 'by',
  'as', 'or', 'but', 'if', 'then', 'than', 'into', 'through', 'thru', 'over',
  // NOTE: 'there' is deliberately NOT a stop word — "are you there" is a real
  // question and it is that question's only content word.
  'walk', 'take', 'guide', 'explain', 'describe', 'share', 'let', 'know',
  'want', 'need', 'get', 'got', 'said', 'say', 'talking', 'asking', 'much',
  'us', 'we', 'they', 'them', 'also', 'very', 'really', 'actually',
  // Hindi / Hinglish — without these, grammar inflates the denominator and
  // genuine keyword hits score below the confidence threshold.
  'उनसे', 'उनका', 'उनकी', 'उनके', 'उन्होंने', 'उसका', 'उसकी', 'उसके', 'उसको',
  'इसका', 'इसकी', 'इसके', 'इससे', 'इसको', 'कैसे', 'करें', 'करना', 'करो',
  'कर', 'क्या', 'है', 'हैं', 'था', 'थे', 'थी', 'का', 'की', 'के', 'में', 'से',
  'को', 'पर', 'और', 'मुझे', 'बताइए', 'बताओ', 'बताएं', 'बता', 'वे', 'वह',
  'यह', 'ये', 'वो', 'कुछ', 'कितने', 'कितना', 'कितनी', 'सकते', 'सकता',
  'सकती', 'निकाल', 'दो', 'दीजिए', 'देना', 'जरा', 'ज़रा', 'अच्छा', 'ठीक',
  'ओके', 'तो', 'भी', 'ही', 'एक', 'सब', 'या', 'अगर', 'लेकिन', 'फिर',
  'kya', 'hai', 'hain', 'kaise', 'unka', 'unke', 'unki', 'mujhe', 'batao',
  'karo', 'kar', 'sakte', 'sakta', 'bata', 'woh', 'yeh', 'kitne', 'kitna',
  'aur', 'bhi', 'toh', 'thoda', 'zara', 'accha', 'theek',
  'आप', 'आपका', 'आपकी', 'आपके', 'आपने', 'आपको', 'आपसे', 'तुम', 'तुम्हारा',
  'तुम्हारी', 'तुम्हारे', 'तुमने', 'हो', 'aap', 'aapka', 'aapki', 'aapke', 'aapne',
  'aapse', 'tumhara', 'tumhari', 'tumne', 'ho',
  'किए', 'किया', 'किये', 'की', 'हुआ', 'हुई', 'हुए', 'रहे', 'रहा', 'रही',
  'लिए', 'वाले', 'वाला', 'वाली', 'जो', 'कौन-सी', 'कौनसी', 'कितनी',
  'kiya', 'kiye', 'raha', 'rahe', 'hua', 'liye', 'wala', 'wale',
])

// \p{M} is essential: Devanagari vowel signs are combining marks, not letters,
// so stripping them would shatter "कौन" into single characters that match nothing.
const SPLIT_RE = /[^\p{L}\p{N}\p{M}\s]/gu

/** Lowercase, apply phrase aliases, split, then apply token aliases. */
export const rawTokens = (text) => {
  let s = text.toLowerCase()
  PHRASE_ALIASES.forEach(([re, to]) => {
    s = s.replace(re, to)
  })
  return s
    .replace(SPLIT_RE, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1)
    .map((t) => TOKEN_ALIASES[t] || t)
}

export const contentTokens = (text) => rawTokens(text).filter((t) => !STOP.has(t))

/**
 * Content tokens, with unknown words given one chance to be recognised as a
 * mangled proper noun. `known` is the full matchable vocabulary.
 */
export const repairTokens = (tokens, known) =>
  tokens.map((t) => {
    if (known.has(t)) return t
    return rescueProperNoun(t) || t
  })

/** Adjacent pairs, so "with max" can be rescued as one word. */
export const bigrams = (tokens) => {
  const out = []
  for (let i = 0; i < tokens.length - 1; i += 1) out.push(tokens[i] + tokens[i + 1])
  return out
}
