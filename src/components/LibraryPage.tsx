import type { Game, PurchaseReceipt } from '../types/game';
import { formatPeso } from '../utils/currency';
import { GameCard } from './GameCard';
import {
  ReceiptIcon,
  RotateCcwIcon,
  SearchIcon,
  UnlockIcon,
  WalletIcon,
} from './Icons';

interface LibraryPageProps {
  games: Game[];
  ownedIds: string[];
  receipts: PurchaseReceipt[];
  walletBalance: number;
  onTopUpWallet: (amount: number) => void;
  onResetPurchases: () => void;
  onSelectGame: (gameId: string) => void;
  onPlayGame: (game: Game) => void;
  onBuyGame: (game: Game) => void;
  onOpenBrowse: () => void;
}

export function LibraryPage({
  games,
  ownedIds,
  receipts,
  walletBalance,
  onTopUpWallet,
  onResetPurchases,
  onSelectGame,
  onPlayGame,
  onBuyGame,
  onOpenBrowse,
}: LibraryPageProps) {
  const unlockedPaidGames = games.filter(
    (g) => !g.isFree && ownedIds.includes(g.id),
  );
  const freeGames = games.filter((g) => g.isFree);

  return (
    <div className="space-y-12 pb-16">
      {/* Header & Wallet Summary */}
      <div className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900">
            My Game Library
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Access your purchased Steam titles, free-to-play hits, and Philippine Peso receipts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5">
            <WalletIcon className="h-5 w-5 text-red-600" />
            <div>
              <p className="text-[11px] font-medium text-slate-500">
                Store Wallet (PHP)
              </p>
              <p className="font-mono text-base font-bold text-slate-900">
                {formatPeso(walletBalance)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onTopUpWallet(2500)}
              className="ml-2 rounded-lg bg-red-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-red-700"
            >
              + ₱2,500
            </button>
          </div>

          {ownedIds.length > 0 && (
            <button
              type="button"
              onClick={onResetPurchases}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-700 hover:bg-red-100"
              title="Reset purchased paid games to re-test Pay First Before Play"
            >
              <RotateCcwIcon className="h-3.5 w-3.5" />
              Reset Purchases
            </button>
          )}
        </div>
      </div>

      {/* Purchased Paid Games */}
      <section>
        <div className="mb-5 flex items-center gap-2">
          <UnlockIcon className="h-5 w-5 text-red-600" />
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Purchased Games ({unlockedPaidGames.length})
          </h2>
        </div>

        {unlockedPaidGames.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {unlockedPaidGames.map((game) => (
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
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="font-display text-lg font-bold text-slate-900">
              No paid games unlocked yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Browse the store and purchase a premium Steam title to unlock and play it here.
            </p>
            <button
              type="button"
              onClick={onOpenBrowse}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
            >
              <SearchIcon className="h-4 w-4" />
              Browse Premium Games
            </button>
          </div>
        )}
      </section>

      {/* Free Games Ready to Play */}
      <section>
        <h2 className="font-display mb-5 text-2xl font-bold text-slate-900">
          Free-to-Play Library ({freeGames.length})
        </h2>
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

      {/* Purchase Receipts */}
      {receipts.length > 0 && (
        <section>
          <div className="mb-4 flex items-center gap-2">
            <ReceiptIcon className="h-5 w-5 text-emerald-600" />
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Payment Receipts (PHP)
            </h2>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Receipt</th>
                    <th className="px-4 py-3 font-semibold">Game</th>
                    <th className="px-4 py-3 font-semibold">Method</th>
                    <th className="px-4 py-3 font-semibold">License Key</th>
                    <th className="px-4 py-3 text-right font-semibold">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {receipts.map((rec) => (
                    <tr key={rec.id}>
                      <td className="px-4 py-3 font-mono text-slate-500">
                        {rec.id}
                      </td>
                      <td className="px-4 py-3 font-semibold">
                        {rec.gameTitle}
                      </td>
                      <td className="px-4 py-3 uppercase text-slate-600">
                        {rec.method}
                      </td>
                      <td className="px-4 py-3 font-mono font-semibold text-red-700">
                        {rec.licenseKey}
                      </td>
                      <td className="px-4 py-3 text-right font-mono font-bold text-emerald-700">
                        {formatPeso(rec.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
