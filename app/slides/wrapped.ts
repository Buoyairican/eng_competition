import { defineSlide, type SlideDefinition } from '@deck/kit'
import { gsap } from 'gsap'
import { people } from '../content/cast'
import { jurors, verdictEnd, verdictIntro, verdictRules, type JurorCard } from '../content/verdict'
import { el, maskedWords } from '../src/dom'
import { sound } from '../src/sound'
import { world } from '../src/world/world'
import { CHECK_SVG } from '../src/world/hud'
import { howFrom, rise } from './common'

/**
 * The psychologist's verdict, told like a music app's year-in-review story: the dark streaming look gives way to
 * flat, loud colour pairs, round heavy type, story bars at the top, a numbered top list and, at the end, the
 * summary card. One card per press, in the order Youssef speaks: the intro, each juror with what Youssef counted
 * (the number counts up), the two candidates ranked, and the summary with what a fair jury does next time.
 * Style only: no logo, name or sound of a real app.
 */
const CARDS = 2 + jurors.length + 1

/** Where Youssef's photo sits on stage (the first of the panel, see src/world/cast.ts): the colour bursts from it. */
const BURST = { x: 360, y: 946 }

/** Each card's colours: the flat background, the colour of its shapes, and the ink on it. */
type Colors = [bg: string, shape: string, ink: string]

function frame(stage: HTMLElement, index: number, colors: Colors, extra = ''): { box: HTMLElement; bg: HTMLElement; shapes: HTMLElement[]; bars: HTMLElement[] } {
  const box = el('div', `wr ${extra}`.trim(), stage)
  box.style.setProperty('--wa', colors[0])
  box.style.setProperty('--wb', colors[1])
  box.style.setProperty('--wink', colors[2])
  const bg = el('div', 'wr-bg', box)
  const shapes = [1, 2, 3, 4].map((i) => el('i', `wr-shape s${i}`, bg))
  const barsBox = el('div', 'wr-bars', box)
  const bars = Array.from({ length: CARDS }, (_, i) => {
    const b = el('i', i < index ? 'done' : '', barsBox)
    return el('b', '', b)
  })
  return { box, bg, shapes, bars }
}

/** The story bars: the current one fills while the card comes in. */
function fillBar(tl: gsap.core.Timeline, bars: HTMLElement[], index: number): void {
  tl.fromTo(bars[index]!, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0.1)
}

/** The shapes pop in after the colour, one after another, like stickers slapped on. */
function popShapes(tl: gsap.core.Timeline, shapes: HTMLElement[], at: number): void {
  tl.fromTo(shapes, { scale: 0 }, { scale: 1, duration: 1.1, ease: 'back.out(1.5)', stagger: 0.09 }, at)
}

/** A number that counts up from 0 to `n` on the timeline. */
function countUp(tl: gsap.core.Timeline, node: HTMLElement, n: number, at: number, duration = 1.4): void {
  const o = { v: 0 }
  node.textContent = '0'
  tl.to(o, { v: n, duration, ease: 'power2.out', onUpdate: () => void (node.textContent = String(Math.round(o.v))) }, at)
  tl.fromTo(node, { scale: 0.7 }, { scale: 1, duration: duration + 0.4, ease: 'elastic.out(1, 0.55)' }, at)
}

function photo(parent: HTMLElement, id: keyof typeof people, cls: string): HTMLElement {
  const box = el('div', `wr-photo ${cls}`.trim(), parent)
  const img = el('img', '', box)
  img.src = `media/${people[id].photo}`
  img.alt = ''
  return box
}

function pill(parent: HTMLElement, text: string): HTMLElement {
  const p = el('div', 'wr-pill', parent)
  p.textContent = text
  return p
}

function enterWrapped(direction: 'forward' | 'backward' | 'jump'): void {
  if (direction === 'forward') sound.play('pop', 0.9)
  world.go({ mode: 'wrapped', scene: 7, filled: 7 }, howFrom(direction))
}

function introSlide(): SlideDefinition {
  return defineSlide({
    id: 'verdict-intro',
    claim: 'The psychologist speaks: the panel, wrapped.',
    notes: `PRESS on Youssef’s “${verdictIntro.cue}” The colour bursts out of his photo. Next PRESS: “Aya, you cut Ayoub off eleven times.”`,
    transition: 'cut',
    build({ stage, tl }) {
      const { box, bg, shapes, bars } = frame(stage, 0, ['#121212', '#1ed760', '#ffffff'], 'wr-intro')
      const left = el('div', 'wr-intro-left', box)
      const kicker = pill(left, verdictIntro.kicker)
      const title = el('div', 'wr-intro-title', left)
      const words = verdictIntro.title.flatMap((line, i) => maskedWords(el('div', i === verdictIntro.title.length - 1 ? 'is-hi' : '', title), line))
      const sub = el('div', 'wr-intro-sub', left)
      sub.textContent = verdictIntro.sub
      const stats = el('div', 'wr-stats', left)
      const nums = verdictIntro.stats.map((s) => {
        const c = el('div', 'wr-stat', stats)
        const n = el('b', 'wr-stat-n', c)
        el('span', 'wr-stat-l', c).textContent = s.label
        return { c, n, v: s.n }
      })
      // Youssef in the middle of the rings, his name under them.
      const orbit = el('div', 'wr-orbit', box)
      const rings = [1, 2, 3].map((i) => el('i', `r${i}`, orbit))
      const ph = photo(orbit, 'youssef', 'is-host')
      const host = el('div', 'wr-host', box)
      el('div', 'wr-host-name', host).textContent = people.youssef.fullName
      el('div', 'wr-host-role', host).textContent = people.youssef.role

      // The burst: the colour opens out of Youssef's photo, then everything lands on it.
      tl.fromTo(bg, { clipPath: `circle(0px at ${BURST.x}px ${BURST.y}px)` }, { clipPath: `circle(2300px at ${BURST.x}px ${BURST.y}px)`, duration: 1.3, ease: 'expo.inOut' }, 0)
      fillBar(tl, bars, 0)
      popShapes(tl, shapes, 0.55)
      tl.fromTo(rings, { scale: 0 }, { scale: 1, duration: 1.2, ease: 'back.out(1.4)', stagger: 0.12 }, 0.6)
      tl.fromTo(ph, { scale: 0, rotate: -20 }, { scale: 1, rotate: 0, duration: 1, ease: 'back.out(1.8)' }, 0.9)
      tl.fromTo(host, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' }, 1.2)
      tl.fromTo(kicker, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(2)' }, 0.8)
      rise(tl, words, 0.95, { duration: 1.1, stagger: 0.08 })
      tl.fromTo(sub, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }, 1.5)
      nums.forEach((s, i) => {
        tl.fromTo(s.c, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' }, 1.8 + i * 0.15)
        countUp(tl, s.n, s.v, 1.9 + i * 0.15, 0.9)
      })
      tl.set(bg, { clipPath: 'none' })
      tl.addLabel('step-0')
    },
    enter({ direction }) {
      enterWrapped(direction)
    },
  })
}

function jurorSlide(card: JurorCard, index: number): SlideDefinition {
  const p = people[card.who]
  return defineSlide({
    id: `verdict-${card.who}`,
    claim: `${p.name}: ${card.count.before} ${card.count.n} ${card.count.after}.`,
    notes: `PRESS on Youssef’s “${card.cue}”`,
    transition: 'cut',
    build({ stage, tl }) {
      const { box, bg, shapes, bars } = frame(stage, index, card.colors, 'wr-juror')
      const head = el('div', 'wr-head', box)
      const ph = photo(head, card.who, '')
      const who = el('div', 'wr-who', head)
      const kicker = pill(who, 'Youssef’s notes on')
      const name = el('div', 'wr-name', who)
      const nameWords = maskedWords(name, p.name)
      const role = el('div', 'wr-role', who)
      // The actor's full name, unless the character already goes by it.
      role.textContent = p.fullName === p.name ? p.role : `${p.role} · ${p.fullName}`

      const count = el('div', 'wr-count', box)
      const before = el('div', 'wr-before', count)
      const beforeWords = maskedWords(before, card.count.before)
      const num = el('div', 'wr-num', count)
      const after = el('div', 'wr-after', count)
      after.textContent = card.count.after

      const facts = el('div', 'wr-facts', box)
      const factEls = card.facts.map((f) => {
        const c = el('div', `wr-fact${f.strike ? ' strike' : ''}`, facts)
        const v = el('div', 'wr-val', c)
        el('span', '', v).textContent = f.value
        const line = f.strike ? el('i', 'wr-strike', v) : null
        el('div', 'wr-label', c).textContent = f.label
        return { c, line }
      })
      let tip: HTMLElement | null = null
      if (card.tip) {
        tip = el('div', 'wr-tip', box)
        el('b', '', tip).textContent = 'Next time'
        el('span', '', tip).textContent = card.tip
      }

      // A new colour sweeps in from the top left, the shapes pop, then the photo, the name, the number counting
      // up, and the facts slapped on like stickers.
      tl.fromTo(bg, { clipPath: 'circle(0% at 0% 0%)' }, { clipPath: 'circle(150% at 0% 0%)', duration: 0.9, ease: 'expo.inOut' }, 0)
      fillBar(tl, bars, index)
      popShapes(tl, shapes, 0.3)
      tl.fromTo(ph, { scale: 0, rotate: -14 }, { scale: 1, rotate: 0, duration: 0.9, ease: 'back.out(1.8)' }, 0.35)
      tl.fromTo(kicker, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' }, 0.45)
      rise(tl, nameWords, 0.5, { duration: 0.9, stagger: 0.06 })
      tl.fromTo(role, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.7)
      rise(tl, beforeWords, 0.8, { duration: 0.9, stagger: 0.05 })
      countUp(tl, num, card.count.n, 1.15, card.count.n > 5 ? 1.6 : 1.1)
      tl.fromTo(after, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }, 1.6)
      factEls.forEach((f, i) => {
        const tilt = i % 2 ? 1.6 : -1.6
        tl.fromTo(f.c, { opacity: 0, scale: 1.25, rotate: tilt * 4 }, { opacity: 1, scale: 1, rotate: tilt, duration: 0.7, ease: 'back.out(1.7)' }, 2.1 + i * 0.35)
        if (f.line) tl.fromTo(f.line, { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power3.inOut' }, 3.1 + i * 0.35)
      })
      if (tip) tl.fromTo(tip, { opacity: 0, y: 24, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'back.out(1.6)' }, 3.0)
      tl.set(bg, { clipPath: 'none' })
      tl.addLabel('step-0')
    },
    enter({ direction }) {
      enterWrapped(direction)
    },
  })
}

/** The two candidates as a numbered top list: Aya first (hire her), Ayoub second (a fair chance). */
function endSlide(index: number): SlideDefinition {
  return defineSlide({
    id: 'verdict-candidates',
    claim: 'The verdict: Aya did well, hire her. Ayoub made mistakes, but deserved a fair chance.',
    notes: `PRESS on Youssef’s “${verdictEnd.cue}”`,
    transition: 'cut',
    build({ stage, tl }) {
      const { box, bg, shapes, bars } = frame(stage, index, ['#121212', '#1ed760', '#ffffff'], 'wr-end')
      const head = el('div', 'wr-end-head', box)
      const kicker = pill(head, 'The verdict')
      const h = el('div', 'wr-end-h', head)
      const hWords = maskedWords(h, 'Youssef’s top candidates')
      const list = el('div', 'wr-top', box)
      const rows = [verdictEnd.hire, verdictEnd.fair].map((v, i) => {
        const r = el('div', `wr-top-row ${i === 0 ? 'is-hire' : 'is-fair'}`, list)
        el('div', 'wr-rank', r).textContent = String(i + 1)
        const ph = photo(r, v.who, '')
        const txt = el('div', 'wr-top-txt', r)
        el('div', 'wr-top-name', txt).textContent = people[v.who].fullName
        el('div', 'wr-top-role', txt).textContent = people[v.who].role
        const say = el('div', 'wr-top-say', r)
        el('div', 'wr-top-line', say).textContent = v.line
        const verdict = el('div', 'wr-top-verdict', say)
        if (i === 0) el('span', 'wr-check', verdict).innerHTML = CHECK_SVG
        el('span', '', verdict).textContent = v.verdict
        return { r, ph, verdict }
      })
      tl.fromTo(bg, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(80% at 50% 50%)', duration: 0.9, ease: 'expo.inOut' }, 0)
      fillBar(tl, bars, index)
      popShapes(tl, shapes, 0.3)
      tl.fromTo(kicker, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' }, 0.35)
      rise(tl, hWords, 0.45, { duration: 0.9, stagger: 0.06 })
      rows.forEach((k, i) => {
        const at = 0.8 + i * 0.9
        tl.fromTo(k.r, { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: 1, ease: 'expo.out' }, at)
        tl.fromTo(k.ph, { scale: 0 }, { scale: 1, duration: 0.8, ease: 'back.out(1.8)' }, at + 0.15)
        tl.fromTo(k.verdict, { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(2)' }, at + 0.6)
      })
      tl.set(bg, { clipPath: 'none' })
      tl.addLabel('step-0')
    },
    enter({ direction }) {
      enterWrapped(direction)
    },
  })
}

/**
 * The summary card that closes the story: Youssef's photo, his rules for a fair jury as a top five, the panel in
 * numbers (the four counts from the cards before), and his last line where the big stat would be.
 */
function rulesSlide(index: number): SlideDefinition {
  return defineSlide({
    id: 'verdict-rules',
    claim: `Next time: ${verdictRules.rules.join(' ')} ${verdictRules.last}`,
    notes: `PRESS on Youssef’s “${verdictRules.cue}” The last line comes by itself. It stays up until Imane’s “Well… two candidates, one panel, two very different stories.”`,
    transition: 'cut',
    build({ stage, tl }) {
      const { box, bg, shapes, bars } = frame(stage, index, ['#1ed760', '#121212', '#121212'], 'wr-rules')
      const card = el('div', 'wr-sum', box)
      const side = el('div', 'wr-sum-side', card)
      const ph = photo(side, 'youssef', 'is-sum')
      const sideTxt = el('div', 'wr-sum-who', side)
      el('div', 'wr-sum-name', sideTxt).textContent = people.youssef.fullName
      el('div', 'wr-sum-role', sideTxt).textContent = `${people.youssef.role}’s notebook`

      const cols = el('div', 'wr-sum-cols', card)
      const rulesCol = el('div', 'wr-sum-col', cols)
      el('div', 'wr-sum-h', rulesCol).textContent = 'For a fair jury'
      const items = verdictRules.rules.map((r, i) => {
        const li = el('div', 'wr-sum-li', rulesCol)
        el('b', '', li).textContent = String(i + 1)
        el('span', '', li).textContent = r
        return li
      })
      const numsCol = el('div', 'wr-sum-col', cols)
      el('div', 'wr-sum-h', numsCol).textContent = 'The panel in numbers'
      const counts = jurors.map((j) => {
        const li = el('div', 'wr-sum-li is-num', numsCol)
        const n = el('b', '', li)
        // Like a song and its artist: what was counted, then who, smaller.
        const txt = el('span', '', li)
        txt.textContent = j.summary
        el('small', 'wr-sum-sub', txt).textContent = people[j.who].name
        return { li, n, v: j.count.n }
      })

      const last = el('div', 'wr-sum-last', card)
      el('div', 'wr-sum-h', last).textContent = 'Last word'
      const quote = el('div', 'wr-sum-q', last)
      const qWords = maskedWords(quote, verdictRules.last)

      tl.fromTo(bg, { clipPath: 'circle(0% at 100% 100%)' }, { clipPath: 'circle(150% at 100% 100%)', duration: 0.9, ease: 'expo.inOut' }, 0)
      fillBar(tl, bars, index)
      popShapes(tl, shapes, 0.3)
      tl.fromTo(card, { opacity: 0, y: 60, rotate: -1.5, scale: 0.94 }, { opacity: 1, y: 0, rotate: 0, scale: 1, duration: 1, ease: 'expo.out' }, 0.3)
      tl.fromTo(ph, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'back.out(1.6)' }, 0.55)
      tl.fromTo(sideTxt, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.8)
      tl.fromTo(cols.querySelectorAll('.wr-sum-h'), { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.1 }, 0.6)
      tl.fromTo(items, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.8, ease: 'expo.out', stagger: 0.32 }, 0.7)
      counts.forEach((c, i) => {
        tl.fromTo(c.li, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.8, ease: 'expo.out' }, 1.0 + i * 0.25)
        countUp(tl, c.n, c.v, 1.05 + i * 0.25, 0.9)
      })
      // The last line waits until the rules are said.
      tl.fromTo(last, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 3.2)
      rise(tl, qWords, 3.4, { duration: 1.1, stagger: 0.07 })
      tl.set(bg, { clipPath: 'none' })
      tl.addLabel('step-0')
    },
    enter({ direction }) {
      enterWrapped(direction)
    },
  })
}

export const wrappedSlides: SlideDefinition[] = [
  introSlide(),
  ...jurors.map((j, i) => jurorSlide(j, i + 1)),
  endSlide(jurors.length + 1),
  rulesSlide(jurors.length + 2),
]
