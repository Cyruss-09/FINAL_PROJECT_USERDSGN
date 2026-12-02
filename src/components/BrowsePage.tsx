import type {
  Game,
  Genre,
  Platform,
  PriceFilter,
  SortOption,
} from '../types/game';
import { GameCard } from './GameCard';
import { FilterIcon, SearchIcon, XIcon } from './Icons';

interface BrowsePageProps {
  games: Game[];
  ownedIds: string[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedGenre: Genre | 'All';
  onGenreChange: (g: Genre | 'All') => void;
  priceFilter: PriceFilter;
  onPriceFilterChange: (p: PriceFilter) => void;
  platformFilter: Platform | 'All';
  onPlatformChange: (p: Platform | 'All') => void;
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  onResetFilters: () => void;
  onSelectGame: (gameId: string) => void;
  onPlayGame: (game: Game) => void;
  onBuyGame: (game: Game) => void;
}

const GENRES: (Genre | 'All')[] = [
  'All',
  'Action',
  'RPG',
  'Sci-Fi',
  'Racing',
  'Strategy',
  'Horror',
  'Indie',
];

const PLATFORMS: (Platform | 'All')[] = ['All', 'PC', 'Console', 'Cloud Play'];

export function BrowsePage({
  games,
  ownedIds,
  searchQuery,
  onSearchChange,
  selectedGenre,
  onGenreChange,
  priceFilter,
  onPriceFilterChange,
  platformFilter,
  onPlatformChange,
  sortBy,
  onSortChange,
  onResetFilters,
  onSelectGame,
  onPlayGame,
  onBuyGame,
}: BrowsePageProps) {
  const query = searchQuery.trim().toLowerCase();

  const filtered = games
    .filter((game) => {
      if (query) {
        const matchesText =
          game.title.toLowerCase().includes(query) ||
          game.tagline.toLowerCase().includes(query) ||
          game.developer.toLowerCase().includes(query) ||
          game.genres.some((g) => g.toLowerCase().includes(query)) ||
          game.tags.some((t) => t.toLowerCase().includes(query));
        if (!matchesText) return false;
      }

      if (selectedGenre !== 'All' && !game.genres.includes(selectedGenre)) {
        return false;
      }

      if (
        platformFilter !== 'All' &&
        !game.platforms.includes(platformFilter)
      ) {
        return false;
      }

      const unlocked = game.isFree || ownedIds.includes(game.id);
      if (priceFilter === 'free' && !game.isFree) return false;
      if (priceFilter === 'paid' && game.isFree) return false;
      if (priceFilter === 'owned' && !unlocked) return false;

      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating-desc':
          return b.rating - a.rating;
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'newest':
          return (
            new Date(b.releaseDate).getTime() -
            new Date(a.releaseDate).getTime()
          );
        case 'featured':
        default:
          return (a.topRank ?? 99) - (b.topRank ?? 99) || b.rating - a.rating;
      }
    });

  const hasActiveFilters =
    Boolean(query) ||
    selectedGenre !== 'All' ||
    priceFilter !== 'all' ||
    platformFilter !== 'All' ||
    sortBy !== 'featured';

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
          Search &amp; Browse Steam Games
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Search titles, studios, and tags, or filter by genre, Philippine Peso price, and platform.
        </p>
      </div>

      {/* Filter Control Panel */}
      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="grid gap-4 md:grid-cols-12">
          {/* Keyword Search */}
          <div className="relative md:col-span-5">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by title, developer, tag..."
              aria-label="Filter games by keyword"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder-slate-400 focus:border-red-500 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <XIcon className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Access / Price Filter */}
          <div className="md:col-span-3">
            <select
              value={priceFilter}
              onChange={(e) =>
                onPriceFilterChange(e.target.value as PriceFilter)
              }
              aria-label="Filter by price or access"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-red-500 focus:bg-white focus:outline-none"
            >
              <option value="all">Price: All Games</option>
              <option value="free">Free to Play (₱0.00)</option>
              <option value="paid">Paid Games (Unlock Required)</option>
              <option value="owned">Playable Now (Free + Owned)</option>
            </select>
          </div>

          {/* Platform Filter */}
          <div className="md:col-span-2">
            <select
              value={platformFilter}
              onChange={(e) =>
                onPlatformChange(e.target.value as Platform | 'All')
              }
              aria-label="Filter by platform"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-red-500 focus:bg-white focus:outline-none"
            >
              {PLATFORMS.map((plat) => (
                <option key={plat} value={plat}>
                  {plat === 'All' ? 'Platform: All' : plat}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Select */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort games"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-red-500 focus:bg-white focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="rating-desc">Highest Rated</option>
              <option value="price-asc">Price (₱): Low to High</option>
              <option value="price-desc">Price (₱): High to Low</option>
              <option value="newest">Release Date</option>
            </select>
          </div>
        </div>

        {/* Genre Chips */}
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <FilterIcon className="h-3.5 w-3.5 text-red-600" />
            Genre:
          </span>
          {GENRES.map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                onClick={() => onGenreChange(genre)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-red-300 hover:bg-red-50 hover:text-red-700'
                }`}
              >
                {genre}
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="ml-auto inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
            >
              <XIcon className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>
          Showing{' '}
          <strong className="font-mono text-slate-900">{filtered.length}</strong>{' '}
          of <strong className="font-mono text-slate-900">{games.length}</strong>{' '}
          games
        </span>
      </div>

      {/* Grid or Empty State */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              isOwned={game.isFree || ownedIds.includes(game.id)}
              onSelect={onSelectGame}
              onPlay={onPlayGame}
              onBuy={onBuyGame}
              showRank={Boolean(game.isTopGame)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="font-display text-xl font-bold text-slate-900">
            No matching games found
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Try clearing some filters or searching for a broader genre or keyword.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}
