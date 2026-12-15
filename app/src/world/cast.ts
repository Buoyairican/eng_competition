import { gsap } from 'gsap'
import { candidateOf, panel, people, type Person, type PersonId } from '../../content/cast'
import { el } from '../dom'

/**
 * The cast on stage: the photo, name and role of the candidate, the Narrator and the five jurors. They live above
 * the slides, like the rest of the HUD, so they can fly from one layout to another:
 *
 *   reveal  the part screen: the candidate large in the middle, the Narrator on the right, the panel in a row
 *   hud     while the actors play: the candidate top left (under the scene), the Narrator under the lessons, the
 *           panel along the bottom, each above their seat at the real table
 *
 * On a freeze everyone turns to ice except the Narrator, who is the one talking.
 */
type Part = 1 | 2

/** Where a photo sits: its centre on x, its top on y, its size (stage pixels, the stage is 1920 x 1080). */
interface Box {
  x: number
  y: number
  size: number
  /** Font sizes of the name and the role under the photo. */
  name: number
  role: number
}

/** The panel's centres, left to right. The bottom row can be raised for a room with `--cast-lift` (see styles.css). */
const PANEL_X = [360, 660, 960, 1260, 1560]

const HUD = {
  candidate: { x: 146, y: 268, size: 132, name: 27, role: 13 },
  narrator: { x: 1634, y: 560, size: 104, name: 23, role: 12 },
  panel: (i: number): Box => ({ x: PANEL_X[i]!, y: 900, size: 92, name: 21, role: 12 }),
}

const REVEAL = {
  candidate: { x: 1205, y: 128, size: 300, name: 44, role: 18 },
  narrator: { x: 1640, y: 200, size: 176, name: 27, role: 15 },
  panel: (i: number): Box => ({ x: PANEL_X[i]!, y: 646, size: 150, name: 24, role: 14 }),
}

interface Member {
  person: Person
  root: HTMLElement
  photo: HTMLElement
  full: HTMLElement
  short: HTMLElement
  names: HTMLElement[]
  roles: HTMLElement[]
}

export class Cast {
  readonly el: HTMLElement
  private members = new Map<PersonId, Member>()
  part: Part = 1
  layout: 'hidden' | 'reveal' | 'hud' = 'hidden'

  constructor(parent: HTMLElement) {
    this.el = el('div', 'cast', parent)
    for (const id of ['ayoub', 'aya-hajjaj', 'imane', ...panel] as PersonId[]) this.members.set(id, this.build(people[id]))
    this.place('hidden', 1, 0)
  }

  private build(person: Person): Member {
    const root = el('div', 'cm', this.el)
    root.dataset.id = person.id
    if (person.id === 'imane') root.classList.add('is-narrator')
    if (person.id === 'ayoub' || person.id === 'aya-hajjaj') root.classList.add('is-candidate')
    const photo = el('div', 'cm-photo', root)
    const img = el('img', '', photo)
    img.src = `media/${person.photo}`
    img.alt = ''
    img.decoding = 'async'
    el('i', 'cm-ice', photo)
    const label = (cls: string, role: string, name: string) => {
      const box = el('div', `cm-label ${cls}`, root)
      const r = el('div', 'cm-role', box)
      r.textContent = role
      const n = el('div', 'cm-name', box)
      n.textContent = name
      return { box, r, n }
    }
    const full = label('full', person.role, person.fullName)
    const short = label('short', person.short, person.name)
    return { person, root, photo, full: full.box, short: short.box, names: [full.n, short.n], roles: [full.r, short.r] }
  }

  /** Who is on stage in `part`: its candidate, the Narrator and the panel. */
  private onStage(part: Part): Set<PersonId> {
    return new Set<PersonId>([candidateOf[part], 'imane', ...panel])
  }

  private boxFor(id: PersonId, layout: 'reveal' | 'hud'): Box {
    const L = layout === 'reveal' ? REVEAL : HUD
    if (id === 'imane') return L.narrator
    if (id === 'ayoub' || id === 'aya-hajjaj') return L.candidate
    return L.panel(panel.indexOf(id))
  }

  private vars(m: Member, layout: 'reveal' | 'hud') {
    const b = this.boxFor(m.person.id, layout)
    return {
      root: { x: b.x - b.size / 2, y: b.y, width: b.size },
      photo: { width: b.size, height: b.size, borderRadius: Math.round(b.size * 0.09) },
      name: { fontSize: b.name },
      role: { fontSize: b.role },
    }
  }

  /** Put everyone in `layout` for `part`, at once. */
  place(layout: 'hidden' | 'reveal' | 'hud', part: Part, _d = 0): void {
    this.layout = layout
    this.part = part
    const on = this.onStage(part)
    for (const m of this.members.values()) {
      gsap.killTweensOf([m.root, m.photo, ...m.names, ...m.roles, m.full, m.short])
      const shown = layout !== 'hidden' && on.has(m.person.id)
      const v = this.vars(m, layout === 'reveal' ? 'reveal' : 'hud')
      gsap.set(m.root, { ...v.root, opacity: shown ? 1 : 0, scale: 1, filter: 'none' })
      gsap.set(m.photo, v.photo)
      gsap.set(m.names, v.name)
      gsap.set(m.roles, v.role)
      gsap.set(m.full, { opacity: layout === 'reveal' ? 1 : 0, y: 0 })
      gsap.set(m.short, { opacity: layout === 'reveal' ? 0 : 1, y: 0 })
    }
    this.ice(false)
  }

  /**
   * The part screen: everyone of `part` appears in the reveal layout, the candidate first, then the Narrator, then
   * the panel from left to right. With `fly`, the Narrator and the panel are already on stage: they fly back from
   * their corners, and the previous candidate's photo gives way to the new one.
   */
  reveal(part: Part, at = 0, fly = false): gsap.core.Timeline {
    const tl = gsap.timeline()
    const on = this.onStage(part)
    tl.add(() => {
      this.layout = 'reveal'
      this.part = part
      this.ice(false)
    }, at)
    const order: PersonId[] = [candidateOf[part], 'imane', ...panel]
    for (const m of this.members.values()) {
      if (!on.has(m.person.id)) tl.to(m.root, { opacity: 0, scale: 0.9, filter: 'blur(8px)', duration: 0.5, ease: 'power2.in' }, at)
    }
    order.forEach((id, k) => {
      const m = this.members.get(id)!
      const v = this.vars(m, 'reveal')
      if (fly && k > 0) {
        const t = at + (k === 1 ? 0.05 : 0.1 + (k - 2) * 0.05)
        const ease = 'power3.inOut'
        tl.to(m.root, { ...v.root, opacity: 1, scale: 1, duration: 1.2, ease }, t)
        tl.to(m.photo, { ...v.photo, duration: 1.2, ease }, t)
        tl.to(m.names, { ...v.name, duration: 1.2, ease }, t)
        tl.to(m.roles, { ...v.role, duration: 1.2, ease }, t)
        tl.to(m.short, { opacity: 0, duration: 0.4, ease: 'power2.in' }, t)
        tl.fromTo(m.full, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }, t + 0.75)
        return
      }
      const t = at + (fly ? 0.6 : k === 0 ? 0 : k === 1 ? 0.35 : 0.55 + (k - 2) * 0.09)
      tl.set(m.root, { ...v.root }, t)
      tl.set(m.photo, v.photo, t)
      tl.set(m.names, v.name, t)
      tl.set(m.roles, v.role, t)
      tl.set(m.full, { opacity: 1, y: 0 }, t)
      tl.set(m.short, { opacity: 0 }, t)
      tl.fromTo(m.root, { opacity: 0, scale: 0.86, filter: 'blur(10px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.9, ease: 'expo.out' }, t)
      tl.fromTo(m.full, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }, t + 0.2)
    })
    return tl
  }

  /**
   * From the part screen to the stage: each photo flies to its corner and shrinks, the long names give way to the
   * short ones. About 1.3 s.
   */
  toHud(part: Part, at = 0): gsap.core.Timeline {
    const tl = gsap.timeline()
    tl.add(() => {
      this.layout = 'hud'
      this.part = part
    }, at)
    const on = this.onStage(part)
    let k = 0
    for (const m of this.members.values()) {
      if (!on.has(m.person.id)) continue
      const v = this.vars(m, 'hud')
      const t = at + (m.person.id === 'imane' ? 0.08 : m.root.classList.contains('is-candidate') ? 0 : 0.14 + k++ * 0.05)
      const ease = 'power3.inOut'
      tl.to(m.root, { ...v.root, opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.2, ease }, t)
      tl.to(m.photo, { ...v.photo, duration: 1.2, ease }, t)
      tl.to(m.names, { ...v.name, duration: 1.2, ease }, t)
      tl.to(m.roles, { ...v.role, duration: 1.2, ease }, t)
      tl.to(m.full, { opacity: 0, duration: 0.45, ease: 'power2.in' }, t)
      tl.fromTo(m.short, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' }, t + 0.7)
    }
    return tl
  }

  /** Fade the whole cast in or out (the clips need the screen; the finale has no stage). */
  fade(on: boolean, d: number): gsap.core.Tween {
    return gsap.to(this.el, { opacity: on ? 1 : 0, duration: d, ease: on ? 'power2.out' : 'power2.in' })
  }

  /** The freeze: everyone turns to ice, except the Narrator. */
  ice(on: boolean): void {
    for (const m of this.members.values()) m.root.classList.toggle('is-ice', on && m.person.id !== 'imane')
  }
}
