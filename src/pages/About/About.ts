export interface AboutMetric {
  target: number;
  suffix: string;
  label: string;
}

export interface CommitmentStat {
  target: number;
  suffix: string;
  label: string;
}

export const ABOUT_IMAGE_SRC = '/images/about-hq.png';

export const ABOUT_METRICS: AboutMetric[] = [
  { target: 2026, suffix: '', label: 'Founded' },
  { target: 12, suffix: '+', label: 'Team members' },
  { target: 100, suffix: '%', label: 'Owner-supervised sites' },
];

export const COMMITMENT_STATS: CommitmentStat[] = [
  { target: 0, suffix: '', label: 'Projects delayed past quote' },
  { target: 12, suffix: '+', label: 'Engineers & tradespeople' },
  { target: 100, suffix: '%', label: 'Site safety compliance' },
  { target: 24, suffix: 'hr', label: 'Max response time on queries' },
];
