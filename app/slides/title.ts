import { defineSlide } from '@deck/kit'
import { gsap } from 'gsap'
import { credits, everyone } from '../content/cast'
import { el, maskedWords } from '../src/dom'
import { sound } from '../src/sound'
import { world } from '../src/world/world'
import { fadeUp, howFrom, rise } from './common'

const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>'
const INFO =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 10.6v6.2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="7.4" r="1.35" fill="currentColor"/></svg>'

/** Seconds of the title's exit (the « Play » press): the intro video waits for it before it starts. */
export const TITLE_EXIT = 0.9

let playBtn: HTMLElement | null = null

/**
 * The title, during the prologue, as the page of a show on a streaming service: a still of the animated video
 * behind, the title, its details and a row with tonight's cast. On the press at the end of the prologue, « Play »
 * is pressed and the still opens into the video.
 */
export default defineSlide({
  id: 'title',
  claim: 'The Perfect Candidate: who is really being interviewed?',
  notes: 'Prologue. Stays up while the jury enters and Imane speaks, then the jury’s first lines. PRESS on Salma’s “Perfect. Then let’s be fast. Two candidates, one hour.”: the video of the morning plays.',
  transition: 'fade',
  build({ stage, tl }) {
    const hero = el('div', 'hero', stage)
    const bg = el('img', 'hero-bg', hero)
    bg.src = 'media/intro-hero.jpg'
    bg.alt = ''
    const shade = el('div', 'hero-shade', hero)

    const body = el('div', 'hero-body', hero)
    const badge = el('div', 'hero-badge', body)
    el('b', '', badge)
    el('span', '', badge).textContent = 'A live play · ENSA Kénitra'
    const title = el('h1', 'hero-title', body)
    const w1 = maskedWords(el('span', 'hero-line', title), 'The Perfect')
    const w2 = maskedWords(el('span', 'hero-line', title), 'Candidate')
    const meta = el('div', 'hero-meta', body)
    el('span', 'match', meta).textContent = '100% match'
    el('span', '', meta).textContent = '2026'
    el('span', 'rating', meta).textContent = '13+'
    el('span', '', meta).textContent = '2 candidates · 7 freezes'
    el('span', 'hd', meta).textContent = 'HD'
    const desc = el('div', 'hero-desc', body)
    desc.textContent = `A panel interview at ${credits.company}. Two candidates, the same five jurors. But who is really being interviewed?`
    const actions = el('div', 'hero-actions', body)
    const play = el('div', 'btn btn-play', actions)
    playBtn = play
    play.innerHTML = PLAY
    el('span', '', play).textContent = 'Play'
    const info = el('div', 'btn btn-info', actions)
    info.innerHTML = INFO
    el('span', '', info).textContent = 'More info'

    const row = el('div', 'hero-row', hero)
    el('div', 'row-title', row).textContent = 'Tonight’s cast'
    const tiles = el('div', 'row-tiles', row)
    const cards: HTMLElement[] = []
    for (const p of everyone) {
      const c = el('div', 'tile', tiles)
      const img = el('img', '', c)
      img.src = `media/${p.photo}`
      img.alt = ''
      const cap = el('div', 'tile-cap', c)
      el('div', 'tile-name', cap).textContent = p.fullName
      el('div', 'tile-role', cap).textContent = p.role.split(' · ')[0]!
      cards.push(c)
    }

    tl.fromTo(bg, { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 4.2, ease: 'expo.out' }, 0)
    tl.fromTo(shade, { opacity: 0.6 }, { opacity: 1, duration: 1.6 }, 0)
    fadeUp(tl, badge, 0.6, 10, 1.2)
    rise(tl, [...w1, ...w2], 0.8, { duration: 1.5, stagger: 0.12 })
    fadeUp(tl, meta, 1.5, 12, 1.1)
    fadeUp(tl, desc, 1.7, 12, 1.1)
    tl.fromTo([play, info], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.1 }, 1.9)
    fadeUp(tl, row.firstElementChild as HTMLElement, 2.2, 8, 1)
    tl.fromTo(cards, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.07 }, 2.3)
    tl.addLabel('step-0')

    // « Play »: the button is pressed, everything but the still steps away, the still comes forward to fill the screen.
    tl.addLabel('exit')
    tl.to(play, { scale: 0.92, duration: 0.12, ease: 'power2.out' })
    tl.to(play, { scale: 1.06, boxShadow: '0 0 0 6px rgba(255,255,255,0.35)', duration: 0.22, ease: 'power2.out' })
    tl.to([badge, title, meta, desc, actions], { opacity: 0, x: -40, duration: 0.45, ease: 'power2.in', stagger: 0.03 }, '<0.05')
    tl.to(row, { opacity: 0, y: 40, duration: 0.45, ease: 'power2.in' }, '<')
    tl.to(shade, { opacity: 0, duration: 0.55, ease: 'power2.inOut' }, '<0.1')
    tl.to(bg, { scale: 1.0, duration: 0.55, ease: 'power2.inOut' }, '<')
    tl.set(play, { clearProps: 'boxShadow' })
  },
  enter({ direction }) {
    if (direction === 'forward') sound.play('unfreeze', 0.8)
    if (playBtn) gsap.set(playBtn, { scale: 1, clearProps: 'boxShadow' })
    world.go({ mode: 'title', scene: 1, filled: 0 }, howFrom(direction))
  },
})
