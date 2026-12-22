import type { Content } from './types';

export const content: Content = {
  meta: {
    title: 'Babygirl 2026',
    description: 'Three years, one year, all of it.',
    sentDate: '21 December 2026',
    togetherSince: '22 December 2023',
  },
  hero: {
    eyebrow: '2026, AS LIVED BY',
    nickname: 'babygirl',
    sub: 'three years, one year, all of it',
    cta: 'tap to begin',
  },
  numbers: {
    eyebrow: 'THE NUMBERS',
    headline: 'Since 22 December 2023…',
    stats: [
      { value: 1096, label: 'days together', size: 'headline' },
      { value: 3, label: 'years', size: 'headline' },
      { value: 36, label: 'months', size: 'headline' },
      { value: 157, label: 'weeks', size: 'headline' },
      {
        value: 26000,
        label: 'hours',
        format: 'number',
        suffix: '+',
        size: 'compact',
        accent: 'her-purple',
      },
      { value: 37, label: 'full moons', size: 'compact', accent: 'her-blue' },
      { value: 3, label: 'Christmases', size: 'compact', accent: 'her-purple' },
      { value: 3, label: 'New Years', size: 'compact', accent: 'her-blue' },
      { value: 3, label: 'Halloweens', size: 'compact', accent: 'her-purple' },
      { value: 3, label: 'Valentines', size: 'compact', accent: 'her-blue' },
      { value: 12, label: 'changes of season', size: 'compact', accent: 'gold' },
      {
        value: 2817435000,
        label: 'km the Earth carried us around the sun',
        size: 'wide',
      },
      {
        value: 110376000,
        label: 'heartbeats from each of our hearts',
        size: 'wide',
      },
      {
        value: 25288800,
        label: 'breaths since we got together',
        size: 'wide',
      },
    ],
    ticker: [
      '37 full moons',
      '3 Christmases',
      '3 New Years',
      '3 Halloweens',
      '3 Valentines',
      '12 changes of season',
    ],
  },
  ups: {
    eyebrow: 'THE UPS',
    headline: 'The year you kept winning',
    cards: [
      {
        month: 'JULY',
        title: 'Nursing school — done.',
        body: 'You finished. All those late nights, all that pressure — and you did that.',
        image: '/images/up-1.jpg',
        alt: 'Placeholder: photo of her finishing nursing school',
      },
      {
        month: 'AUGUST',
        title: 'The job.',
        body: 'Insurance marketing. First-day nerves, and you crushed it anyway.',
        image: '/images/up-2.jpg',
        alt: 'Placeholder: photo from her first day at the new job',
      },
      {
        month: 'EARLY DECEMBER',
        title: 'Graduation.',
        body: "Cap, gown, and that smile I'd wait a lifetime for.",
        image: '/images/up-4.jpg',
        alt: 'Placeholder: photo from her graduation ceremony',
      },
    ],
  },
  hardPart: {
    eyebrow: 'THE HARD PART',
    lines: [
      "Money that didn't stretch.",
      "A stomach that wouldn't settle — gas, bloat, pain.",
      "Roommates who weren't kind.",
      'A boyfriend too many miles away.',
      'And then — the burst. The sepsis they caught just in time.',
    ],
    closing: 'You got through it. Every crack, filled with gold.',
    easterEgg: 'gold in the cracks, babygirl.',
  },
  anyway: {
    eyebrow: 'AND YET',
    lines: [
      'You bounced back. You always do.',
      "The bubbliest person I know — even on the days you didn't feel like it.",
      'You got up. You kept going. You made me proud from a distance, and I felt every bit of it.',
    ],
    emphasis: 'My inspiration. My motivation.',
  },
  us: {
    eyebrow: 'Highlights',
    lines: [
      'Your the highlight of the year.',
      'Chips and yoghurt will be your portion in abundance🤣. Design unapenda hizi foods',
      'Imagine bado sijawai kushika fav color yako🫣',
    ],
    tease: {
      quote:
        'My favorite part ya hii mwaka imekuwa kukutease a lot🤣',
      flipFrom: 'Babygirl',
      flipTo: 'my favorite person',
    },
    colors: ['#7C6BB0', '#6B9BD1', '#FFFFFF'],
    images: [
      { src: '/images/us-1.jpg', alt: 'Placeholder: candid photo of us' },
      { src: '/images/us-2.jpg', alt: 'Placeholder: second candid photo of us' },
    ],
  },
  letter: {
    eyebrow: 'CELEBRATING MY BABYGIRL',
    stanzas: [
      "It's been a tough year, full of so much hurt. I have watched from a distance. My heart crying out to you. Wanting to comfort you. To carry you. To reassure you that everything will be fine.",
      'The waters on a waterfall never stop falling, just like you kept going. You are the strongest girl I know. I love how you bounce back from every situation. You are my inspiration. You are my motivation. You may not see it, but you are the best.',
      "I wish you more years of happiness and joy. And I'm glad that I will spend my life seeing you smile more and more. So cheers to you, my favorite person. You are the real mvp of this year.",
    ],
    signature: '— made with love, 21 Dec 2026',
    photo: '/images/letter.jpg',
    photoAlt: 'Placeholder: portrait photo for the letter',
  },
  anniversary_message: {
    headline: "Here's to us, and to this coming year.",
    message: [
      "It has been quite the journey we are on.",
      " The constant ups and downs that we have been through were not easy. Especially because we have been apart for so long. But we made it through it all. ",
      "From arguments to reconciliations. ",
      "Laughs and cries. ",
      "Even when our love faltered, we always held on to each other. ",
      "I wish that this coming year will be filled with more love, laughter and happiness. And that we will finally get to establish our home. Where we can support each other and grow together.",
    ], 
    closing_remarks: [
      "I love you babygirl and I wish to continue loving you for as long as I'm alive.",
      "With all my love,",
      "Happy anniversary."
    ],
    secretSignature: 'made with love',
    tapHint: 'tap the heart',
  },
  audio: {
    src: '/audio/song.mp3',
    startOnHeroTap: true,
    volume: 0.6,
  },
};
