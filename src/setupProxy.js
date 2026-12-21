/**
 * Dev server only (react-scripts loads this file by name; it is never built).
 * Lets the recording page, http://localhost:3000/#record, save into
 * src/assets/voice.
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, 'assets/voice')
const MAX = 25 * 1024 * 1024
const AUDIO = /\.(mp3|m4a|mp4|aac|wav|ogg|opus|webm)$/i
const TYPES = { 'audio/mp4': 'mp4', 'audio/webm': 'webm' }

// Only this computer, and only the site's own page
const mine = (req) => {
  const local = /^(::1|(::ffff:)?127\.)/.test(req.socket.remoteAddress || '')
  const { origin, host } = req.headers
  return local && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host || '') && (!origin || origin === `http://${host}`)
}
const existing = (lang, name) =>
  fs.readdirSync(path.join(ROOT, lang)).filter((f) => AUDIO.test(f) && f.replace(AUDIO, '').toLowerCase() === name)

module.exports = (app) => {
  app.get('/__voice', (req, res) => {
    if (!mine(req)) return res.status(403).end()
    const all = ['en', 'hi'].flatMap((lang) =>
      fs.readdirSync(path.join(ROOT, lang)).filter((f) => AUDIO.test(f)).map((f) => `${lang}/${f.replace(AUDIO, '').toLowerCase()}`))
    return res.json(all)
  })

  app.post('/__voice/:lang/:name', (req, res) => {
    const { lang, name } = req.params
    const ext = TYPES[(req.headers['content-type'] || '').split(';')[0]]
    if (!mine(req)) return res.status(403).end()
    if (!/^(en|hi)$/.test(lang) || !/^[a-z0-9-]{1,60}$/.test(name) || !ext) return res.status(400).end()
    const chunks = []
    let size = 0
    req.on('data', (c) => {
      size += c.length
      if (size <= MAX) chunks.push(c)
    })
    req.on('end', () => {
      if (!size || size > MAX) return res.status(413).end()
      const old = existing(lang, name)
      const file = `${name}.${ext}`
      fs.writeFileSync(path.join(ROOT, lang, file), Buffer.concat(chunks))
      // Line times made for the clip this replaces no longer fit
      fs.rmSync(path.join(ROOT, lang, `${name}.json`), { force: true })
      old.filter((f) => f !== file).forEach((f) => fs.unlinkSync(path.join(ROOT, lang, f)))
      return res.json({ saved: `${lang}/${file}` })
    })
    return undefined
  })
}
