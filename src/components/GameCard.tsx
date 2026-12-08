import WishlistButton from "./WishlistButton";
import type { Game } from '../types/game';
import { formatPeso } from '../utils/currency';
import { GameArtwork } from './GameArtwork';
import {
  LockIcon,
  PlayIcon,
  StarIcon,
  TrophyIcon,
  UnlockIcon,
} from './Icons';

interface GameCardProps {
  game: Game;
  isOwned: boolean;
  onSelect: (gameId: string) => void;
  onPlay: (game: Game) => void;
  onBuy: (game: Game) => void;
  showRank?: boolean;
}

export function GameCard({
  game,
  isOwned,
  onSelect,
  onPlay,
  onBuy,
  showRank = false,
}: GameCardProps) {
  const canPlay = game.isFree || isOwned;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-red-400 hover:shadow-xl hover:shadow-red-600/10">
      {/* Cover Art */}
      <div
        onClick={() => onSelect(game.id)}
        className="relative aspect-[16/9] cursor-pointer overflow-hidden"
      >
        <GameArtwork
          game={game}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top-left Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          {showRank && game.topRank && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-2 py-0.5 font-mono text-xs font-bold text-white shadow">
              <TrophyIcon className="h-3 w-3" />#{game.topRank}
            </span>
          )}
          {game.isFree ? (
            <span className="rounded-lg bg-emerald-600 px-2 py-0.5 font-mono text-xs font-bold text-white shadow">
              FREE
            </span>
          ) : isOwned ? (
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-white shadow">
              <UnlockIcon className="h-3 w-3 text-emerald-400" />
              OWNED
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-lg bg-white/95 px-2 py-0.5 font-mono text-xs font-bold text-red-700 shadow backdrop-blur">
              <LockIcon className="h-3 w-3" />
              PAY TO PLAY
            </span>
          )}
        </div>

        {/* Rating pill */}
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-lg bg-white/95 px-2 py-1 text-xs font-bold text-slate-900 shadow backdrop-blur">
          <StarIcon className="h-3.5 w-3.5 text-red-600" />
          <span className="font-mono">{game.rating.toFixed(1)}</span>
        </div>

        {/* Wishlist heart */}
        <WishlistButton
          gameId={game.id}
          className="absolute bottom-3 right-3 z-20 h-11 w-11 border border-white/80 bg-white text-slate-500 shadow-lg backdrop-blur sm:h-10 sm:w-10"
        />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          {game.genres.slice(0, 2).map((genre) => (
            <span
              key={genre}
              className="rounded-md bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700"
            >
              {genre}
            </span>
          ))}
          <span className="ml-auto font-mono text-[11px] text-slate-500">
            {game.activePlayers} playing
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(game.id)}
          className="text-left focus:outline-none"
        >
          <h3 className="font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-red-600">
            {game.title}
          </h3>
        </button>

        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
          {game.tagline}
        </p>

        {/* Price + Action Footer */}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-4 mt-4">
          <div>
            {game.isFree ? (
              <span className="font-mono text-sm font-bold text-emerald-700">
                Free to Play
              </span>
            ) : isOwned ? (
              <span className="font-mono text-sm font-bold text-slate-900">
                Unlocked
              </span>
            ) : (
              <div className="flex flex-col">
                <span className="font-mono text-base font-bold text-slate-900">
                  {formatPeso(game.price)}
                </span>
                {game.originalPrice && (
                  <span className="font-mono text-[11px] text-slate-400 line-through">
                    {formatPeso(game.originalPrice)}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSelect(game.id)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100"
            >
              Details
            </button>
            {canPlay ? (
              <button
                type="button"
                onClick={() => onPlay(game)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
              >
                <PlayIcon className="h-3.5 w-3.5" />
                Play
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onBuy(game)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-red-700"
              >
                <LockIcon className="h-3.5 w-3.5" />
                Pay &amp; Play
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
