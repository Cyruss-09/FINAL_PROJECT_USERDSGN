<<<<<<< HEAD
import { useEffect, useRef, useState } from 'react';
import type { ActivePage, Game } from '../types/game';
import { formatPeso } from '../utils/currency';
import { GameArtwork } from './GameArtwork';
=======
import { useEffect, useRef, useState } from "react";
import { useWishlist } from "../hooks/useWishlist";
import type { ActivePage, Game, UserAccount } from "../types/game";
import { formatPeso } from "../utils/currency";
import { GameArtwork } from "./GameArtwork";
>>>>>>> 477d77010ab037bc8f0dcaf3778c8eaef7b8a8ef
import {
  GamepadIcon,
  LockIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  UnlockIcon,
  WalletIcon,
  XIcon,
} from "./Icons";

interface NavbarProps {
  activePage: ActivePage;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onNavigate: (page: ActivePage) => void;
  onSelectGame: (gameId: string) => void;
  games: Game[];
  ownedIds: string[];
  walletBalance: number;
  currentUser: UserAccount | null;
  onLogout: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export function Navbar({
  activePage,
  searchQuery,
  onSearchChange,
  onNavigate,
  onSelectGame,
  games,
  ownedIds,
  walletBalance,
  currentUser,
  onLogout,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const trimmed = searchQuery.trim().toLowerCase();
  const quickMatches = trimmed
    ? games
        .filter(
          (g) =>
            g.title.toLowerCase().includes(trimmed) ||
            g.developer.toLowerCase().includes(trimmed) ||
            g.genres.some((genre) => genre.toLowerCase().includes(trimmed)) ||
            g.tags.some((tag) => tag.toLowerCase().includes(trimmed)),
        )
        .slice(0, 5)
    : [];

  const handleSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setDropdownOpen(false);
    onNavigate("browse");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 shadow-xs backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-700 text-white shadow-md shadow-red-600/25 transition-transform group-hover:scale-105">
              <GamepadIcon className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display block text-lg font-bold tracking-tight text-slate-900">
                NOVA<span className="text-red-600">PLAY</span>
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                Steam Hits · PH Store
              </span>
            </div>
          </button>

          {/* Navigation Tabs */}
          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Primary"
          >
            {(
              [
<<<<<<< HEAD
                { id: 'home', label: 'Home' },
                { id: 'browse', label: 'Browse & Search' },
                { id: 'library', label: 'My Library' },
=======
                { id: "home", label: "Home" },
                { id: "browse", label: "Browse & Search" },
                { id: "library", label: "My Library" },
                { id: "wishlist", label: "Wishlist" },
>>>>>>> 477d77010ab037bc8f0dcaf3778c8eaef7b8a8ef
              ] as const
            ).map((tab) => {
              const isActive =
                activePage === tab.id ||
                (activePage === "details" && tab.id === "browse");
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onNavigate(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-red-50 text-red-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                  {tab.id === "library" && (
                    <span className="ml-1.5 rounded-full bg-red-100 px-1.5 py-0.5 font-mono text-[11px] font-bold text-red-700">
                      {ownedIds.length + games.filter((g) => g.isFree).length}
                    </span>
<<<<<<< HEAD
=======
                  )}
                  {tab.id === "wishlist" && wishlist.length > 0 && (
                    <span className="ml-1.5 rounded-full bg-red-100 px-1.5 py-0.5 font-mono text-[11px] font-bold text-red-700">
                      {wishlist.length}
                    </span>
>>>>>>> 477d77010ab037bc8f0dcaf3778c8eaef7b8a8ef
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Search Bar */}
        <div
          ref={containerRef}
          className="relative order-3 w-full md:order-2 md:max-w-md md:flex-1"
        >
          <form onSubmit={handleSubmitSearch} className="relative">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setDropdownOpen(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setDropdownOpen(true);
              }}
              placeholder="Search Steam games, genres, studios..."
              aria-label="Search games"
              className="w-full rounded-xl border border-slate-200 bg-slate-100/80 py-2 pl-10 pr-20 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-red-500 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange("");
                  setDropdownOpen(false);
                }}
                aria-label="Clear search"
                className="absolute right-16 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
              >
                <XIcon className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-red-600 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-red-700"
            >
              Search
            </button>
          </form>

          {/* Instant Search Dropdown */}
          {dropdownOpen && trimmed.length > 0 && (
            <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/15">
              {quickMatches.length > 0 ? (
                <>
                  <div className="divide-y divide-slate-100">
                    {quickMatches.map((game) => {
                      const unlocked =
                        game.isFree || ownedIds.includes(game.id);
                      return (
                        <button
                          key={game.id}
                          type="button"
                          onClick={() => {
                            setDropdownOpen(false);
                            onSelectGame(game.id);
                          }}
                          className="flex w-full items-center gap-3 p-3 text-left transition-colors hover:bg-red-50/60"
                        >
                          <GameArtwork
                            game={game}
                            className="h-11 w-16 shrink-0 rounded-lg border border-slate-200"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-slate-900">
                              {game.title}
                            </p>
                            <p className="truncate text-xs text-slate-500">
                              {game.genres.join(" · ")} · {game.developer}
                            </p>
                          </div>
                          <div className="shrink-0 text-right">
                            {game.isFree ? (
                              <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-xs font-bold text-emerald-700">
                                FREE
                              </span>
                            ) : unlocked ? (
                              <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-700">
                                <UnlockIcon className="h-3 w-3 text-emerald-600" />
                                OWNED
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-md bg-red-50 px-2 py-0.5 font-mono text-xs font-bold text-red-700">
                                <LockIcon className="h-3 w-3" />
                                {formatPeso(game.price)}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDropdownOpen(false);
                      onNavigate("browse");
                    }}
                    className="w-full border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-center text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    View all search &amp; filter options for &ldquo;
                    {searchQuery}&rdquo; →
                  </button>
                </>
              ) : (
                <div className="p-4 text-center text-sm text-slate-500">
                  No games matched &ldquo;{searchQuery}&rdquo;.{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setDropdownOpen(false);
                      onNavigate("browse");
                    }}
                    className="font-semibold text-red-600 hover:underline"
                  >
                    Open full filters
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Wallet & Auth */}
        <div className="order-2 flex items-center gap-2.5 md:order-3">
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-xs transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? (
              <SunIcon className="h-4 w-4" />
            ) : (
              <MoonIcon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate("library")}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition-colors hover:border-red-300 hover:bg-red-50/50"
            title="NovaPlay Store Wallet & Purchased Games"
          >
            <WalletIcon className="h-4 w-4 text-red-600" />
            <span className="hidden text-slate-500 sm:inline">Wallet:</span>
            <span className="font-mono font-bold text-slate-900">
              {formatPeso(walletBalance)}
            </span>
          </button>

          {currentUser ? (
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs">
              <span className="max-w-24 truncate font-semibold text-slate-800">
                {currentUser.username}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="rounded-md px-1.5 py-0.5 font-semibold text-red-600 transition-colors hover:bg-red-50"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate("login")}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                activePage === "login"
                  ? "bg-red-700 text-white"
                  : "bg-red-600 text-white shadow-xs hover:bg-red-700"
              }`}
            >
              Sign In
            </button>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="grid grid-cols-5 border-t border-slate-100 bg-white px-2 py-1.5 md:hidden">
        {(
          [
            { id: "home", label: "Home" },
            { id: "browse", label: "Browse" },
            { id: "recent", label: "Recent" },
            { id: "library", label: "Library" },
            { id: "wishlist", label: "Wishlist" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              if (tab.id === "recent") {
                onNavigate("home");
                window.setTimeout(() => {
                  document
                    .getElementById("recently-played")
                    ?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              } else {
                onNavigate(tab.id);
              }
            }}
            className={`relative rounded-lg px-1 py-1.5 text-[10px] font-semibold transition-colors ${
              activePage === tab.id
                ? "bg-red-50 text-red-700"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {tab.label}
            {tab.id === "wishlist" && wishlist.length > 0 && (
              <span className="absolute right-1 top-0 rounded-full bg-red-600 px-1 text-[8px] leading-3 text-white">
                {wishlist.length}
              </span>
            )}
          </button>
        ))}
      </div>
    </header>
  );
}
