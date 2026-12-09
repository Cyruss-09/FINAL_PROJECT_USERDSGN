import { useEffect, useState } from 'react';
import { BrowsePage } from './components/BrowsePage';
import { GameDetailsPage } from './components/GameDetailsPage';
import { GameLauncherModal } from './components/GameLauncherModal';
import { HomePage } from './components/HomePage';
import { NovaPlayLogoIcon } from './components/Icons';
import { LibraryPage } from './components/LibraryPage';
import { LoginPage } from './components/LoginPage';
import { Navbar } from './components/Navbar';
import { PaymentModal } from './components/PaymentModal';
import { GAMES_CATALOG } from './data/games';
import { WishlistPage } from './components/WishlistPage';
import type {
  ActivePage,
  Game,
  Genre,
  PaymentMethod,
  Platform,
  PriceFilter,
  PurchaseReceipt,
  SortOption,
  UserAccount,
} from './types/game';

const STORAGE_OWNED = 'novaplay_owned_ids_php_v1';
const STORAGE_RECEIPTS = 'novaplay_receipts_php_v1';
const STORAGE_WALLET = 'novaplay_wallet_php_v1';
const STORAGE_USER = 'novaplay_user_v1';
const STORAGE_RECENT = 'novaplay_recently_played_v1';
const STORAGE_THEME = 'novaplay_theme_v1';

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [previousPage, setPreviousPage] = useState<ActivePage>('home');
  const [selectedGameId, setSelectedGameId] = useState<string>(
    GAMES_CATALOG[0].id,
  );

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<Genre | 'All'>('All');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [platformFilter, setPlatformFilter] = useState<Platform | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  // Ownership & Wallet State (Default ₱5,000.00)
  const [ownedIds, setOwnedIds] = useState<string[]>(() =>
    readStoredJson<string[]>(STORAGE_OWNED, []),
  );
  const [receipts, setReceipts] = useState<PurchaseReceipt[]>(() =>
    readStoredJson<PurchaseReceipt[]>(STORAGE_RECEIPTS, []),
  );
  const [walletBalance, setWalletBalance] = useState<number>(() =>
    readStoredJson<number>(STORAGE_WALLET, 5000.0),
  );

  // Modals
  const [checkoutGame, setCheckoutGame] = useState<Game | null>(null);
  const [playingGame, setPlayingGame] = useState<Game | null>(null);

  // Auth State
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    readStoredJson<UserAccount | null>(STORAGE_USER, null),
  );

  // Recently Played & Theme State
  const [recentlyPlayedIds, setRecentlyPlayedIds] = useState<string[]>(() =>
    readStoredJson<string[]>(STORAGE_RECENT, []),
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const stored = readStoredJson<'light' | 'dark'>(STORAGE_THEME, 'light');
    return stored === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_OWNED, JSON.stringify(ownedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [ownedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_RECEIPTS, JSON.stringify(receipts));
    } catch {
      // Ignore storage quota errors
    }
  }, [receipts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_WALLET,
        JSON.stringify(walletBalance),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [walletBalance]);

  useEffect(() => {
    try {
      if (currentUser) {
        window.localStorage.setItem(STORAGE_USER, JSON.stringify(currentUser));
      } else {
        window.localStorage.removeItem(STORAGE_USER);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_RECENT, JSON.stringify(recentlyPlayedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentlyPlayedIds]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(STORAGE_THEME, JSON.stringify(theme));
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: ActivePage) => {
    if (page !== 'details' && page !== 'login') {
      setPreviousPage(page);
    }
    setActivePage(page);
    scrollToTop();
  };

  const handleLogin = (user: UserAccount) => {
    setCurrentUser(user);
    setActivePage(previousPage === 'login' ? 'home' : previousPage);
    scrollToTop();
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleSelectGame = (gameId: string) => {
    if (activePage !== 'details') {
      setPreviousPage(activePage);
    }
    setSelectedGameId(gameId);
    setActivePage('details');
    scrollToTop();
  };

  const handleQuickGenreSelect = (genre: Genre | 'All') => {
    setSelectedGenre(genre);
    setPreviousPage('browse');
    setActivePage('browse');
    scrollToTop();
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedGenre('All');
    setPriceFilter('all');
    setPlatformFilter('All');
    setSortBy('featured');
  };

  // Enforce "Pay First Before Play"
  const handlePlayGame = (game: Game) => {
    const canPlay = game.isFree || ownedIds.includes(game.id);
    if (!canPlay) {
      setCheckoutGame(game);
      return;
    }
    setRecentlyPlayedIds((prev) => [
      game.id,
      ...prev.filter((id) => id !== game.id),
    ].slice(0, 8));
    setPlayingGame(game);
  };

  const handleBuyGame = (game: Game) => {
    if (game.isFree || ownedIds.includes(game.id)) {
      handlePlayGame(game);
      return;
    }
    setCheckoutGame(game);
  };

  const handleTopUpWallet = (amount: number) => {
    setWalletBalance((prev) => Number((prev + amount).toFixed(2)));
  };

  const handleCompletePayment = (
    game: Game,
    method: PaymentMethod,
  ): PurchaseReceipt => {
    if (method === 'wallet') {
      setWalletBalance((prev) =>
        Math.max(0, Number((prev - game.price).toFixed(2))),
      );
    }

    setOwnedIds((prev) =>
      prev.includes(game.id) ? prev : [...prev, game.id],
    );

    const randomSegment = () =>
      Math.random().toString(36).substring(2, 6).toUpperCase();

    const newReceipt: PurchaseReceipt = {
      id: `NP-${Date.now().toString().slice(-6)}`,
      gameId: game.id,
      gameTitle: game.title,
      amount: game.price,
      method,
      purchasedAt: new Date().toISOString(),
      licenseKey: `NOVA-${randomSegment()}-${randomSegment()}-${randomSegment()}`,
    };

    setReceipts((prev) => [newReceipt, ...prev]);
    return newReceipt;
  };

  const handleResetPurchases = () => {
    setOwnedIds([]);
    setReceipts([]);
    setWalletBalance(5000.0);
  };

  const selectedGame =
    GAMES_CATALOG.find((g) => g.id === selectedGameId) ?? GAMES_CATALOG[0];
  const selectedReceipt = receipts.find((r) => r.gameId === selectedGame.id);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        activePage={activePage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigate={handleNavigate}
        onSelectGame={handleSelectGame}
        games={GAMES_CATALOG}
        ownedIds={ownedIds}
        walletBalance={walletBalance}
        currentUser={currentUser}
        onLogout={handleLogout}
        theme={theme}
        onToggleTheme={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
      />

      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {activePage === 'home' && (
          <HomePage
            games={GAMES_CATALOG}
            ownedIds={ownedIds}
            recentlyPlayedIds={recentlyPlayedIds}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onQuickGenreSelect={handleQuickGenreSelect}
            onOpenBrowse={() => handleNavigate('browse')}
            onSelectGame={handleSelectGame}
            onPlayGame={handlePlayGame}
            onBuyGame={handleBuyGame}
          />
        )}

        {activePage === 'browse' && (
          <BrowsePage
            games={GAMES_CATALOG}
            ownedIds={ownedIds}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedGenre={selectedGenre}
            onGenreChange={setSelectedGenre}
            priceFilter={priceFilter}
            onPriceFilterChange={setPriceFilter}
            platformFilter={platformFilter}
            onPlatformChange={setPlatformFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onResetFilters={handleResetFilters}
            onSelectGame={handleSelectGame}
            onPlayGame={handlePlayGame}
            onBuyGame={handleBuyGame}
          />
        )}

        {activePage === 'details' && (
          <GameDetailsPage
            game={selectedGame}
            allGames={GAMES_CATALOG}
            ownedIds={ownedIds}
            receipt={selectedReceipt}
            onBack={() =>
              handleNavigate(
                previousPage === 'details' ? 'home' : previousPage,
              )
            }
            onSelectGame={handleSelectGame}
            onPlayGame={handlePlayGame}
            onBuyGame={handleBuyGame}
          />
        )}

        {activePage === 'library' && (
          <LibraryPage
            games={GAMES_CATALOG}
            ownedIds={ownedIds}
            receipts={receipts}
            walletBalance={walletBalance}
            onTopUpWallet={handleTopUpWallet}
            onResetPurchases={handleResetPurchases}
            onSelectGame={handleSelectGame}
            onPlayGame={handlePlayGame}
            onBuyGame={handleBuyGame}
            onOpenBrowse={() => handleNavigate('browse')}
          />
        )}
        {activePage === 'wishlist' && (
          <WishlistPage
            games={GAMES_CATALOG}
            isOwned={(game) => game.isFree || ownedIds.includes(game.id)}
            onSelect={handleSelectGame}
            onPlay={handlePlayGame}
            onBuy={handleBuyGame}
            onBrowse={() => handleNavigate('browse')}
          />
        )}
        {activePage === 'login' && (
          <LoginPage
            onLogin={handleLogin}
            onCancel={() =>
              handleNavigate(previousPage === 'login' ? 'home' : previousPage)
            }
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-rose-700 text-white shadow-xs">
              <NovaPlayLogoIcon className="h-4 w-4" />
            </div>
            <div>
              <span className="font-display font-bold text-slate-900">
                NOVA<span className="text-red-600">PLAY</span>
              </span>
              <span className="ml-2 text-slate-500">
                User Design Final Project — Popular Steam Games Store (PHP ₱)
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-medium">
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="hover:text-red-600"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => {
                setPriceFilter('free');
                handleNavigate('browse');
              }}
              className="hover:text-red-600"
            >
              Free Games
            </button>
            <button
              type="button"
              onClick={() => {
                setPriceFilter('paid');
                handleNavigate('browse');
              }}
              className="hover:text-red-600"
            >
              Paid Steam Hits
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('library')}
              className="hover:text-red-600"
            >
              My Library
            </button>
          </div>
        </div>
      </footer>

      {/* Checkout / Pay First Before Play Modal */}
      {checkoutGame && (
        <PaymentModal
          game={checkoutGame}
          walletBalance={walletBalance}
          onTopUpWallet={handleTopUpWallet}
          onCompletePayment={handleCompletePayment}
          onPlayNow={handlePlayGame}
          onClose={() => setCheckoutGame(null)}
        />
      )}

      {/* Playable Game Launcher Modal */}
      {playingGame && (
        <GameLauncherModal
          game={playingGame}
          isOwned={playingGame.isFree || ownedIds.includes(playingGame.id)}
          onUnlockClick={handleBuyGame}
          onClose={() => setPlayingGame(null)}
        />
      )}
    </div>
  );
}

export default App;
