import type { PersonId } from './cast'

/**
 * The psychologist's verdict, as « wrapped » cards: one press per juror, in the order Youssef speaks. Every number
 * and every phrase comes from the script (his verdict, and Siham's own « I decided in the first minute »).
 */
export interface JurorCard {
  who: PersonId
  /** Youssef's first words to this juror: the press goes on them. */
  cue: string
  /** The big number, counted up on screen, and what it counts. */
  count: { n: number; before: string; after: string }
  /** Smaller facts, shown one after another. A `strike` fact appears crossed out. */
  facts: Array<{ value: string; label: string; strike?: boolean }>
  /** What to do next time, when the script gives it. */
  tip: string | null
  /** The same count in a few words, for the summary card at the end. */
  summary: string
  /** The card's colours: the flat background, its shapes, and the ink on it (a loud pair, as in a year-in-review). */
  colors: [string, string, string]
}

export const verdictIntro = {
  cue: 'Now, I will speak.',
  kicker: 'Youssef’s notebook',
  title: ['The panel,', 'wrapped.'],
  sub: 'You talked to two candidates. He watched you.',
  stats: [
    { n: 2, label: 'candidates' },
    { n: 5, label: 'jurors' },
    { n: 1, label: 'notebook' },
  ],
}

export const jurors: JurorCard[] = [
  {
    who: 'aya-nafkha',
    cue: 'Aya, you cut Ayoub off eleven times.',
    count: { n: 11, before: 'You cut Ayoub off', after: 'times' },
    facts: [
      { value: '4', label: 'times you tried the same with Aya' },
      { value: 'She stayed calm.', label: 'Aya’s answer' },
    ],
    tip: 'Let people finish.',
    summary: 'cut-offs',
    colors: ['#ff4632', '#ffcff2', '#121212'],
  },
  {
    who: 'salah',
    cue: 'Salah, you looked at your phone seven times during Ayoub’s interview.',
    count: { n: 7, before: 'You looked at your phone', after: 'times during Ayoub’s interview' },
    facts: [
      { value: '0', label: 'CVs read' },
      { value: '20,000 dirhams', label: 'when you started to listen' },
    ],
    tip: null,
    summary: 'phone checks',
    colors: ['#cdf564', '#1e3264', '#121212'],
  },
  {
    who: 'siham',
    cue: 'Siham, you judged Ayoub by his tie and his voice.',
    count: { n: 1, before: 'You decided about Ayoub in the first', after: 'minute' },
    facts: [
      { value: 'His tie · his voice', label: 'what you judged Ayoub by' },
      { value: 'Too young', label: 'what you thought of Aya', strike: true },
    ],
    tip: 'Look at what people can do before you make up your mind.',
    summary: 'minute to decide',
    colors: ['#4100f5', '#f573a0', '#ffffff'],
  },
  {
    who: 'salma',
    cue: 'Salma, you led the jury.',
    count: { n: 3, before: 'You decided about Ayoub in', after: 'minutes' },
    facts: [
      { value: 'The clock', label: 'what you kept looking at' },
      { value: '0', label: 'score sheets' },
    ],
    tip: null,
    summary: 'minutes to decide',
    colors: ['#9cf0e1', '#2d46b9', '#121212'],
  },
]

export const verdictEnd = {
  cue: 'The candidate Aya did well. Hire her.',
  hire: { who: 'aya-hajjaj' as PersonId, line: 'Did well.', verdict: 'Hire her.' },
  fair: { who: 'ayoub' as PersonId, line: 'Made mistakes,', verdict: 'but deserved a fair chance.' },
}

export const verdictRules = {
  cue: 'Next time, read the CVs first.',
  kicker: 'Next time',
  rules: ['Read the CVs first.', 'Let each person finish.', 'Use a score sheet.', 'Give your own score first.', 'Then talk as a group.'],
  last: 'A good jury should not need a perfect candidate.',
}
