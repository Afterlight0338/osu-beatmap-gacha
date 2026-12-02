import React from 'react';
import { RarityTier } from '../types/beatmap';
import { RARITY_CONFIGS } from '../gacha/rarity';

interface RarityBadgeProps {
  rarity: RarityTier;
  size?: 'sm' | 'md' | 'lg';
  showStars?: boolean;
  className?: string;
}

// Flat tier colours from the rarity tokens; the four top tiers are solid so they read without glow.
const TIER_CLASSES: Record<RarityTier, string> = {
  Common: 'bg-slate-950/85 text-rarity-common border-rarity-common/50',
  Uncommon: 'bg-slate-950/85 text-rarity-uncommon border-rarity-uncommon/50',
  'Uncommon+': 'bg-slate-950/85 text-rarity-uncommon-plus border-rarity-uncommon-plus/50',
  Rare: 'bg-slate-950/85 text-rarity-rare border-rarity-rare/50',
  Epic: 'bg-slate-950/85 text-rarity-epic border-rarity-epic/60',
  Legendary: 'bg-slate-950/85 text-rarity-legendary border-rarity-legendary/70',
  Mythic: 'bg-slate-950/85 text-rarity-mythic border-rarity-mythic/70',
  Celestial: 'bg-rarity-celestial text-slate-950 border-rarity-celestial font-black',
  Divine: 'bg-rarity-divine text-slate-950 border-rarity-divine font-black',
  EX: 'bg-rarity-ex text-slate-950 border-rarity-ex font-black',
  GOAT: 'bg-rarity-goat text-slate-950 border-rarity-goat font-black',
};
const SOLID_TIERS = new Set<RarityTier>(['Celestial', 'Divine', 'EX', 'GOAT']);

export const RarityBadge: React.FC<RarityBadgeProps> = ({
  rarity,
  size = 'md',
  showStars = true,
  className = '',
}) => {
  const config = RARITY_CONFIGS[rarity] || RARITY_CONFIGS.Common;

  const sizeClasses = {
    sm: 'text-[9px] sm:text-[10px] px-1.5 py-0.5 space-x-0.5 whitespace-nowrap',
    md: 'text-xs md:text-sm px-2.5 py-1 space-x-1.5 whitespace-nowrap',
    lg: 'text-sm md:text-base px-3.5 py-1.5 space-x-2 font-bold whitespace-nowrap',
  }[size];

  const starString = '★'.repeat(config.stars);

  const isEX = rarity === 'EX';
  const isGOAT = rarity === 'GOAT';
  const isDivine = rarity === 'Divine';
  const isCelestial = rarity === 'Celestial';
  const isMythic = rarity === 'Mythic';
  const isLegendary = rarity === 'Legendary';

  return (
    <div
      className={`inline-flex items-center rounded-sm font-mono tracking-wider uppercase border select-none ${sizeClasses} ${TIER_CLASSES[rarity] || TIER_CLASSES.Common} ${className}`}
    >
      <span className="font-black flex items-center space-x-1">
        {isEX && <span className="text-[1.1em]">💎</span>}
        {isGOAT && <span className="text-[1.1em]">🐐</span>}
        {isDivine && <span className="text-[1.0em]">👑</span>}
        {isCelestial && <span className="text-[1.0em]">✨</span>}
        {isMythic && <span className="text-[1.0em]">🔥</span>}
        {isLegendary && <span className="text-[1.0em]">🔴</span>}
        {rarity === 'Epic' && <span className="text-[1.0em]">🟠</span>}
        {rarity === 'Rare' && <span className="text-[1.0em]">🟣</span>}
        {rarity === 'Uncommon+' && <span className="text-[1.0em]">🔵</span>}
        {rarity === 'Uncommon' && <span className="text-[1.0em]">🟢</span>}
        {rarity === 'Common' && <span className="text-[1.0em]">⚪</span>}
        <span>{config.label}</span>
      </span>
      {showStars && (
        <span
          className={`${size === 'sm' ? 'text-[8px] tracking-tighter' : 'text-[10px] tracking-tight'} opacity-90`}
          style={{ color: SOLID_TIERS.has(rarity) ? undefined : config.color }}
        >
          {starString}
        </span>
      )}
    </div>
  );
};
