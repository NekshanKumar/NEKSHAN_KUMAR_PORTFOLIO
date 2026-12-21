import React, { useLayoutEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Types a block onto the page, typewriter style, once it is scrolled into view.
 *
 * Nothing in a block shows until the typing gets to it: cards, photos, rules
 * and buttons each appear as the caret reaches them. Blocks take turns, top to
 * bottom, so there is one thing to read at a time. If the caret runs below the
 * bottom of the window it waits there to be scrolled to.
 *
 * The page waits too: it is only as tall as the typing has reached (see "The
 * page's height"), so it can't be scrolled ahead of the text.
 *
 * Skipping: clicking a block completes it. Following a menu link, or tabbing
 * ahead, completes everything before the destination.
 *
 * The full text is in the DOM from the start, for search engines and screen
 * readers. Unreached elements carry `data-waiting`, and characters not yet
 * typed are painted transparent by a CSS custom highlight (both in index.css),
 * so nothing reflows. Browsers without the Highlight API, and visitors who
 * prefer less motion, simply get the finished page.
 */

// Typing speed, in milliseconds.
const PER_CHAR = 18
const PER_TITLE_CHAR = 75
const PER_CARD_TITLE_CHAR = 38
const PUNCTUATION_PAUSE = 90
const STEP_PAUSE = 70
const MAX_BLOCK = 9000
const CARET_LINGER = 700
const HURRY = 0.25 // extra speed per block waiting its turn, up to three
const NAV_CLEARANCE = 90 // px the floating nav covers at the foot of the window

// What counts as one thing arriving on the page.
const STEPS = [
  'h1', 'h2', 'h3', 'h4', 'p', 'li', '.stamp', '.btn', '.about_image', '.photo_print',
  '.about_details', '.about_detail', '.experience_panel-head', '.experience_skill',
  '.experience_log-row', '.portfolio_toggle', '.portfolio_tag', '.contact_option',
  '.contact_form-head', '.contact_field',
].join(',')

const canType = () =>
  typeof window !== 'undefined' &&
  typeof window.Highlight === 'function' &&
  Boolean(window.CSS && window.CSS.highlights)

const untyped = () => {
  const registry = window.CSS.highlights
  if (!registry.has('untyped')) registry.set('untyped', new window.Highlight())
  return registry.get('untyped')
}

// The letters just struck, still wet with red ink.
const struck = () => {
  const registry = window.CSS.highlights
  if (!registry.has('struck')) registry.set('struck', new window.Highlight())
  return registry.get('struck')
}
const WET_LETTERS = 3

/* ---------- The page's height ----------
 * Shortening the page, rather than intercepting wheel and touch events, keeps
 * scrolling native: it simply ends where the typing is, and grows with it.
 */

const pending = new Set()
const LEAD = 0.45 // how far down the window the typing sits at full scroll
let holdTimer = 0

const updateHold = () => {
  const page = document.documentElement
  if (!pending.size) {
    clearInterval(holdTimer)
    holdTimer = 0
    page.removeAttribute('data-held')
    return
  }
  const view = window.innerHeight
  let limit = Infinity
  pending.forEach((block) => {
    // The top of a section can always be scrolled to, so its title sits right.
    const section = block.root.closest('section, header')
    const top = section ? section.getBoundingClientRect().top + window.scrollY : 0
    limit = Math.min(limit, Math.max(block.y() - view * LEAD, top))
  })
  // Never shorter than where the visitor already is.
  const height = Math.ceil(Math.max(limit, window.scrollY) + view)
  page.style.setProperty('--typed-height', `${height}px`)
  page.setAttribute('data-held', '')
}

const isBefore = (a, b) =>
  Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) && !a.contains(b)

const finishBefore = (target) => {
  Array.from(pending).forEach((block) => {
    if (isBefore(block.root, target)) block.finish()
  })
  updateHold()
}

/** Completes everything up to and including `target`, so it can be scrolled to. */
export const revealThrough = (target) => {
  Array.from(pending).forEach((block) => {
    if (
      isBefore(block.root, target) ||
      block.root.contains(target) ||
      target.contains(block.root)
    ) {
      block.finish()
    }
  })
  updateHold()
}

// Runs before the browser follows the link, so there is a page to jump to.
const onLinkClick = (event) => {
  const link = event.target.closest && event.target.closest('a[href^="#"]')
  const id = link && link.getAttribute('href').slice(1)
  const target = id && document.getElementById(id)
  if (target) finishBefore(target)
}

const hold = (block) => {
  pending.add(block)
  if (holdTimer) return
  holdTimer = setInterval(updateHold, 120)
  document.addEventListener('click', onLinkClick, true)
  // After every block on the page has registered, before the first paint.
  Promise.resolve().then(updateHold)
}

const release = (block) => {
  pending.delete(block)
  if (!pending.size) {
    document.removeEventListener('click', onLinkClick, true)
    updateHold()
  }
}

/* ---------- Turn-taking ---------- */

const queue = []
let current = null
let pick = 0

const next = () => {
  clearTimeout(pick)
  // A beat, so every block entering on the same scroll is queued before the
  // topmost one is chosen.
  pick = setTimeout(() => {
    if (current || !queue.length) return
    queue.sort((a, b) =>
      (a.root.compareDocumentPosition(b.root) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
    current = queue.shift()
    current.start()
  }, 90)
}

const leaveQueue = (block) => {
  const at = queue.indexOf(block)
  if (at >= 0) queue.splice(at, 1)
  if (current === block) current = null
  next()
}

/* ---------- One block ---------- */

const msPerChar = (node) => {
  const el = node.parentElement
  if (el.closest('h1, h2')) return PER_TITLE_CHAR
  return el.closest('h3, h4') ? PER_CARD_TITLE_CHAR : PER_CHAR
}

// Lists, in reading order, when each element appears and each character lands.
const plan = (root) => {
  const events = []
  const nodes = []
  let clock = 0
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT)

  while (walker.nextNode()) {
    const node = walker.currentNode
    if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.matches(STEPS) && !node.closest('[data-always]')) {
        events.push({ at: clock, show: node })
        clock += STEP_PAUSE
      }
    } else if (node.data.trim() && !node.parentElement.closest('a, button, label')) {
      // Control labels arrive whole: no one should wait to learn what one does.
      const ms = msPerChar(node)
      const n = nodes.push(node) - 1
      for (let offset = 0; offset < node.length; offset += 1) {
        clock += ms * (0.5 + Math.random())
        events.push({ at: clock, n, offset })
        if (/[.,;:]/.test(node.data[offset])) clock += PUNCTUATION_PAUSE
      }
    }
  }

  const squeeze = Math.min(1, MAX_BLOCK / clock)
  events.forEach((event) => { event.at *= squeeze })
  return { events, nodes }
}

const createBlock = (root) => {
  let shown = []
  let ranges = []
  let caret = null
  let frame = 0
  let linger = 0
  let done = false
  let caretY = null
  let wet = null

  root.setAttribute('data-waiting', '')

  const finish = (typedOut = false) => {
    if (done) return
    done = true
    cancelAnimationFrame(frame)
    root.removeAttribute('data-waiting')
    shown.forEach((el) => el.removeAttribute('data-waiting'))
    ranges.forEach((range) => untyped().delete(range))
    if (wet) struck().delete(wet)
    // Skipped: the photo shouldn't be the one thing left to wait for.
    if (!typedOut) shown.forEach((el) => el.removeAttribute('data-printing'))
    if (caret && typedOut) linger = setTimeout(() => caret.remove(), CARET_LINGER)
    else if (caret) caret.remove()
    release(block)
    leaveQueue(block)
  }

  const start = () => {
    if (done) {
      // Completed by a click or a menu jump before its turn came round.
      leaveQueue(block)
      return
    }
    const { events, nodes } = plan(root)
    shown = events.filter((event) => event.show).map((event) => event.show)
    shown.forEach((el) => el.setAttribute('data-waiting', ''))
    ranges = nodes.map((node) => {
      const range = document.createRange()
      range.selectNodeContents(node)
      untyped().add(range)
      return range
    })
    root.removeAttribute('data-waiting')

    caret = document.createElement('span')
    caret.className = 'type_caret'
    caret.setAttribute('aria-hidden', 'true')
    // Inside the page's own layer, so the nav and the chat cover it.
    ;(document.getElementById('root') || document.body).appendChild(caret)

    const head = document.createRange()
    wet = document.createRange()
    struck().add(wet)
    let index = 0
    let typing = -1
    let elapsed = 0
    let last = 0

    const tick = (now) => {
      // Capped, so a background tab doesn't return to a wall of text.
      const step = last ? Math.min(now - last, 60) : 0
      last = now

      const box = caret.getBoundingClientRect()
      const waiting = typing >= 0 && box.top > window.innerHeight - NAV_CLEARANCE
      caret.style.visibility = waiting ? 'hidden' : '' // it would sit on top of the nav
      if (waiting && current === block) {
        // Off the bottom of the window: hold here, let another block go.
        current = null
        next()
      }

      if (!waiting) {
        elapsed += step * (1 + HURRY * Math.min(queue.length, 3))
        let stroke = null
        while (index < events.length && events[index].at <= elapsed) {
          const event = events[index]
          if (!event.show) stroke = event
          else {
            event.show.removeAttribute('data-waiting')
            // Photos print alongside the text; see .photo_print in index.css.
            if (event.show.matches('.photo_print')) event.show.setAttribute('data-printing', '')
          }
          index += 1
        }
        if (stroke) {
          const { n, offset } = stroke
          for (let i = Math.max(typing, 0); i < n; i += 1) untyped().delete(ranges[i])
          typing = n
          const node = nodes[n]
          const at = Math.min(offset + 1, node.length)
          ranges[n].setStart(node, at)
          head.setStart(node, Math.max(at - 1, 0))
          head.setEnd(node, at)
          wet.setStart(node, Math.max(at - WET_LETTERS, 0))
          wet.setEnd(node, at)
          const glyph = head.getBoundingClientRect()
          if (glyph.height) {
            caret.style.height = `${glyph.height}px`
            caret.style.width = `${glyph.height * 0.42}px`
            caretY = glyph.top + window.scrollY
            caret.style.transform =
              `translate(${glyph.right + window.scrollX + 2}px, ${glyph.top + window.scrollY}px)`
          }
        }
      }

      if (index >= events.length) finish(true)
      else frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }

  const block = {
    root,
    start,
    finish,
    y: () => (caretY === null ? root.getBoundingClientRect().top + window.scrollY : caretY),
    dispose: () => {
      finish()
      clearTimeout(linger)
      if (caret) caret.remove()
    },
  }
  hold(block)
  return block
}

/* ---------- Component ---------- */

const Reveal = ({ children, delay = 0, className, as: Tag = 'div', ...rest }) => {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  // Layout effect, so the block is hidden before the first paint.
  useLayoutEffect(() => {
    const root = ref.current
    if (reduced || !canType()) return undefined

    const block = createBlock(root)
    let timer = 0
    let queued = false

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !queued) {
        queued = true
        timer = setTimeout(() => { queue.push(block); next() }, delay * 1000)
      } else if (!entry.isIntersecting && entry.boundingClientRect.bottom <= 0) {
        clearTimeout(timer)
        block.finish()
        observer.disconnect()
      }
    }, { rootMargin: '0px 0px -10% 0px' })
    observer.observe(root)

    const skip = () => { clearTimeout(timer); block.finish() }
    root.addEventListener('pointerdown', skip)
    const tabbedInto = () => { finishBefore(root); skip() }
    root.addEventListener('focusin', tabbedInto)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
      root.removeEventListener('pointerdown', skip)
      root.removeEventListener('focusin', tabbedInto)
      block.dispose()
    }
  }, [reduced, delay])

  return <Tag ref={ref} className={className} {...rest}>{children}</Tag>
}

export default Reveal
