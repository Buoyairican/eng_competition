import { gsap } from 'gsap'
import type { StarBoard } from '../content/experts'
import { el } from './dom'

/**
 * The STAR method beside a clip, driven by the clip's own clock: the board opens when the person names the method,
 * each letter lands with its word when they say it, the step being talked about lights up, its example writes itself
 * under it, and at the end all four light up together. Everything is worked out from the time alone, so a skip, a
 * seek or a replay always shows the right state.
 */
export class Star {
  readonly root: HTMLElement
  private head: HTMLElement
  private steps: Array<{ box: HTMLElement; letter: HTMLElement; word: HTMLElement; ex: HTMLElement; on: boolean; exOn: boolean }>
  private open = false
  private lit = -2
  private all = false

  constructor(parent: HTMLElement, private board: StarBoard) {
    this.root = el('div', 'xp-star', parent)
    this.head = el('div', 'star-h', this.root)
    this.head.textContent = 'The STAR method'
    const row = el('div', 'star-row', this.root)
    this.steps = board.steps.map((s) => {
      const box = el('div', 'star-step', row)
      const letter = el('b', 'star-letter', box)
      letter.textContent = s.letter
      const word = el('span', 'star-word', box)
      word.textContent = s.word
      const ex = el('span', 'star-ex', box)
      ex.textContent = s.example
      return { box, letter, word, ex, on: false, exOn: false }
    })
    this.reset()
  }

  /** Hidden, as before the clip. */
  reset(): void {
    gsap.killTweensOf([this.root, this.head, ...this.steps.flatMap((s) => [s.box, s.letter, s.word, s.ex])])
    gsap.set(this.root, { opacity: 0, clearProps: 'transform' })
    gsap.set(this.head, { opacity: 0, y: 10 })
    for (const s of this.steps) {
      gsap.set(s.box, { opacity: 0, y: 26, scale: 0.9 })
      gsap.set(s.ex, { opacity: 0, y: 8 })
      s.box.classList.remove('is-lit')
      s.on = s.exOn = false
    }
    this.open = false
    this.lit = -2
    this.all = false
  }

  /** The clip is at `t` seconds. */
  update(t: number): void {
    const b = this.board
    const open = t >= b.at
    if (open !== this.open) {
      this.open = open
      if (open) {
        gsap.set(this.root, { opacity: 1 })
        gsap.to(this.head, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out', overwrite: true })
      } else this.reset()
    }
    if (!open) return
    b.steps.forEach((step, i) => {
      const s = this.steps[i]!
      const on = t >= step.at
      if (on !== s.on) {
        s.on = on
        if (on) {
          gsap.to(s.box, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.7)', overwrite: true })
          gsap.fromTo(s.letter, { scale: 1.6 }, { scale: 1, duration: 0.8, ease: 'expo.out' })
        } else gsap.set(s.box, { opacity: 0, y: 26, scale: 0.9 })
      }
      const exOn = t >= step.exampleAt
      if (exOn !== s.exOn) {
        s.exOn = exOn
        if (exOn) gsap.to(s.ex, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out', overwrite: true })
        else gsap.set(s.ex, { opacity: 0, y: 8 })
      }
    })
    // The step being talked about: the latest letter or example said, until the next one; all four at the end.
    const all = t >= b.allAt
    let lit = -1
    if (!all) {
      let last = -Infinity
      b.steps.forEach((step, i) => {
        for (const at of [step.at, step.exampleAt]) if (at <= t && at > last) { last = at; lit = i }
      })
    }
    if (lit !== this.lit || all !== this.all) {
      this.lit = lit
      this.all = all
      this.steps.forEach((s, i) => s.box.classList.toggle('is-lit', all || i === lit))
    }
  }
}
