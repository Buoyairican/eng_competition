import { defineSlide } from '@deck/kit'
import { everyone } from '../content/cast'
import { el } from '../src/dom'
import { world } from '../src/world/world'
import { howFrom } from './common'

const SPEAKER =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'

const AUDIENCE =
  '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="22" r="9" fill="currentColor"/><path d="M15 50c1.8-9 8.6-14 17-14s15.2 5 17 14" fill="currentColor"/><circle cx="13" cy="27" r="6" fill="currentColor" opacity=".55"/><path d="M1 50c1-6 5.6-9.6 11.6-9.6 2.4 0 4.6.6 6.4 1.7-2.4 2.3-4 5-4.8 7.9z" fill="currentColor" opacity=".55"/><circle cx="51" cy="27" r="6" fill="currentColor" opacity=".55"/><path d="M63 50c-1-6-5.6-9.6-11.6-9.6-2.4 0-4.6.6-6.4 1.7 2.4 2.3 4 5 4.8 7.9z" fill="currentColor" opacity=".55"/></svg>'

/**
 * Before the audience comes in: « Who’s watching? » with the eight actors and one more profile, the audience. One
 * press turns the sound on (browsers need a press first), picks the audience's profile and opens the title with a
 * soft whoosh: if you hear it, the sound works.
 */
export default defineSlide({
  id: 'preshow',
  claim: 'Before the show: who is watching? Press once, the sound check plays and the title opens.',
  notes: 'Before the audience comes in. Press once: the « Audience » profile is picked and you should hear a soft whoosh as the title appears.',
  transition: 'fade',
  build({ stage, tl }) {
    const box = el('div', 'center-stack pf', stage)
    const h = el('div', 'pf-h', box)
    h.textContent = 'Who’s watching?'
    const row = el('div', 'pf-row', box)
    const tiles: HTMLElement[] = []
    for (const p of everyone) {
      const t = el('div', 'pf-tile', row)
      const img = el('img', '', el('div', 'pf-img', t))
      img.src = `media/${p.photo}`
      img.alt = ''
      el('div', 'pf-name', t).textContent = p.id === 'aya-hajjaj' || p.id === 'aya-nafkha' ? p.id === 'aya-hajjaj' ? 'Aya H.' : 'Aya N.' : p.name
      tiles.push(t)
    }
    const you = el('div', 'pf-tile is-audience', row)
    el('div', 'pf-img', you).innerHTML = AUDIENCE
    el('div', 'pf-name', you).textContent = 'Audience'
    const hint = el('div', 'pre-hint', box)
    hint.innerHTML = SPEAKER
    el('span', '', hint).textContent = 'Sound check · press once to begin'

    tl.fromTo(h, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out' }, 0.1)
    tl.fromTo([...tiles, you], { opacity: 0, y: 26, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'expo.out', stagger: 0.06 }, 0.3)
    tl.fromTo(hint, { opacity: 0 }, { opacity: 1, duration: 1 }, 1.2)
    tl.addLabel('step-0')
    // The press picks the audience: the others step back, its profile comes forward, the screen dives into it.
    tl.addLabel('exit')
    tl.to(you, { scale: 1.12, duration: 0.25, ease: 'power2.out' })
    tl.to([h, hint, ...tiles], { opacity: 0, y: 10, duration: 0.45, ease: 'power2.in', stagger: 0.015 }, '<')
    tl.to(you, { scale: 3.2, opacity: 0, duration: 0.6, ease: 'power3.in' }, '>-0.05')
  },
  enter({ direction }) {
    world.go({ mode: 'preshow', scene: 1, filled: 0 }, howFrom(direction))
  },
})
