// ═══════════════════════════════════════════════════════════
// THE JOURNEY — narrative score (director's cut)
// Six acts. One continuous world. Each act has its own light.
// ═══════════════════════════════════════════════════════════

export interface StoryAct {
  id: string;
  eyebrow: string;
  title: string[];
  body: string;
  accent: string;
  caption?: string;
  coda?: string;
  link?: { label: string; href: string };
  transmissions?: { label: string; href: string }[];
  align?: 'left' | 'center' | 'right';
  variant?: 'machine' | 'sound';
  height?: string;
}

export const acts: StoryAct[] = [
  {
    id: 'signal',
    eyebrow: 'Act I · The Signal',
    align: 'center',
    accent: '#67e8f9',
    title: ['Before the code,', 'there was a question.'],
    body: 'A pulse in the dark. Faint, but persistent. The first spark of curiosity reaching outward — wanting to know how things work, and why.',
    caption: 'the signal has a source · divyanshu upadhyay',
  },
  {
    id: 'forge',
    eyebrow: 'Act II · The Forge',
    align: 'left',
    accent: '#fb923c',
    title: ['Nothing here', 'was given.', 'It was forged.'],
    body: 'Trees grow into forests. Graphs become cities. Recursion spirals upward like a staircase with no last step. In the furnace, Java and C++ glow white-hot — hammered, shaped, and sharpened into instruments of thought.',
  },
  {
    id: 'codefixer',
    eyebrow: 'Act III · The Creator · Chamber 01',
    align: 'left',
    accent: '#38bdf8',
    variant: 'machine',
    height: '240vh',
    title: ['CodeFixer AI.', 'A machine that reads code', 'the way a critic reads prose.'],
    body: 'Inside the chamber, an intelligence hums. It scans thousands of lines in parallel threads, senses flaws before they breathe, and remembers every bug it has ever seen. Watch it work.',
    link: { label: 'Enter the machine', href: 'https://github.com/divyanshu238/CodeFixerAI' },
  },
  {
    id: 'moodtunes',
    eyebrow: 'Act III · The Creator · Chamber 02',
    align: 'right',
    accent: '#f472b6',
    variant: 'sound',
    height: '240vh',
    title: ['MoodTunes.', 'Where feeling', 'becomes frequency.'],
    body: 'A dimension built from sound. Light bends to rhythm, particles answer to emotion. A machine that listens to how you feel — and replies in music. Move — the light is listening.',
    link: { label: 'Step into the sound', href: 'https://github.com/divyanshu238/MoodTunesver2' },
  },
  {
    id: 'network',
    eyebrow: 'Act IV · The Network',
    align: 'center',
    accent: '#2dd4bf',
    title: ['The invisible,', 'made visible.'],
    body: 'Above the workshop, a larger pattern emerges: machines speaking across oceans, systems holding each other upright. Here the cloud is not a skill — it is gravity, quietly arranging everything into place.',
  },
  {
    id: 'evolution',
    eyebrow: 'Act V · Evolution',
    align: 'left',
    accent: '#fcd34d',
    title: ['A civilization', 'of small victories.'],
    body: 'Every solved problem, a settlement. Every certification, a monument left standing — cloud foundations, architectures, machine learning. An 8.58 carved into the record. Watch the lights multiply. This is what learning looks like from above.',
  },
  {
    id: 'horizon',
    eyebrow: 'Act VI · Horizon',
    align: 'center',
    accent: '#ffd9b0',
    height: '170vh',
    title: ['This is not', 'an ending.'],
    body: 'The world opens. 2028 is a sunrise, not a deadline. Somewhere past that line wait systems not yet imagined, problems not yet met — and an engineer still becoming. Three doors lead out of this world. Each one carries the signal further.',
    caption: 'divyanshu upadhyay · engineer in motion',
    coda: 'the next commit is unwritten',
    transmissions: [
      { label: 'GitHub', href: 'https://github.com/divyanshu238' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/divyanshuupadhyay238' },
      { label: 'Codolio', href: 'https://codolio.com/profile/divyanshuupadhyay' },
    ],
  },
];
