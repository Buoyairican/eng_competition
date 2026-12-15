import { defineSlide, type SlideDefinition } from '@deck/kit'
import { gsap } from 'gsap'
import { el, run } from '../src/dom'
import { sound } from '../src/sound'
import { REVEAL_HOLD, world, type WorldState } from '../src/world/world'
import { howFrom } from './common'

interface PartText {
  kicker: string
  title: string
  meta: string[]
  desc: string
}

const TEXT: Record<1 | 2, PartText> = {
  1: {
    kicker: 'Part 1',
    title: 'Candidate 1',
    meta: ['Junior Network Technician', '7 scenes', '7 freezes'],
    desc: 'Ayoub is good, but he’s about to make some mistakes. When the Narrator says “Freeze!”, time stops and real professionals tell us what went wrong.',
  },
  2: {
    kicker: 'Part 2',
    title: 'Candidate 2',
    meta: ['Same panel', 'No freezes', 'No videos'],
    desc: 'Not the table. Not the chaos. Just the candidate. Watch what changes.',
  },
}

/**
 * A part begins: its screen names the part and the candidate, with the photos, names and roles of the candidate,
 * the Narrator and the five jurors (the cast layer of the world draws them). After REVEAL_HOLD the titles go and the
 * photos fly to their places on stage: the candidate under the scene, the Narrator under the lessons, the panel
 * along the bottom.
 *
 * Part 1 comes by itself at the end of the video of the morning, with a slam: Ayoub barges in on it.
 */
export function partSlide(part: 1 | 2): SlideDefinition {
  const text = TEXT[part]
  const state: WorldState = part === 1 ? { mode: 'acting', scene: 1, filled: 0 } : { mode: 'part2', scene: 7, filled: 7 }
  let box: HTMLElement | null = null
  let flash: HTMLElement | null = null

  return defineSlide({
    id: `part-${part}`,
    claim: `Part ${part}: ${text.title}. ${text.desc}`,
    notes:
      part === 1
        ? 'Comes by itself when the video ends, with a slam: Ayoub barges in on it (“Okay. Let’s start.”). Next PRESS: when you say “Freeze!”.'
        : 'PRESS on “…meet our second candidate, Aya.” Then say: “No freezes. No videos. Just watch.” Next PRESS: Youssef’s “Now, I will speak.”',
    transition: part === 1 ? 'cut' : 'fade',
    build({ stage, tl }) {
      box = el('div', `pt${part === 2 ? ' warm' : ''}`, stage)
      const kick = el('div', 'pt-kicker', box)
      el('b', '', kick)
      el('span', '', kick).textContent = text.kicker
      el('div', 'pt-title', box).textContent = text.title
      const meta = el('div', 'pt-meta', box)
      text.meta.forEach((m, i) => {
        if (i) el('i', '', meta)
        el('span', '', meta).textContent = m
      })
      el('div', 'pt-desc', box).textContent = text.desc
      el('div', 'pt-panel', box).textContent = 'The panel'
      flash = el('div', 'pt-flash', stage)
      gsap.set([box, flash], { opacity: 0 })
      tl.addLabel('step-0')
    },
    enter({ direction, signal }) {
      world.go(state, howFrom(direction))
      const b = box
      const f = flash
      if (!b || !f) return
      const parts = Array.from(b.children) as HTMLElement[]
      gsap.killTweensOf([b, f, ...parts])
      gsap.set(b, { opacity: 0, y: 0, filter: 'none' })
      gsap.set(parts, { clearProps: 'all' })
      gsap.set(f, { opacity: 0 })
      if (direction !== 'forward') return
      const [kicker, title, meta, desc, panelLabel] = parts as [HTMLElement, HTMLElement, HTMLElement, HTMLElement, HTMLElement]
      const tl = gsap.timeline({ paused: true })
      if (part === 1) {
        // The barge-in: the door slams, a white hit, the title lands a little too big and settles.
        sound.play('slam')
        tl.fromTo(f, { opacity: 0.85 }, { opacity: 0, duration: 0.6, ease: 'power2.out' }, 0)
        tl.set(b, { opacity: 1 }, 0)
        tl.fromTo([kicker, title], { opacity: 0, scale: 1.12, filter: 'blur(10px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.7, ease: 'expo.out', stagger: 0.05 }, 0.02)
        tl.fromTo(b, { x: -14 }, { x: 0, duration: 0.5, ease: 'elastic.out(1.2, 0.35)' }, 0)
      } else {
        tl.set(b, { opacity: 1 }, 0.3)
        tl.fromTo(kicker, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }, 0.35)
        tl.fromTo(title, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 1.4, ease: 'expo.out' }, 0.45)
      }
      tl.fromTo([meta, desc], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.12 }, part === 1 ? 0.45 : 0.9)
      tl.fromTo(panelLabel, { opacity: 0 }, { opacity: 1, duration: 0.8 }, part === 1 ? 0.9 : 1.1)
      tl.to(b, { opacity: 0, y: -24, filter: 'blur(6px)', duration: 0.6, ease: 'power2.in' }, REVEAL_HOLD - 0.35)
      tl.set(b, { y: 0, filter: 'none' })
      void run(tl, signal).then((done) => {
        if (!done) gsap.set(b, { opacity: 0, y: 0, filter: 'none' })
      })
    },
  })
}
