/**
 * The seven scenes of Part 1, from « The Perfect Candidate » (competition script). Every text here is the script's own:
 * scene titles, the « Lesson on screen » sentences, and the Narrator's lines. `label` is the short form shown on
 * the lesson board; `audience` says who the lesson is for (the twist of the finale: three lessons are the jury's).
 */
export interface Scene {
  n: number
  title: string
  /** « Lesson on screen », word for word. */
  lesson: string
  /** The lesson in two or three words, for the lesson board. */
  label: string
  /** The question on screen after the freeze, before the professional answers it. */
  question: { topic: string; text: string }
  audience: 'candidate' | 'jury'
  /** The line that sums up the mistake, shown as a frozen quote on the freeze screen. */
  moment: { who: string; line: string }
  /** The Narrator's words after « Freeze! »; the press for the video comes on the last sentence. */
  narrator: string
  /** The last sentence of `narrator`: the cue for the video press. */
  videoCue: string
  /**
   * Seconds between the end of the unfreeze and the moment the scene tag shows the next scene: the time the
   * actors need for the lines left in this scene. Estimated from the script; set them from a rehearsal video.
   */
  tailSeconds: number
}

export const scenes: Scene[] = [
  {
    n: 1,
    title: 'The Late Candidate',
    lesson: 'Punctuality shows respect and professionalism.',
    label: 'Be on time',
    question: { topic: 'Being Late', text: 'How much can arriving late affect an interview?' },
    audience: 'candidate',
    moment: { who: 'Ayoub', line: 'Okay. Let’s start.' },
    narrator:
      'Okay, let’s rewind. Fifteen minutes late. No “hello”, no “sorry”, and then, “it’s the traffic”. You know, interviewers decide a lot in the first thirty seconds, and Ayoub has just burned them all. So, how bad is it really? Let’s ask someone who sits on the other side of the table.',
    videoCue: 'Let’s ask someone who sits on the other side of the table.',
    tailSeconds: 24,
  },
  {
    n: 2,
    title: 'The Interviewer Who Interrupts',
    lesson: 'Active listening is a professional skill.',
    label: 'Listen fully',
    question: { topic: 'Interruptions', text: 'Who is responsible when a candidate cannot finish their answers?' },
    audience: 'jury',
    moment: { who: 'Aya Ennafkha', line: 'Then say it!' },
    narrator:
      'Did you notice something? Ayoub never finishes a single sentence. Aya cuts him every time, and at the end, he just gives up. So, whose mistake is this? The interviewer’s, or the candidate’s? Let’s hear how a professional sees it.',
    videoCue: 'Let’s hear how a professional sees it.',
    tailSeconds: 14,
  },
  {
    n: 3,
    title: 'The Weak Answer',
    lesson: 'Show your skills through evidence, not just adjectives.',
    label: 'Give evidence',
    question: { topic: 'Weak Answers', text: 'What makes an interview answer convincing?' },
    audience: 'candidate',
    moment: { who: 'Ayoub', line: 'I am hardworking, motivated, and a good team player.' },
    narrator:
      '“Hardworking, motivated, team player.” Sounds nice, right? But here is the problem: everybody says it. Three adjectives, and not one proof. Recruiters don’t want words, they want evidence. So what does a strong answer look like? Let’s find out.',
    videoCue: 'So what does a strong answer look like? Let’s find out.',
    tailSeconds: 14,
  },
  {
    n: 4,
    title: 'The Angry Reaction',
    lesson: 'Respond to criticism with calmness and evidence.',
    label: 'Stay calm',
    question: { topic: 'Managing Anger', text: 'How can you stay calm when an interviewer challenges you?' },
    audience: 'candidate',
    moment: { who: 'Ayoub', line: 'You didn’t understand my answer!' },
    narrator:
      'Now this is a tense moment. Honestly, Ayoub has a point: nobody let him speak. But look at what he does with it. He shouts. And suddenly, everyone forgets his point and remembers only his anger. So how do you stay cool when someone attacks you? Let’s ask someone who has been through it.',
    videoCue: 'Let’s ask someone who has been through it.',
    tailSeconds: 14,
  },
  {
    n: 5,
    title: 'Judging Without Evidence',
    lesson: 'Evaluate evidence, not assumptions.',
    label: 'Judge facts',
    question: { topic: 'First Impressions', text: 'How reliable are first impressions when judging a candidate?' },
    audience: 'jury',
    moment: { who: 'Siham', line: 'I decided in the first minute: not him.' },
    narrator:
      'Watch carefully, because this is the scariest part. A crooked tie. A low voice. A tired face. And in one minute, three people have decided. Not one fact, not one question about his project. Is a first impression really data? Or just a guess in a nice suit? Let’s hear it.',
    videoCue: 'Or just a guess in a nice suit? Let’s hear it.',
    tailSeconds: 7,
  },
  {
    n: 6,
    title: 'The Candidate Has No Questions',
    lesson: 'An interview is a two-way conversation.',
    label: 'Ask questions',
    question: { topic: 'Asking Questions', text: 'What questions should you ask at the end of an interview?' },
    audience: 'candidate',
    moment: { who: 'Ayoub', line: 'No, thank you. Everything is clear.' },
    narrator:
      '“Do you have any questions?” “No, thank you.” Sounds polite, doesn’t it? But for the panel, it can mean one thing: “I’m not really interested.” The end of an interview is a second chance, and Ayoub just walked past it. So what should he have asked? Let’s find out.',
    videoCue: 'So what should he have asked? Let’s find out.',
    tailSeconds: 22,
  },
  {
    n: 7,
    title: 'The Quick Decision',
    lesson: 'A fast decision is not always a fair decision.',
    label: 'Decide fairly',
    question: { topic: 'Quick Decisions', text: 'Can a quick hiring decision really be fair?' },
    audience: 'jury',
    moment: { who: 'Salma', line: 'Then it’s a no. Three minutes. Good.' },
    narrator:
      'Five people. Three minutes. One decision. And nobody even opened his report. It’s quick, but is it fair? Let’s hear what a real professional thinks happens when the door closes.',
    videoCue: 'Let’s hear what a real professional thinks happens when the door closes.',
    tailSeconds: 0,
  },
]

/** The other press cues (the Narrator's, or the line said by whoever speaks), for the press sheet. */
export const narratorCues = {
  /** Salma's last line of the prologue: the animated video of the morning plays, then Ayoub barges in. */
  prologueEnd: 'Perfect. Then let’s be fast. Two candidates, one hour.',
  part2: 'Ladies and gentlemen… meet our second candidate, Aya.',
  /** Youssef stands up: the verdict begins. */
  verdict: 'Now, I will speak.',
  /** The duo at the end (Imane and Youssef), both versions of it. */
  finale: 'Well… two candidates, one panel, two very different stories.',
  resources: 'Instead, we’ve brought you something more useful.',
  /** Right after Youssef's “We'll call you.”: everyone freezes, Youssef too. */
  outroFreeze: 'FREEZE!',
  /** Everyone unfreezes and bows. */
  credits: 'Some things never change. Thank you, everyone!',
}
