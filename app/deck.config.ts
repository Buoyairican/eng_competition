import type { DeckConfig, SlideDefinition } from '@deck/kit'
import { experts } from './content/experts'
import { scenes } from './content/scenes'
import { theme } from './src/theme'
import preshow from './slides/preshow'
import title from './slides/title'
import intro from './slides/intro'
import { partSlide } from './slides/part'
import { freezeSlide, outroFreeze } from './slides/freeze'
import { questionSlide } from './slides/question'
import { expertSlide } from './slides/expert'
import { wrappedSlides } from './slides/wrapped'
import final from './slides/final'
import resources from './slides/resources'
import credits from './slides/credits'

export const config: DeckConfig = {
  title: 'The Perfect Candidate',
  language: 'en',
  brand: theme,
}

/**
 * The show, in order. 37 screens. The intro video, the questions and Part 1 move on by themselves; every other
 * screen is one press, on a line of the script (see the press sheet):
 *   pre-show → title → video of the morning → Part 1 → (Freeze · Question · Expert) × 7 → Part 2
 *   → the psychologist's verdict (7 cards) → final question → resources → last freeze → credits
 */
export const slides: SlideDefinition[] = [
  preshow,
  title,
  intro,
  partSlide(1),
  ...scenes.flatMap((scene) => {
    const expert = experts.find((x) => x.scene === scene.n)
    if (!expert) throw new Error(`no expert for scene ${scene.n} in content/experts.ts`)
    return [freezeSlide(scene), questionSlide(scene), expertSlide(scene, expert)]
  }),
  partSlide(2),
  ...wrappedSlides,
  final,
  resources,
  outroFreeze,
  credits,
]
