import { useEffect, useState } from 'react';
import type { Game } from '../types/game';

interface GameArtworkProps {
  game: Game;
  variant?: 0 | 1 | 2;
  className?: string;
}

export function GameArtwork({ game, variant, className = '' }: GameArtworkProps) {
  const { art, id, coverImage, screenshots, title } = game;
  const activeUrl =
    variant !== undefined
      ? (screenshots[variant]?.imageUrl ?? coverImage)
      : coverImage;

  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [activeUrl]);

  const v = variant ?? 0;
  const gradId = `grad-${id}-${v}`;
  const glowId = `glow-${id}-${v}`;
  const shift = v * 32;

  return (
    <div
      className={`relative overflow-hidden select-none bg-slate-900 ${className}`}
      style={{
        background: `linear-gradient(135deg, ${art.primary} 0%, ${art.secondary} 100%)`,
      }}
    >
      {!imgFailed ? (
        <img
          src={activeUrl}
          alt={
            variant !== undefined
              ? `${title} — ${screenshots[variant]?.title ?? 'Screenshot'}`
              : `${title} cover art`
          }
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <svg
          viewBox="0 0 400 225"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={art.primary} />
              <stop offset="55%" stopColor={art.secondary} />
              <stop offset="100%" stopColor={art.accent} stopOpacity="0.28" />
            </linearGradient>
            <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={art.glow} stopOpacity="0.55" />
              <stop offset="55%" stopColor={art.accent} stopOpacity="0.18" />
              <stop offset="100%" stopColor={art.primary} stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="400" height="225" fill={`url(#${gradId})`} />
          <circle
            cx={v === 1 ? 110 : v === 2 ? 290 : 210}
            cy={v === 2 ? 85 : 105}
            r="135"
            fill={`url(#${glowId})`}
          />
          <path
            d="M0 225 L90 140 L165 92 L215 135 L265 88 L345 132 L400 225 Z"
            fill="#07080d"
            opacity="0.85"
          />
          <path
            d={`M ${16 + shift * 0.1} 28 L 16 16 L 28 16`}
            fill="none"
            stroke={art.accent}
            strokeWidth="1.5"
            opacity="0.6"
          />
        </svg>
      )}

      {/* Subtle bottom gradient for badge legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-slate-950/15" />
    </div>
  );
}
