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
        <main className="mx-auto max-w-7xl px-4 py-8">
            <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <h1 className="text-3xl font-bold text-slate-900">My Wishlist</h1>
                <p className="mt-2 text-slate-600">
                    Mga larong gusto mong bilhin o laruin. {wishlistGames.length}{' '}
                    {wishlistGames.length === 1 ? 'game' : 'games'}
                </p>
            </section>

            {wishlistGames.length === 0 ? (
                <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                    <h2 className="text-xl font-semibold text-slate-900">Your wishlist is empty</h2>
                    <p className="mt-2 text-slate-600">
                        I-click ang heart sa isang laro para ma-save dito.
                    </p>
                    <button
                        type="button"
                        onClick={onBrowse}
                        className="mt-6 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
                    >
                        Browse Games
                    </button>
                </section>
            ) : (
                <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
                </section>
            )}
        </main>
    );
}