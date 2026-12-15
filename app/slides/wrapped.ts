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
 * The psychologist's verdict, told like a year-in-review « wrapped »: the dark streaming look gives way to loud
 * colour. One card per press, in the order Youssef speaks: the intro, each juror with what Youssef counted (the
 * numbers count up), the verdict on the two candidates, and what a fair jury does next time.
 */
const CARDS = 2 + jurors.length + 1

/** Where Youssef's photo sits on stage (the first of the panel, see src/world/cast.ts): the colour bursts from it. */
const BURST = { x: 360, y: 946 }

function frame(stage: HTMLElement, index: number, colors: [string, string, string], extra = ''): { box: HTMLElement; bg: HTMLElement; bars: HTMLElement[] } {
  const box = el('div', `wr ${extra}`.trim(), stage)
  box.style.setProperty('--wa', colors[0])
  box.style.setProperty('--wb', colors[1])
  box.style.setProperty('--wink', colors[2])
  const bg = el('div', 'wr-bg', box)
  for (let i = 0; i < 3; i++) el('i', `wr-shape s${i + 1}`, bg)
  const barsBox = el('div', 'wr-bars', box)
  const bars = Array.from({ length: CARDS }, (_, i) => {
    const b = el('i', i < index ? 'done' : '', barsBox)
    return el('b', '', b)
  })
  return { box, bg, bars }
}

/** The story bars: the current one fills while the card comes in. */
function fillBar(tl: gsap.core.Timeline, bars: HTMLElement[], index: number): void {
  tl.fromTo(bars[index]!, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0.1)
}

/** A number that counts up from 0 to `n` on the timeline. */
function countUp(tl: gsap.core.Timeline, node: HTMLElement, n: number, at: number, duration = 1.4): void {
  const o = { v: 0 }
  node.textContent = '0'
  tl.to(o, { v: n, duration, ease: 'power2.out', onUpdate: () => void (node.textContent = String(Math.round(o.v))) }, at)
  tl.fromTo(node, { scale: 0.7 }, { scale: 1, duration: duration + 0.4, ease: 'elastic.out(1, 0.55)' }, at)
}

function photo(parent: HTMLElement, id: keyof typeof people, cls: string): HTMLElement {
  const box = el('div', `wr-photo ${cls}`, parent)
  const img = el('img', '', box)
  img.src = `media/${people[id].photo}`
  img.alt = ''
  return box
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
      const { box, bg, bars } = frame(stage, 0, ['#3d10ff', '#ff2f8e', '#ffffff'], 'wr-intro')
      const head = el('div', 'wr-intro-head', box)
      const ph = photo(head, 'youssef', 'is-host')
      const who = el('div', 'wr-host', head)
      el('div', 'wr-kicker', who).textContent = verdictIntro.kicker
      el('div', 'wr-host-name', who).textContent = people.youssef.fullName
      el('div', 'wr-host-role', who).textContent = people.youssef.role
      const title = el('div', 'wr-intro-title', box)
      const words = verdictIntro.title.flatMap((line) => maskedWords(el('div', '', title), line))
      const sub = el('div', 'wr-intro-sub', box)
      sub.textContent = verdictIntro.sub
      const stats = el('div', 'wr-stats', box)
      const nums = verdictIntro.stats.map((s) => {
        const c = el('div', 'wr-stat', stats)
        const n = el('div', 'wr-stat-n', c)
        el('div', 'wr-stat-l', c).textContent = s.label
        return { c, n, v: s.n }
      })

      // The burst: the colour opens out of Youssef's photo, then everything lands on it.
      tl.fromTo(bg, { clipPath: `circle(0px at ${BURST.x}px ${BURST.y}px)` }, { clipPath: `circle(2300px at ${BURST.x}px ${BURST.y}px)`, duration: 1.3, ease: 'expo.inOut' }, 0)
      fillBar(tl, bars, 0)
      tl.fromTo(ph, { scale: 0, rotate: -20 }, { scale: 1, rotate: 0, duration: 1, ease: 'back.out(1.8)' }, 0.7)
      tl.fromTo(who, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.9, ease: 'expo.out' }, 0.85)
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
      const { box, bg, bars } = frame(stage, index, card.colors)
      const head = el('div', 'wr-head', box)
      const ph = photo(head, card.who, '')
      const who = el('div', 'wr-who', head)
      el('div', 'wr-kicker', who).textContent = 'Youssef’s notes on'
      const name = el('div', 'wr-name', who)
      const nameWords = maskedWords(name, p.name)
      el('div', 'wr-role', who).textContent = `${p.role} · ${p.fullName}`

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

      // A new colour sweeps in from the top left, then the photo, the name, the number counting up, the facts.
      tl.fromTo(bg, { clipPath: 'circle(0% at 0% 0%)' }, { clipPath: 'circle(150% at 0% 0%)', duration: 0.9, ease: 'expo.inOut' }, 0)
      fillBar(tl, bars, index)
      tl.fromTo(ph, { scale: 0, rotate: -14 }, { scale: 1, rotate: 0, duration: 0.9, ease: 'back.out(1.8)' }, 0.35)
      rise(tl, nameWords, 0.5, { duration: 0.9, stagger: 0.06 })
      tl.fromTo(who.lastElementChild!, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.7)
      tl.fromTo(who.firstElementChild!, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.45)
      rise(tl, beforeWords, 0.8, { duration: 0.9, stagger: 0.05 })
      countUp(tl, num, card.count.n, 1.15, card.count.n > 5 ? 1.6 : 1.1)
      tl.fromTo(after, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }, 1.6)
      factEls.forEach((f, i) => {
        tl.fromTo(f.c, { opacity: 0, x: 60, rotate: 2 }, { opacity: 1, x: 0, rotate: 0, duration: 0.9, ease: 'expo.out' }, 2.1 + i * 0.35)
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

function endSlide(index: number): SlideDefinition {
  return defineSlide({
    id: 'verdict-candidates',
    claim: 'The verdict: Aya did well, hire her. Ayoub made mistakes, but deserved a fair chance.',
    notes: `PRESS on Youssef’s “${verdictEnd.cue}”`,
    transition: 'cut',
    build({ stage, tl }) {
      const { box, bg, bars } = frame(stage, index, ['#0f5c45', '#071a2c', '#ffffff'], 'wr-end')
      const head = el('div', 'wr-end-head', box)
      el('div', 'wr-kicker', head).textContent = 'The verdict'
      const row = el('div', 'wr-end-row', box)
      const cards = [verdictEnd.hire, verdictEnd.fair].map((v, i) => {
        const c = el('div', `wr-cand ${i === 0 ? 'is-hire' : 'is-fair'}`, row)
        const ph = photo(c, v.who, '')
        el('div', 'wr-cand-name', c).textContent = people[v.who].fullName
        el('div', 'wr-cand-role', c).textContent = people[v.who].role
        el('div', 'wr-cand-line', c).textContent = v.line
        const verdict = el('div', 'wr-cand-verdict', c)
        if (i === 0) el('span', 'wr-check', verdict).innerHTML = CHECK_SVG
        el('span', '', verdict).textContent = v.verdict
        return { c, ph, verdict }
      })
      tl.fromTo(bg, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(80% at 50% 50%)', duration: 0.9, ease: 'expo.inOut' }, 0)
      fillBar(tl, bars, index)
      tl.fromTo(head, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }, 0.4)
      cards.forEach((k, i) => {
        const at = 0.55 + i * 0.9
        tl.fromTo(k.c, { opacity: 0, y: 50, rotate: i ? 2 : -2 }, { opacity: 1, y: 0, rotate: 0, duration: 1, ease: 'expo.out' }, at)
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

function rulesSlide(index: number): SlideDefinition {
  return defineSlide({
    id: 'verdict-rules',
    claim: `Next time: ${verdictRules.rules.join(' ')} ${verdictRules.last}`,
    notes: `PRESS on Youssef’s “${verdictRules.cue}” The last line comes by itself. It stays up through the last scene; next PRESS: Imane’s “…not the only ones being interviewed.”`,
    transition: 'cut',
    build({ stage, tl }) {
      const { box, bg, bars } = frame(stage, index, ['#ffd23f', '#ff8a1c', '#1b1000'], 'wr-rules')
      const left = el('div', 'wr-rules-list', box)
      el('div', 'wr-kicker', left).textContent = verdictRules.kicker
      el('div', 'wr-rules-h', left).textContent = 'For a fair jury'
      const items = verdictRules.rules.map((r, i) => {
        const li = el('div', 'wr-rule', left)
        el('b', '', li).textContent = String(i + 1)
        el('span', '', li).textContent = r
        return li
      })
      const last = el('div', 'wr-last', box)
      const ph = photo(last, 'youssef', '')
      const quote = el('div', 'wr-last-q', last)
      const qWords = maskedWords(quote, verdictRules.last)
      el('div', 'wr-last-who', last).textContent = `— Youssef, ${people.youssef.role.toLowerCase()}`

      tl.fromTo(bg, { clipPath: 'circle(0% at 100% 100%)' }, { clipPath: 'circle(150% at 100% 100%)', duration: 0.9, ease: 'expo.inOut' }, 0)
      fillBar(tl, bars, index)
      tl.fromTo(left.children[0]!, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.4)
      tl.fromTo(left.children[1]!, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' }, 0.45)
      tl.fromTo(items, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'expo.out', stagger: 0.32 }, 0.7)
      // The last line waits until the rules are said.
      tl.fromTo(last, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 3.2)
      tl.fromTo(ph, { scale: 0 }, { scale: 1, duration: 0.8, ease: 'back.out(1.8)' }, 3.2)
      rise(tl, qWords, 3.4, { duration: 1.1, stagger: 0.07 })
      tl.fromTo(last.lastElementChild!, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 4.4)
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
