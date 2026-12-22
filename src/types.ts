export type StatSize = 'headline' | 'compact' | 'wide';

export interface Stat {
  value: number;
  label: string;
  size: StatSize;
  format?: 'number' | 'compact';
  suffix?: string;
  accent?: 'gold' | 'her-purple' | 'her-blue';
}

export interface UpCard {
  month: string;
  title: string;
  body: string;
  image?: string;
  alt?: string;
}

export interface CandidImage {
  src: string;
  alt: string;
}

export interface Content {
  meta: {
    title: string;
    description: string;
    sentDate: string;
    togetherSince: string;
  };
  hero: {
    eyebrow: string;
    nickname: string;
    sub: string;
    cta: string;
  };
  numbers: {
    eyebrow: string;
    headline: string;
    stats: Stat[];
    ticker: string[];
  };
  ups: {
    eyebrow: string;
    headline: string;
    cards: UpCard[];
  };
  hardPart: {
    eyebrow: string;
    lines: string[];
    closing: string;
    easterEgg: string;
  };
  anyway: {
    eyebrow: string;
    lines: string[];
    emphasis: string;
  };
  us: {
    eyebrow: string;
    lines: string[];
    tease: {
      quote: string;
      flipFrom: string;
      flipTo: string;
    };
    colors: string[];
    images: CandidImage[];
  };
  letter: {
    eyebrow: string;
    stanzas: string[];
    signature: string;
    photo?: string;
    photoAlt?: string;
  };
  anniversary_message: {
    headline: string;
    message: string[];
    closing_remarks: string[];
    secretSignature: string;
    tapHint: string;
  };
  audio: {
    src: string;
    startOnHeroTap: boolean;
    volume: number;
  };
}
