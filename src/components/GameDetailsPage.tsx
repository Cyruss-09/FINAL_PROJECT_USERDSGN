import { useState } from 'react';
import type { Game, PurchaseReceipt } from '../types/game';
import { formatPeso } from '../utils/currency';
import { GameArtwork } from './GameArtwork';
import { GameCard } from './GameCard';
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  CreditCardIcon,
  LockIcon,
  MonitorIcon,
  PlayIcon,
  ShieldCheckIcon,
  StarIcon,
  UnlockIcon,
} from './Icons';

interface GameDetailsPageProps {
  game: Game;
  allGames: Game[];
  ownedIds: string[];
  receipt?: PurchaseReceipt;
  onBack: () => void;
  onSelectGame: (gameId: string) => void;
  onPlayGame: (game: Game) => void;
  onBuyGame: (game: Game) => void;
}

export function GameDetailsPage({
  game,
  allGames,
  ownedIds,
  receipt,
  onBack,
  onSelectGame,
  onPlayGame,
  onBuyGame,
}: GameDetailsPageProps) {
  const [activeMediaIdx, setActiveMediaIdx] = useState<number>(0);
  const [specTab, setSpecTab] = useState<'minimum' | 'recommended'>('recommended');
  const [lockedNotice, setLockedNotice] = useState(false);

  const isOwned = game.isFree || ownedIds.includes(game.id);

  const relatedGames = allGames
    .filter(
      (g) =>
        g.id !== game.id &&
        g.genres.some((genre) => game.genres.includes(genre)),
    )
    .slice(0, 3);

  const mediaVariant = (activeMediaIdx % 3) as 0 | 1 | 2;
  const activeScreenshot = game.screenshots[activeMediaIdx];

  const handleLockedPlayClick = () => {
    setLockedNotice(true);
    onBuyGame(game);
  };

  const specs = game.systemReqs[specTab];

  return (
    <div className="space-y-12 pb-16">
      {/* Top Breadcrumb / Back */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Back to Store
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>Store</span>
          <span>/</span>
          <span>{game.genres[0]}</span>
          <span>/</span>
          <span className="font-semibold text-slate-900">{game.title}</span>
        </div>
      </div>

      {/* Main Hero Grid */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Artwork Gallery */}
        <div className="space-y-4 lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5">
            <div className="aspect-[16/9] w-full">
              <GameArtwork
                game={game}
                variant={mediaVariant}
                className="h-full w-full"
              />
            </div>

            <div className="border-t border-slate-200 bg-white px-5 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                    {activeScreenshot?.title ?? game.title}
                  </p>
                  <p className="text-xs text-slate-600">
                    {activeScreenshot?.caption ?? game.tagline}
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-400">
                  Scene {activeMediaIdx + 1} / {game.screenshots.length}
                </span>
              </div>
            </div>
          </div>

          {/* Thumbnail Selector */}
          <div className="grid grid-cols-3 gap-3">
            {game.screenshots.map((shot, idx) => {
              const selected = idx === activeMediaIdx;
              return (
                <button
                  key={shot.title}
                  type="button"
                  onClick={() => setActiveMediaIdx(idx)}
                  className={`group overflow-hidden rounded-xl border bg-white text-left transition-all ${
                    selected
                      ? 'border-red-600 ring-2 ring-red-600/20'
                      : 'border-slate-200 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="aspect-[16/9]">
                    <GameArtwork
                      game={game}
                      variant={shot.variant}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="px-2.5 py-1.5">
                    <p className="truncate text-[11px] font-semibold text-slate-800">
                      {shot.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Details & Pay-First-Before-Play Gate */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
            {/* Title & Badges */}
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {game.isFree ? (
                  <span className="rounded-lg bg-emerald-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
                    FREE TO PLAY
                  </span>
                ) : isOwned ? (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-xs font-bold text-white">
                    <UnlockIcon className="h-3.5 w-3.5 text-emerald-400" />
                    OWNED · UNLOCKED
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
                    <LockIcon className="h-3.5 w-3.5" />
                    LOCKED · PAY BEFORE PLAY
                  </span>
                )}

                {game.isTopGame && game.topRank && (
                  <span className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 font-mono text-xs font-bold text-red-700">
                    Steam Top #{game.topRank}
                  </span>
                )}
              </div>

              <h1 className="font-display text-3xl font-bold text-slate-900">
                {game.title}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {game.tagline}
              </p>

              {/* Rating row */}
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1 font-mono font-bold text-red-700">
                  <StarIcon className="h-3.5 w-3.5 text-red-600" />
                  {game.rating.toFixed(1)} / 5.0
                </span>
                <span className="text-slate-500">
                  {game.reviewCount.toLocaleString()} Steam reviews
                </span>
                <span className="font-mono font-semibold text-emerald-700">
                  • {game.activePlayers} active
                </span>
              </div>
            </div>

            {/* Price & Payment Gate Box */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              {game.isFree ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Access Price
                    </span>
                    <span className="font-mono text-2xl font-bold text-emerald-700">
                      FREE (₱0.00)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onPlayGame(game)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition-colors hover:bg-emerald-700"
                  >
                    <PlayIcon className="h-4 w-4" />
                    Play Free Game Now
                  </button>
                </div>
              ) : isOwned ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      License Status
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-sm font-bold text-emerald-700">
                      <CheckCircleIcon className="h-4 w-4" />
                      Paid &amp; Unlocked
                    </span>
                  </div>
                  {receipt && (
                    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs">
                      <p className="text-slate-500">License Key</p>
                      <p className="font-mono font-bold text-red-700">
                        {receipt.licenseKey}
                      </p>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => onPlayGame(game)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition-colors hover:bg-emerald-700"
                  >
                    <PlayIcon className="h-4 w-4" />
                    Launch &amp; Play Game
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Philippine Peso Price
                    </span>
                    <div className="flex items-baseline gap-2">
                      {game.originalPrice && (
                        <span className="font-mono text-sm text-slate-400 line-through">
                          {formatPeso(game.originalPrice)}
                        </span>
                      )}
                      <span className="font-mono text-2xl font-bold text-slate-900">
                        {formatPeso(game.price)}
                      </span>
                    </div>
                  </div>

                  {/* Pay-First Enforcement Banner */}
                  <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                    <div className="flex items-start gap-2">
                      <LockIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                      <div>
                        <p className="font-bold text-red-900">
                          Payment required before playing
                        </p>
                        <p className="mt-0.5 text-red-700">
                          Complete checkout in PHP (₱) to unlock instant play access for {game.title}.
                        </p>
                      </div>
                    </div>
                  </div>

                  {lockedNotice && (
                    <p className="text-center text-xs font-semibold text-red-600">
                      Opening checkout — payment must be completed to unlock Play mode.
                    </p>
                  )}

                  <div className="grid gap-2.5">
                    <button
                      type="button"
                      onClick={() => onBuyGame(game)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3.5 text-sm font-bold text-white shadow-md shadow-red-600/20 transition-colors hover:bg-red-700"
                    >
                      <CreditCardIcon className="h-4 w-4" />
                      Pay {formatPeso(game.price)} &amp; Unlock Play
                    </button>

                    <button
                      type="button"
                      onClick={handleLockedPlayClick}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-600 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                    >
                      <LockIcon className="h-3.5 w-3.5" />
                      Play Game (Locked — Pay First)
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-500">
                <ShieldCheckIcon className="h-3.5 w-3.5 text-red-600" />
                Instant digital activation · Verified NovaPlay PH Storefront
              </div>
            </div>

            {/* Metadata Grid */}
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-slate-100 pt-4 text-xs">
              <div>
                <dt className="text-slate-500">Developer</dt>
                <dd className="font-semibold text-slate-900">{game.developer}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Publisher</dt>
                <dd className="font-semibold text-slate-900">{game.publisher}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Release Date</dt>
                <dd className="font-mono text-slate-900">{game.releaseDate}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Age Rating</dt>
                <dd className="font-semibold text-slate-900">{game.ageRating}</dd>
              </div>
              <div className="col-span-2">
                <dt className="mb-1 text-slate-500">Platforms</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {game.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                    >
                      {platform}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="mb-1 text-slate-500">Tags</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {game.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700"
                    >
                      #{tag}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Detailed Info Sections */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          {/* About */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              About {game.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {game.description}
            </p>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              {game.longDescription.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <h3 className="font-display mt-7 text-lg font-bold text-slate-900">
              Key Features
            </h3>
            <ul className="mt-3 space-y-2.5">
              {game.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* System Requirements */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <MonitorIcon className="h-5 w-5 text-red-600" />
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  System Requirements
                </h2>
              </div>

              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
                {(['minimum', 'recommended'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSpecTab(tab)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                      specTab === tab
                        ? 'bg-red-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Operating System
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">
                  {specs.os}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Processor
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">
                  {specs.processor}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Memory
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">
                  {specs.memory}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Graphics
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">
                  {specs.graphics}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:col-span-2">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Storage Space
                </dt>
                <dd className="mt-1 font-mono text-sm font-bold text-red-700">
                  {specs.storage}
                </dd>
              </div>
            </dl>
          </section>
        </div>

        {/* Player Reviews */}
        <div className="lg:col-span-5">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Steam Community Reviews
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Verified player impressions from NovaPlay
            </p>

            <div className="mt-5 space-y-4">
              {game.reviews.map((review) => (
                <div
                  key={review.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: review.avatarColor }}
                      >
                        {review.author.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {review.author}
                        </p>
                        <p className="font-mono text-[11px] text-slate-500">
                          {review.hoursPlayed} hrs played · {review.date}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-md bg-red-100 px-2 py-0.5 font-mono text-xs font-bold text-red-700">
                      <StarIcon className="h-3 w-3 text-red-600" />
                      {review.rating}.0
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    &ldquo;{review.comment}&rdquo;
                  </p>

                  {review.verifiedPurchase && (
                    <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <CheckCircleIcon className="h-3 w-3" />
                      Verified Paid Owner
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Related Games */}
      {relatedGames.length > 0 && (
        <section>
          <h2 className="font-display mb-5 text-2xl font-bold text-slate-900">
            More Like {game.title}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedGames.map((rel) => (
              <GameCard
                key={rel.id}
                game={rel}
                isOwned={rel.isFree || ownedIds.includes(rel.id)}
                onSelect={onSelectGame}
                onPlay={onPlayGame}
                onBuy={onBuyGame}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
