/**
 * The cast of « The Perfect Candidate » (competition script), with each actor's photo in app/public/media/cast/.
 * `name` is what the play calls them; `fullName` is the actor. Shown on the part screens, on the stage during the
 * play (candidate top left, Narrator under the lessons, the panel along the bottom) and on the credits.
 */
export type PersonId = 'imane' | 'ayoub' | 'aya-hajjaj' | 'salma' | 'aya-nafkha' | 'siham' | 'salah' | 'youssef'

export interface Person {
  id: PersonId
  name: string
  fullName: string
  role: string
  /** The role in a few words, for the small name plates on stage. */
  short: string
  /** File in app/public/media/. */
  photo: string
}

const person = (id: PersonId, name: string, fullName: string, role: string, short: string): Person => ({
  id,
  name,
  fullName,
  role,
  short,
  photo: `cast/${id}.jpg`,
})

export const people: Record<PersonId, Person> = {
  imane: person('imane', 'Imane', 'Imane Elmrharraz', 'Narrator', 'Narrator'),
  ayoub: person('ayoub', 'Ayoub', 'Ayoub Ennaciri', 'Candidate 1', 'Candidate 1'),
  'aya-hajjaj': person('aya-hajjaj', 'Aya', 'Aya Hajjaj', 'Candidate 2', 'Candidate 2'),
  salma: person('salma', 'Salma', 'Salma Cheddad', 'HR Manager · Panel head', 'HR Manager'),
  'aya-nafkha': person('aya-nafkha', 'Aya Ennafkha', 'Aya Ennafkha', 'Director of Operations', 'Director'),
  siham: person('siham', 'Siham', 'Siham Salmani', 'Team Leader', 'Team Leader'),
  salah: person('salah', 'Salah', 'Salaheddine Moujahid', 'Finance Manager', 'Finance'),
  youssef: person('youssef', 'Youssef', 'Mohamed Youssef Qrayim', 'Work Psychologist', 'Psychologist'),
}

/** The panel from left to right, as the audience sees the table. */
export const panel: PersonId[] = ['youssef', 'salah', 'siham', 'aya-nafkha', 'salma']

/** The candidate of each part. */
export const candidateOf = { 1: 'ayoub', 2: 'aya-hajjaj' } as const satisfies Record<1 | 2, PersonId>

/** Everyone, in the order of the script's cast list. */
export const everyone: Person[] = (['imane', 'ayoub', 'aya-hajjaj', 'salma', 'aya-nafkha', 'siham', 'salah', 'youssef'] as const).map(
  (id) => people[id],
)

/** Who made the play and who brought each professional's video (the scene numbers). Shown on the credits. */
export const madeBy: Array<{ role: string; who: string }> = [
  { role: 'Idea of the play', who: 'Aya Ennafkha' },
  { role: 'Script', who: 'Ayoub Ennaciri' },
  { role: 'Animations', who: 'Ayoub Ennaciri & Mohamed Youssef Qrayim' },
  { role: 'Videos 1, 5 & 6', who: 'Imane Elmrharraz' },
  { role: 'Video 2', who: 'Aya Hajjaj' },
  { role: 'Video 3', who: 'Mohamed Youssef Qrayim' },
  { role: 'Videos 4 & 7', who: 'Ayoub Ennaciri' },
]

export const credits = {
  script: 'Ayoub Ennaciri',
  school: 'ENSA Kénitra · English class · CI2 GRST · 2026',
  company: 'TeleNet Solutions',
}
