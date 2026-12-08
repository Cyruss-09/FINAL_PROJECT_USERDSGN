import { useState } from 'react';
import type { Game, Genre } from '../types/game';
import { formatPeso } from '../utils/currency';
import { GameArtwork } from './GameArtwork';
import { GameCard } from './GameCard';
import {
  ChevronRightIcon,
  ClockIcon,
  FlameIcon,
  LockIcon,
  PlayIcon,
  SearchIcon,
  SparklesIcon,
  StarIcon,
  TrophyIcon,
  UnlockIcon,
} from './Icons';

interface HomePageProps {
  games: Game[];
  ownedIds: string[];
  recentlyPlayedIds: string[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onQuickGenreSelect: (genre: Genre | 'All') => void;
  onOpenBrowse: () => void;
  onSelectGame: (gameId: string) => void;
  onPlayGame: (game: Game) => void;
  onBuyGame: (game: Game) => void;
}

const QUICK_GENRES: (Genre | 'All')[] = [
  'All',
  'Action',
  'RPG',
  'Sci-Fi',
  'Racing',
  'Strategy',
  'Horror',
  'Indie',
];

export function HomePage({
  games,
  ownedIds,
  recentlyPlayedIds,
  searchQuery,
  onSearchChange,
  onQuickGenreSelect,
  onOpenBrowse,
  onSelectGame,
  onPlayGame,
  onBuyGame,
}: HomePageProps) {
  const featuredGames = games.filter((g) => g.isFeatured);
  const [heroIndex, setHeroIndex] = useState(0);

  const heroGame = featuredGames[heroIndex] ?? games[0];
  const heroOwned = heroGame.isFree || ownedIds.includes(heroGame.id);

  const recentlyPlayedGames = recentlyPlayedIds
    .map((id) => games.find((game) => game.id === id))
    .filter((game): game is Game => Boolean(game));
  const freeGames = games.filter((g) => g.isFree);
  const topGames = games
    .filter((g) => g.isTopGame)
    .sort((a, b) => (a.topRank ?? 99) - (b.topRank ?? 99));
  const moreSteamGames = games.filter((g) => !g.isFree && !g.isTopGame);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenBrowse();
  };

  return (
    <div className="space-y-14 pb-16">
      {/* Hero Spotlight */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
        <div className="grid lg:grid-cols-12">
          {/* Left Content */}
          <div className="relative z-10 flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
                  <SparklesIcon className="h-3.5 w-3.5" />
                  Popular on Steam
                </span>
                {heroGame.isFree ? (
                  <span className="rounded-full bg-emerald-600 px-3 py-1 font-mono text-xs font-bold text-white">
                    FREE TO PLAY
                  </span>
                ) : heroOwned ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 font-mono text-xs font-bold text-white">
                    <UnlockIcon className="h-3 w-3 text-emerald-400" />
                    PURCHASED &amp; UNLOCKED
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 font-mono text-xs font-bold text-white">
                    <LockIcon className="h-3 w-3" />
                    PAY FIRST TO PLAY · {formatPeso(heroGame.price)}
                  </span>
                )}
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                {heroGame.title}
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {heroGame.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1 font-bold text-slate-900">
                  <StarIcon className="h-4 w-4 text-red-600" />
                  <span className="font-mono text-sm">
                    {heroGame.rating.toFixed(1)}
                  </span>
                  <span className="font-normal text-slate-500">
                    ({heroGame.reviewCount.toLocaleString()} reviews)
                  </span>
                </span>
                <span>•</span>
                <span className="font-medium text-slate-700">
                  {heroGame.genres.join(' / ')}
                </span>
                <span>•</span>
                <span className="font-mono font-semibold text-red-600">
                  {heroGame.activePlayers} active players
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {heroOwned ? (
                <button
                  type="button"
                  onClick={() => onPlayGame(heroGame)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition-colors hover:bg-emerald-700"
                >
                  <PlayIcon className="h-4 w-4" />
                  {heroGame.isFree ? 'Play Free Now' : 'Play Now (Unlocked)'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onBuyGame(heroGame)}
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-600/25 transition-colors hover:bg-red-700"
                >
                  <LockIcon className="h-4 w-4" />
                  Pay {formatPeso(heroGame.price)} to Play
                </button>
              )}

              <button
                type="button"
                onClick={() => onSelectGame(heroGame.id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
              >
                Game Details
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Artwork & Selector */}
          <div className="relative flex flex-col justify-end lg:col-span-6">
            <div
              onClick={() => onSelectGame(heroGame.id)}
              className="aspect-[16/10] w-full cursor-pointer lg:aspect-auto lg:h-full"
            >
              <GameArtwork game={heroGame} className="h-full w-full" />
            </div>

            {/* Featured Switcher Pills */}
            <div className="flex flex-wrap gap-2 border-t border-slate-200 bg-white/95 p-3 backdrop-blur lg:absolute lg:bottom-4 lg:left-4 lg:right-4 lg:rounded-2xl lg:border lg:shadow-lg">
              {featuredGames.map((item, idx) => {
                const selected = idx === heroIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setHeroIndex(idx)}
                    className={`flex flex-1 items-center gap-2.5 rounded-xl px-3 py-2 text-left transition-colors ${selected
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-red-50 hover:text-red-700'
                      }`}
                  >
                    <div
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${selected ? 'bg-white' : 'bg-red-500'
                        }`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold">{item.title}</p>
                      <p
                        className={`font-mono text-[10px] ${selected ? 'text-red-100' : 'text-slate-500'
                          }`}
                      >
                        {item.isFree ? 'FREE' : formatPeso(item.price)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {recentlyPlayedGames.length > 0 && (
        <section id="recently-played" aria-labelledby="recently-played-heading">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <div className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-600">
                <ClockIcon className="h-4 w-4" />
                Your Activity
              </div>
              <h2 id="recently-played-heading" className="font-display text-2xl font-bold text-slate-900">
                Recently Played
              </h2>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recentlyPlayedGames.slice(0, 4).map((game) => (
              <GameCard
                key={game.id}
                game={game}
                isOwned={game.isFree || ownedIds.includes(game.id)}
                onSelect={onSelectGame}
                onPlay={onPlayGame}
                onBuy={onBuyGame}
              />
            ))}
          </div>
        </section>
      )}

      {/* Quick Search & Genre Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <form
            onSubmit={handleHeroSearchSubmit}
            className="relative flex-1 lg:max-w-md"
          >
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Steam games, tags, or studios..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-28 text-sm text-slate-900 placeholder-slate-400 focus:border-red-500 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-red-700"
            >
              Find Games
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_GENRES.map((genre) => (
              <button
                key={genre}
                type="button"
                onClick={() => onQuickGenreSelect(genre)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-red-400 hover:bg-red-50 hover:text-red-700"
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FREE GAMES SECTION */}
      <section id="free-games" aria-labelledby="free-games-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <SparklesIcon className="h-4 w-4" />
              ₱0.00 · Instant Launch
            </div>
            <h2
              id="free-games-heading"
              className="font-display text-2xl font-bold text-slate-900 sm:text-3xl"
            >
              Free Games on Steam
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Jump straight into the biggest free-to-play Steam hits with zero payment required.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenBrowse}
            className="inline-flex items-center gap-1 text-sm font-bold text-red-600 hover:text-red-700"
          >
            Explore all games
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {freeGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              isOwned={true}
              onSelect={onSelectGame}
              onPlay={onPlayGame}
              onBuy={onBuyGame}
            />
          ))}
        </div>
      </section>

      {/* TOP GAMES SECTION */}
      <section id="top-games" aria-labelledby="top-games-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-600">
              <FlameIcon className="h-4 w-4" />
              Steam Bestsellers · Ranked
            </div>
            <h2
              id="top-games-heading"
              className="font-display text-2xl font-bold text-slate-900 sm:text-3xl"
            >
              Top Games
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Top-rated Steam blockbusters in Philippine Peso (₱). Premium titles require payment before playing.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">
            <TrophyIcon className="h-4 w-4 text-red-600" />
            Pay-before-play active on paid titles
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              isOwned={game.isFree || ownedIds.includes(game.id)}
              onSelect={onSelectGame}
              onPlay={onPlayGame}
              onBuy={onBuyGame}
              showRank
            />
          ))}
        </div>
      </section>

      {/* MORE POPULAR STEAM HITS */}
      {moreSteamGames.length > 0 && (
        <section aria-labelledby="more-steam-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-600">
                <SparklesIcon className="h-4 w-4" />
                Critically Acclaimed · PHP Pricing
              </div>
              <h2
                id="more-steam-heading"
                className="font-display text-2xl font-bold text-slate-900 sm:text-3xl"
              >
                More Popular Steam Hits
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Action, horror, racing, and indie favorites ready to unlock and play.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenBrowse}
              className="inline-flex items-center gap-1 text-sm font-bold text-red-600 hover:text-red-700"
            >
              Filter all {games.length} games
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {moreSteamGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                isOwned={ownedIds.includes(game.id)}
                onSelect={onSelectGame}
                onPlay={onPlayGame}
                onBuy={onBuyGame}
              />
            ))}
          </div>
        </section>
      )}

      {/* Bottom Browse Banner */}
      <section className="rounded-3xl border border-red-200 bg-gradient-to-r from-red-600 to-rose-700 p-6 text-white shadow-lg shadow-red-600/15 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h3 className="font-display text-xl font-bold sm:text-2xl">
              Explore All {games.length} Popular Steam Titles
            </h3>
            <p className="mt-1 text-sm text-red-100">
              Filter by genre, Free vs. Paid (₱), platform, or sort by Steam rating and price.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenBrowse}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-red-700 shadow-sm transition-colors hover:bg-red-50"
          >
            <SearchIcon className="h-4 w-4" />
            Open Full Search &amp; Filters
          </button>
        </div>
      </section>
    </div>
  );
}
