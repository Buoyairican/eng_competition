import { defineSlide } from '@deck/kit'
import { credits, everyone, madeBy } from '../content/cast'
import { experts } from '../content/experts'
import { el } from '../src/dom'
import { sound } from '../src/sound'
import { world } from '../src/world/world'
import { howFrom } from './common'

/** After the bow: the cast with their photos, who made the play and its videos, and the professionals who answered. */
export default defineSlide({
  id: 'credits',
  claim: 'Credits: the cast, who made the play, and the professionals who answered.',
  notes: 'PRESS on Imane’s “Thank you, everyone!”: the unfreeze sound, everyone unfreezes and bows. The end.',
  transition: 'fade',
  build({ stage, tl }) {
    const box = el('div', 'cr', stage)
    const head = el('div', 'cr-head', box)
    el('div', 'cr-title', head).textContent = 'The Perfect Candidate'
    el('div', 'cr-sub', head).textContent = 'Cast & crew'

    const castRow = el('div', 'cr-cast', box)
    el('div', 'row-title', castRow).textContent = 'Cast'
    const tiles = el('div', 'row-tiles', castRow)
    const cards: HTMLElement[] = []
    for (const p of everyone) {
      const c = el('div', 'tile', tiles)
      const img = el('img', '', c)
      img.src = `media/${p.photo}`
      img.alt = ''
      const cap = el('div', 'tile-cap', c)
      el('div', 'tile-name', cap).textContent = p.fullName
      // The real name, then the role only: the character's first name would just repeat it.
      el('div', 'tile-role', cap).textContent = p.role.split(' · ')[0]!
      cards.push(c)
    }

    const cols = el('div', 'cr-cols', box)
    const rows: HTMLElement[] = []
    const madeCol = el('div', 'cr-col cr-made', cols)
    el('h3', '', madeCol).textContent = 'Made by'
    for (const m of madeBy) {
      const row = el('div', 'cr-row', madeCol)
      el('span', 'cr-role', row).textContent = m.role
      el('span', 'cr-actor', row).textContent = m.who
      rows.push(row)
    }
    const thanks = el('div', 'cr-col cr-thanks', cols)
    el('h3', '', thanks).textContent = 'With thanks to'
    const grid = el('div', 'cr-grid', thanks)
    for (const x of experts) {
      const row = el('div', 'cr-row', grid)
      el('span', 'cr-actor', row).textContent = (x.person.name ?? x.person.jobTitle) + (x.example ? ' (example)' : '')
      const where = x.person.company ? ` · ${x.person.company}` : ''
      // Only the first part of a double job title ("A · B"), so every entry stays short.
      const job = x.person.jobTitle.split(' · ')[0]
      el('span', 'cr-role', row).textContent = x.person.name ? `${job}${where}` : x.person.company ?? x.person.profile
      rows.push(row)
    }
    const foot = el('div', 'cr-foot', box)
    foot.textContent = credits.school

    tl.fromTo(head, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.4, ease: 'expo.out' }, 0.3)
    tl.fromTo(castRow.firstElementChild!, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.6)
    tl.fromTo(cards, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.07 }, 0.65)
    tl.fromTo(cols.querySelectorAll('h3'), { opacity: 0 }, { opacity: 1, duration: 0.8, stagger: 0.1 }, 1.1)
    tl.fromTo(rows, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.04 }, 1.2)
    tl.fromTo(foot, { opacity: 0 }, { opacity: 1, duration: 1 }, 2)
    tl.addLabel('step-0')
  },
  enter({ direction }) {
    // From the last freeze: everyone unfreezes for the bow, with the same sound as in the play.
    if (direction === 'forward') sound.play('unfreeze')
    world.go({ mode: 'credits', scene: 7, filled: 7 }, howFrom(direction))
  },
})
