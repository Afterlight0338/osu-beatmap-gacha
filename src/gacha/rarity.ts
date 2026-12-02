import { RarityTier } from '../types/beatmap';

export interface RarityConfig {
  tier: RarityTier;
  stars: number;
  label: string;
  color: string;
  glowColor: string;
  textColor: string;
  borderColor: string;
  bgGradient: string;
  percentileThreshold: number;
  pullProbability: number;
  soundPitch: number;
}

export const RARITY_ORDER: RarityTier[] = [
  'Common',
  'Uncommon',
  'Uncommon+',
  'Rare',
  'Epic',
  'Legendary',
  'Mythic',
  'Celestial',
  'Divine',
  'EX',
  'GOAT',
];

export const RARITY_CONFIGS: Record<RarityTier, RarityConfig> = {
  Common: {
    tier: 'Common',
    stars: 1,
    label: 'COMMON',
    color: '#8f9ca3',
    glowColor: 'rgba(143, 156, 163, 0.6)',
    textColor: 'text-rarity-common',
    borderColor: 'border-rarity-common/60',
    bgGradient: 'bg-rarity-common/10',
    percentileThreshold: 0.70,
    pullProbability: 0.3082,    // 30.82%
    soundPitch: 1.0,
  },
  Uncommon: {
    tier: 'Uncommon',
    stars: 2,
    label: 'UNCOMMON',
    color: '#88da20',
    glowColor: 'rgba(136, 218, 32, 0.6)',
    textColor: 'text-rarity-uncommon',
    borderColor: 'border-rarity-uncommon/60',
    bgGradient: 'bg-rarity-uncommon/10',
    percentileThreshold: 0.42,
    pullProbability: 0.290,     // 29.0%
    soundPitch: 1.1,
  },
  'Uncommon+': {
    tier: 'Uncommon+',
    stars: 3,
    label: 'UNCOMMON+',
    color: '#66ccff',
    glowColor: 'rgba(102, 204, 255, 0.6)',
    textColor: 'text-rarity-uncommon-plus',
    borderColor: 'border-rarity-uncommon-plus/60',
    bgGradient: 'bg-rarity-uncommon-plus/10',
    percentileThreshold: 0.17,
    pullProbability: 0.260,     // 26.0%
    soundPitch: 1.22,
  },
  Rare: {
    tier: 'Rare',
    stars: 4,
    label: 'RARE',
    color: '#8c66ff',
    glowColor: 'rgba(140, 102, 255, 0.6)',
    textColor: 'text-rarity-rare',
    borderColor: 'border-rarity-rare/60',
    bgGradient: 'bg-rarity-rare/10',
    percentileThreshold: 0.05,
    pullProbability: 0.100,     // 10.0%
    soundPitch: 1.35,
  },
  Epic: {
    tier: 'Epic',
    stars: 5,
    label: 'EPIC',
    color: '#ff8e5d',
    glowColor: 'rgba(255, 142, 93, 0.6)',
    textColor: 'text-rarity-epic',
    borderColor: 'border-rarity-epic/60',
    bgGradient: 'bg-rarity-epic/10',
    percentileThreshold: 0.013,
    pullProbability: 0.030,     // 3.0%
    soundPitch: 1.5,
  },
  Legendary: {
    tier: 'Legendary',
    stars: 6,
    label: 'LEGENDARY',
    color: '#ff6666',
    glowColor: 'rgba(255, 102, 102, 0.6)',
    textColor: 'text-rarity-legendary',
    borderColor: 'border-rarity-legendary/60',
    bgGradient: 'bg-rarity-legendary/10',
    percentileThreshold: 0.005,
    pullProbability: 0.0075,    // 0.75%
    soundPitch: 1.7,
  },
  Mythic: {
    tier: 'Mythic',
    stars: 7,
    label: 'MYTHIC',
    color: '#de31ae',
    glowColor: 'rgba(222, 49, 174, 0.6)',
    textColor: 'text-rarity-mythic',
    borderColor: 'border-rarity-mythic/60',
    bgGradient: 'bg-rarity-mythic/10',
    percentileThreshold: 0.002,
    pullProbability: 0.0025,    // 0.25%
    soundPitch: 1.9,
  },
  Celestial: {
    tier: 'Celestial',
    stars: 8,
    label: 'CELESTIAL',
    color: '#02b5c3',
    glowColor: 'rgba(2, 181, 195, 0.6)',
    textColor: 'text-rarity-celestial',
    borderColor: 'border-rarity-celestial/60',
    bgGradient: 'bg-rarity-celestial/10',
    percentileThreshold: 0.0008,
    pullProbability: 0.0010,    // 0.10%
    soundPitch: 2.15,
  },
  Divine: {
    tier: 'Divine',
    stars: 9,
    label: 'DIVINE',
    color: '#ff66aa',
    glowColor: 'rgba(255, 102, 170, 0.6)',
    textColor: 'text-rarity-divine',
    borderColor: 'border-rarity-divine/60',
    bgGradient: 'bg-rarity-divine/10',
    percentileThreshold: 0.0002,
    pullProbability: 0.0005,    // 0.05%
    soundPitch: 2.45,
  },
  GOAT: {
    tier: 'GOAT',
    stars: 10,
    label: 'GOAT',
    color: '#ffcc22',
    glowColor: 'rgba(255, 204, 34, 0.6)',
    textColor: 'text-rarity-goat',
    borderColor: 'border-rarity-goat/60',
    bgGradient: 'bg-rarity-goat/10',
    percentileThreshold: 0.0,
    pullProbability: 0.0001,    // 0.01%
    soundPitch: 3.0,
  },
  EX: {
    tier: 'EX',
    stars: 9.5,
    label: 'EX SPECIAL',
    color: '#c5b3ff',
    glowColor: 'rgba(197, 179, 255, 0.6)',
    textColor: 'text-rarity-ex',
    borderColor: 'border-rarity-ex/60',
    bgGradient: 'bg-rarity-ex/10',
    percentileThreshold: 0.0,
    pullProbability: 0.0002,    // 0.02%
    soundPitch: 2.7,
  },
};

export { computeMultiFactorPopularity, DEFAULT_POPULARITY_CONFIG, type PopularityModelConfig } from './popularityModel';

export function getRarityRank(rarity: RarityTier): number {
  return RARITY_ORDER.indexOf(rarity);
}

export function compareRarities(a: RarityTier, b: RarityTier): number {
  return getRarityRank(a) - getRarityRank(b);
}
