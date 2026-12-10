export interface HeroMetric {
  target: number;
  suffix: string;
  label: string;
}

export const HERO_VIDEO_SRC = '/videos/hero-construction.mp4';
export const HERO_POSTER_SRC = '/images/hero-base.png';

export const HERO_METRICS: HeroMetric[] = [
  { target: 4, suffix: '', label: 'Towns served' },
  { target: 12, suffix: '+', label: 'Engineers & tradespeople' },
  { target: 24, suffix: 'hr', label: 'Quote turnaround' },
];
