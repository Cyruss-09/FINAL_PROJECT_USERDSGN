import type { Game } from '../types/game';
import { GameCard } from './GameCard';
import { useWishlist } from '../hooks/useWishlist';

interface WishlistPageProps {
    games: Game[];
    isOwned: (game: Game) => boolean;
    onSelect: (gameId: string) => void;
    onPlay: (game: Game) => void;
    onBuy: (game: Game) => void;
    onBrowse: () => void;
}

export function WishlistPage({
    games,
    isOwned,
    onSelect,
    onPlay,
    onBuy,
    onBrowse,
}: WishlistPageProps) {
    const { wishlist } = useWishlist();
    const wishlistGames = games.filter((game) => wishlist.includes(game.id));

    return (
        <div className="space-y-8 pb-16">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <h1 className="font-display text-3xl font-bold text-slate-900">
                    My Wishlist
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                    Mga larong gusto mong bilhin o laruin.{' '}
                    <strong className="font-mono text-slate-900">
                        {wishlistGames.length}
                    </strong>{' '}
                    {wishlistGames.length === 1 ? 'game' : 'games'}
                </p>
            </div>

            {wishlistGames.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
                    <p className="font-display text-lg font-bold text-slate-900">
                        Your wishlist is empty
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                        I-click ang heart sa isang laro para ma-save dito.
                    </p>
                    <button
                        type="button"
                        onClick={onBrowse}
                        className="mt-5 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
                    >
                        Browse Games
                    </button>
                </div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {wishlistGames.map((game) => (
                        <GameCard
                            key={game.id}
                            game={game}
                            isOwned={isOwned(game)}
                            onSelect={onSelect}
                            onPlay={onPlay}
                            onBuy={onBuy}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}