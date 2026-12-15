import type { gsap } from 'gsap'
import { defineSlide, type SlideDefinition } from '@deck/kit'
import type { Scene } from '../content/scenes'
import { el, maskedWords } from '../src/dom'
import { sound } from '../src/sound'
import { world } from '../src/world/world'
import { howFrom, rise } from './common'

/** The FREEZE stamp with the line that caused it: shared by the seven scene freezes and the last one. */
function stamp(stage: HTMLElement, tl: gsap.core.Timeline, line: string, who: string): void {
  const box = el('div', 'fz', stage)
  const corners = el('div', 'fz-corners', box)
  for (let i = 0; i < 4; i++) el('i', '', corners)
  const ghostA = el('div', 'fz-word fz-ghost', box)
  const ghostB = el('div', 'fz-word fz-ghost', box)
  const word = el('div', 'fz-word', box)
  ghostA.textContent = ghostB.textContent = word.textContent = 'FREEZE'
  const quote = el('div', 'fz-quote', box)
  const lineEl = el('div', 'fz-line', quote)
  const words = maskedWords(lineEl, `“${line}”`)
  const whoEl = el('div', 'fz-who', quote)
  whoEl.textContent = `— ${who}`

  // The stamp: the word lands from slightly too big, its two ghosts snap in from the sides (a camera shake
  // caught at the moment of the pause), the viewfinder closes around it.
  tl.fromTo(word, { opacity: 0 }, { opacity: 1, duration: 0.04 }, 0)
  tl.fromTo(word, { scale: 1.28, letterSpacing: '0.34em' }, { scale: 1, letterSpacing: '0.1em', duration: 0.7, ease: 'expo.out' }, 0)
  tl.fromTo(ghostA, { opacity: 0.9, x: -46, scale: 1.28, letterSpacing: '0.34em' }, { opacity: 0, x: 0, scale: 1, letterSpacing: '0.1em', duration: 0.6, ease: 'expo.out' }, 0)
  tl.fromTo(ghostB, { opacity: 0.9, x: 46, scale: 1.28, letterSpacing: '0.34em' }, { opacity: 0, x: 0, scale: 1, letterSpacing: '0.1em', duration: 0.6, ease: 'expo.out' }, 0)
  tl.fromTo(corners, { opacity: 0, scale: 1.14 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'expo.out' }, 0.04)
  rise(tl, words, 0.45, { duration: 1.1, stagger: 0.05 })
  tl.fromTo(whoEl, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' }, 0.85)
}

/**
 * « Freeze! »: the press lands on the word. In the same instant the freeze sound hits, the screen flashes and turns
 * to ice, everything in the room stops (dust, light, clock), and FREEZE stamps itself in the middle, with the line
 * that caused it, held like a paused frame.
 */
export function freezeSlide(scene: Scene): SlideDefinition {
  return defineSlide({
    id: `scene-${scene.n}-freeze`,
    claim: `Freeze on scene ${scene.n}, ${scene.title}: “${scene.moment.line}”`,
    notes: `Scene ${scene.n}. You just said “Freeze!”. Now say: “${scene.narrator}” PRESS on the last words: “${scene.videoCue}”`,
    transition: 'cut',
    build({ stage, tl }) {
      stamp(stage, tl, scene.moment.line, scene.moment.who)
      tl.addLabel('step-0')
    },
    enter({ direction }) {
      if (direction === 'forward') sound.play('freeze')
      else sound.stopAll()
      world.go({ mode: 'frozen', scene: scene.n, filled: scene.n - 1 }, howFrom(direction))
    },
  })
}

/**
 * The last freeze, before the credits. Youssef: “We'll call you.” — Imane: “FREEZE!”. Everyone stops, Youssef too;
 * the room turns to ice with the same flash and sound as in the play. The next press (the bow) thaws it into the
 * credits.
 */
export const outroFreeze: SlideDefinition = defineSlide({
  id: 'outro-freeze',
  claim: 'The last freeze: “We’ll call you.”',
  notes: 'PRESS on Imane’s “FREEZE!” (right after Youssef’s “We’ll call you.”). Next PRESS on “Thank you, everyone!”: the credits.',
  transition: 'cut',
  build({ stage, tl }) {
    stamp(stage, tl, 'We’ll call you.', 'Youssef')
    tl.addLabel('step-0')
  },
  enter({ direction }) {
    if (direction === 'forward') sound.play('freeze')
    else sound.stopAll()
    world.go({ mode: 'outro', scene: 7, filled: 7 }, howFrom(direction))
  },
})
