import { defineSlide } from '@deck/kit'
import { gsap } from 'gsap'
import { candidateOf, people } from '../content/cast'
import { el, wait } from '../src/dom'
import { setSkipHandler, setStepHandler } from '../src/media/player'
import { world } from '../src/world/world'
import { howFrom } from './common'
import { TITLE_EXIT } from './title'

/** The animated video of the morning: Ayoub and Aya get ready for the same interview (app/public/media/). */
const FILE = 'intro-ayoub-aya'
/** Seconds before the end when the « Next » card comes up, with its countdown. */
const NEXT_AT = 7

let video: HTMLVideoElement
let still: HTMLElement
let top: HTMLElement
let bar: HTMLElement
let fill: HTMLElement
let time: HTMLElement
let next: HTMLElement
let nextFill: HTMLElement

function fmt(s: number): string {
  const v = Math.max(0, Math.ceil(s))
  return `-${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`
}

/** Everything back to the first frame: the still on top, no overlay. */
function rest(): void {
  gsap.killTweensOf([still, top, bar, next, nextFill])
  try {
    video.pause()
    video.currentTime = 0
  } catch {
    /* not loaded yet */
  }
  gsap.set(still, { opacity: 1, scale: 1 })
  gsap.set([top, bar, next], { opacity: 0 })
  gsap.set(next, { y: 30 })
  gsap.set([fill, nextFill], { scaleX: 0 })
  time.textContent = ''
}

/**
 * Between the prologue and Part 1: the video of the morning before the interview, full screen, like an episode
 * starting. It plays by itself; in its last seconds a « Next » card counts down to Part 1, and when it ends the show
 * moves on alone: Part 1 hits with a slam, and Ayoub barges in on it. Presses are ignored while it plays (a double
 * press cannot skip it); the keyboard's → or S end it at once.
 */
export default defineSlide({
  id: 'intro-video',
  claim: 'The morning before: Ayoub and Aya get ready for the same interview.',
  notes: 'Plays by itself (52 s), no press. When it ends, Part 1 comes with a slam: Ayoub barges in on it. → or S end it sooner.',
  transition: 'cut',
  build({ stage, tl }) {
    const box = el('div', 'iv', stage)
    video = el('video', 'iv-video', box)
    video.preload = 'auto'
    video.playsInline = true
    // First the team's own export, its picture untouched (no second compression); the smaller WebM only for a browser
    // that cannot play H.264.
    for (const [src, type] of [[`media/${FILE}.mp4`, 'video/mp4'], [`media/${FILE}.webm`, 'video/webm']] as const) {
      const s = el('source', '', video)
      s.src = src
      s.type = type
    }
    still = el('img', 'iv-still', box)
    ;(still as HTMLImageElement).src = 'media/intro-hero.jpg'
    ;(still as HTMLImageElement).alt = ''
    el('div', 'iv-shade', box)

    top = el('div', 'iv-top', box)
    el('div', 'iv-kicker', top).textContent = 'Prologue'
    el('div', 'iv-title', top).textContent = 'The morning before'
    el('div', 'iv-sub', top).textContent = 'Ayoub and Aya get ready for the same interview.'

    bar = el('div', 'iv-bar', box)
    const track = el('div', 'iv-track', bar)
    fill = el('i', '', track)
    time = el('div', 'iv-time', bar)

    next = el('div', 'iv-next', box)
    const who = people[candidateOf[1]]
    const img = el('img', '', next)
    img.src = `media/${who.photo}`
    img.alt = ''
    const txt = el('div', 'iv-next-text', next)
    el('div', 'iv-next-kicker', txt).textContent = 'Next'
    el('div', 'iv-next-title', txt).textContent = 'Part 1 · Candidate 1'
    el('div', 'iv-next-name', txt).textContent = who.fullName
    nextFill = el('i', '', el('div', 'iv-next-bar', txt))

    rest()
    tl.addLabel('step-0')
  },
  enter({ direction, signal, hold, advance }) {
    rest()
    world.go({ mode: 'intro', scene: 1, filled: 0 }, howFrom(direction))
    // Coming back from Part 1 (or a jump): the first frame waits for a press, nothing replays by itself.
    if (direction !== 'forward') return
    const release = hold()
    let raf = 0
    let finished = false
    let nextShown = false
    const finish = () => {
      if (finished || signal.aborted) return
      finished = true
      cancelAnimationFrame(raf)
      setStepHandler(null)
      setSkipHandler(null)
      video.pause()
      release()
      advance()
    }
    // The → that opened this screen is still being handled (main.ts asks for a step as soon as the presses are held):
    // → only gets its « skip the video » meaning once the video starts. S works at once.
    setSkipHandler(finish)
    video.addEventListener('ended', finish)
    signal.addEventListener('abort', () => {
      cancelAnimationFrame(raf)
      video.removeEventListener('ended', finish)
      setStepHandler(null)
      setSkipHandler(null)
      rest()
    }, { once: true })

    let lastT = -1
    let still8 = 0
    let lastNow = performance.now()
    const loop = (now: number) => {
      const dt = (now - lastNow) / 1000
      lastNow = now
      const t = video.currentTime
      const d = Number.isFinite(video.duration) ? video.duration : 0
      // Watchdog: a video that stops moving for 8 s counts as ended, so the show never hangs here.
      still8 = Math.abs(t - lastT) < 1e-4 ? still8 + dt : 0
      lastT = t
      if (still8 > 8) return finish()
      if (d > 0) {
        gsap.set(fill, { scaleX: Math.min(1, t / d) })
        time.textContent = fmt(d - t)
        if (!nextShown && d - t <= NEXT_AT) {
          nextShown = true
          gsap.to(next, { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out' })
          gsap.fromTo(nextFill, { scaleX: 0 }, { scaleX: 1, duration: Math.max(0.5, d - t), ease: 'none' })
        }
      }
      raf = requestAnimationFrame(loop)
    }

    // The title's « Play » runs first; the video starts as the still opens into it.
    void wait(TITLE_EXIT - 0.05, signal).then((ok) => {
      if (!ok) return
      setStepHandler(finish)
      try {
        video.currentTime = 0
      } catch {
        /* starts at 0 anyway */
      }
      video.play().then(
        () => {
          if (signal.aborted) return video.pause()
          raf = requestAnimationFrame(loop)
          const open = gsap.timeline()
          open.to(still, { opacity: 0, scale: 1.04, duration: 1.1, ease: 'power2.inOut' }, 0.1)
          open.fromTo(top, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 1, ease: 'expo.out' }, 0.5)
          open.to(top, { opacity: 0, duration: 0.9, ease: 'power2.in' }, 5.2)
          open.fromTo(bar, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.8)
          signal.addEventListener('abort', () => open.kill(), { once: true })
        },
        (err: unknown) => {
          // No video (a missing file, a browser that refuses): Part 1 comes anyway after a breath.
          console.error('intro video could not play', err)
          void wait(1.2, signal).then((go) => go && finish())
        },
      )
    })
  },
})
