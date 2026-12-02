import { useState } from 'react';
import type { Game, PaymentMethod, PurchaseReceipt } from '../types/game';
import { formatPeso } from '../utils/currency';
import { GameArtwork } from './GameArtwork';
import {
  CheckCircleIcon,
  CreditCardIcon,
  LockIcon,
  PlayIcon,
  ShieldCheckIcon,
  WalletIcon,
  XIcon,
} from './Icons';

interface PaymentModalProps {
  game: Game;
  walletBalance: number;
  onTopUpWallet: (amount: number) => void;
  onCompletePayment: (
    game: Game,
    method: PaymentMethod,
  ) => PurchaseReceipt;
  onPlayNow: (game: Game) => void;
  onClose: () => void;
}

export function PaymentModal({
  game,
  walletBalance,
  onTopUpWallet,
  onCompletePayment,
  onPlayNow,
  onClose,
}: PaymentModalProps) {
  const [method, setMethod] = useState<PaymentMethod>('ewallet');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8842');
  const [cardName, setCardName] = useState('Juan Dela Cruz');
  const [expiry, setExpiry] = useState('08/29');
  const [cvc, setCvc] = useState('419');
  const [ewalletId, setEwalletId] = useState('0917 555 0198 (GCash)');
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);
  const [receipt, setReceipt] = useState<PurchaseReceipt | null>(null);

  const insufficientWallet =
    method === 'wallet' && walletBalance < game.price;

  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (method === 'wallet' && walletBalance < game.price) {
      setError(
        `Insufficient Store Wallet balance (${formatPeso(walletBalance)}). Top up or choose GCash / Maya / Card.`,
      );
      return;
    }

    if (method === 'card') {
      if (
        cardNumber.trim().length < 8 ||
        cardName.trim().length < 2 ||
        expiry.trim().length < 4 ||
        cvc.trim().length < 3
      ) {
        setError('Please complete all card payment fields.');
        return;
      }
    }

    if (method === 'ewallet' && ewalletId.trim().length < 4) {
      setError('Please enter your GCash / Maya mobile number or account.');
      return;
    }

    setProcessing(true);
    window.setTimeout(() => {
      const created = onCompletePayment(game, method);
      setProcessing(false);
      setReceipt(created);
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-red-600 px-6 py-4 text-white">
          <div className="flex items-center gap-2">
            <LockIcon className="h-4 w-4 text-white" />
            <h2 id="checkout-title" className="font-display text-lg font-bold">
              {receipt ? 'Payment Confirmed' : 'Pay First Before Play (PHP)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment modal"
            className="rounded-lg p-1.5 text-red-100 transition-colors hover:bg-red-700 hover:text-white"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        {receipt ? (
          <div className="space-y-6 p-6">
            <div className="flex flex-col items-center text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <CheckCircleIcon className="h-8 w-8" />
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                {game.title} Unlocked!
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Your Philippine Peso payment succeeded and your license is active.
              </p>
            </div>

            <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Receipt ID</span>
                <span className="font-mono font-semibold text-slate-900">
                  {receipt.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Amount Paid</span>
                <span className="font-mono font-bold text-emerald-700">
                  {formatPeso(receipt.amount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Method</span>
                <span className="font-semibold uppercase text-slate-900">
                  {receipt.method}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2.5">
                <span className="text-slate-500">License Key</span>
                <span className="font-mono font-bold text-red-700">
                  {receipt.licenseKey}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onPlayNow(game);
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
              >
                <PlayIcon className="h-4 w-4" />
                Play {game.title} Now
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePaySubmit} className="space-y-5 p-6">
            {/* Game Summary */}
            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
              <GameArtwork
                game={game}
                className="h-16 w-28 shrink-0 rounded-xl border border-slate-200"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-base font-bold text-slate-900">
                  {game.title}
                </p>
                <p className="text-xs text-slate-500">
                  {game.developer} · Full Digital Edition
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-lg font-bold text-red-700">
                  {formatPeso(game.price)}
                </p>
                {game.originalPrice && (
                  <p className="font-mono text-xs text-slate-400 line-through">
                    {formatPeso(game.originalPrice)}
                  </p>
                )}
              </div>
            </div>

            {/* Method Selector */}
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                Select Payment Method
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'ewallet', label: 'GCash / Maya', icon: ShieldCheckIcon },
                    { id: 'card', label: 'Card', icon: CreditCardIcon },
                    { id: 'wallet', label: 'Store Wallet', icon: WalletIcon },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = method === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setMethod(item.id);
                        setError('');
                      }}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-red-600 bg-red-50 text-red-700'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Method Inputs */}
            {method === 'card' && (
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-red-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">
                    Card Number
                  </label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-red-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      Expiry
                    </label>
                    <input
                      type="text"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-red-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      CVC
                    </label>
                    <input
                      type="text"
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-red-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {method === 'ewallet' && (
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  GCash / Maya Mobile Number or Account
                </label>
                <input
                  type="text"
                  value={ewalletId}
                  onChange={(e) => setEwalletId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-red-500 focus:bg-white focus:outline-none"
                />
              </div>
            )}

            {method === 'wallet' && (
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div>
                  <p className="text-xs text-slate-500">
                    Available NovaPlay Wallet
                  </p>
                  <p className="font-mono text-xl font-bold text-slate-900">
                    {formatPeso(walletBalance)}
                  </p>
                </div>
                {insufficientWallet ? (
                  <button
                    type="button"
                    onClick={() => onTopUpWallet(2500)}
                    className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700"
                  >
                    + Top Up ₱2,500
                  </button>
                ) : (
                  <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">
                    Sufficient Balance
                  </span>
                )}
              </div>
            )}

            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={processing}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition-colors hover:bg-red-700 disabled:opacity-60"
            >
              {processing ? (
                <>Verifying Payment...</>
              ) : (
                <>Complete Payment · {formatPeso(game.price)}</>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
