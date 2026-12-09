import { useState } from 'react';
import type { UserAccount } from '../types/game';
import { ArrowLeftIcon, LockIcon, NovaPlayLogoIcon, SparklesIcon } from './Icons';

interface StoredAccount extends UserAccount {
  password: string;
}

interface LoginPageProps {
  onLogin: (user: UserAccount) => void;
  onCancel: () => void;
}

const STORAGE_ACCOUNTS = 'novaplay_accounts_v1';

const DEMO_ACCOUNT: StoredAccount = {
  id: 'usr-demo-01',
  username: 'NovaGamerPH',
  email: 'demo@novaplay.ph',
  password: 'novaplay123',
};

function readAccounts(): StoredAccount[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_ACCOUNTS);
    if (!raw) return [DEMO_ACCOUNT];
    const parsed = JSON.parse(raw) as StoredAccount[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [DEMO_ACCOUNT];
  } catch {
    return [DEMO_ACCOUNT];
  }
}

function saveAccounts(accounts: StoredAccount[]): void {
  try {
    window.localStorage.setItem(STORAGE_ACCOUNTS, JSON.stringify(accounts));
  } catch {
    // Ignore storage quota errors
  }
}

export function LoginPage({ onLogin, onCancel }: LoginPageProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleModeSwitch = (nextMode: 'login' | 'register') => {
    setMode(nextMode);
    setError(null);
  };

  const handleFillDemo = () => {
    setMode('login');
    setEmail(DEMO_ACCOUNT.email);
    setPassword(DEMO_ACCOUNT.password);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !normalizedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const accounts = readAccounts();

    if (mode === 'login') {
      const match = accounts.find(
        (acc) =>
          acc.email.toLowerCase() === normalizedEmail &&
          acc.password === password,
      );
      if (!match) {
        setError('Invalid email or password. Try the demo account below.');
        return;
      }
      onLogin({ id: match.id, username: match.username, email: match.email });
      return;
    }

    const trimmedUsername = username.trim();
    if (trimmedUsername.length < 2) {
      setError('Username must be at least 2 characters.');
      return;
    }

    const emailExists = accounts.some(
      (acc) => acc.email.toLowerCase() === normalizedEmail,
    );
    if (emailExists) {
      setError('An account with this email already exists.');
      return;
    }

    const newAccount: StoredAccount = {
      id: `usr-${Date.now().toString(36)}`,
      username: trimmedUsername,
      email: normalizedEmail,
      password,
    };

    saveAccounts([...accounts, newAccount]);
    onLogin({
      id: newAccount.id,
      username: newAccount.username,
      email: newAccount.email,
    });
  };

  return (
    <div className="mx-auto max-w-md py-8 pb-16">
      <button
        type="button"
        onClick={onCancel}
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-red-600"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back to Store
      </button>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
        {/* Header */}
        <div className="border-b border-slate-100 bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 px-6 py-7 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-rose-700 text-white shadow-lg shadow-red-600/30">
              <NovaPlayLogoIcon className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold tracking-tight">
                {mode === 'login' ? 'Sign in to NOVAPLAY' : 'Create NOVAPLAY Account'}
              </h1>
              <p className="text-xs text-slate-300">
                Access your library, wishlist, and PH store wallet.
              </p>
            </div>
          </div>
        </div>

        {/* Mode Toggle */}
        <div className="grid grid-cols-2 border-b border-slate-100 bg-slate-50 p-1.5">
          <button
            type="button"
            onClick={() => handleModeSwitch('login')}
            className={`rounded-xl py-2 text-xs font-bold transition-colors ${
              mode === 'login'
                ? 'bg-white text-red-600 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => handleModeSwitch('register')}
            className={`rounded-xl py-2 text-xs font-bold transition-colors ${
              mode === 'register'
                ? 'bg-white text-red-600 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}

          {mode === 'register' && (
            <div>
              <label
                htmlFor="login-username"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Username
              </label>
              <input
                id="login-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. NovaGamerPH"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-red-500 focus:bg-white focus:outline-none"
                required
              />
            </div>
          )}

          <div>
            <label
              htmlFor="login-email"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-red-500 focus:bg-white focus:outline-none"
              required
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-3.5 pr-16 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-red-500 focus:bg-white focus:outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-red-600/20 transition-colors hover:bg-red-700"
          >
            <LockIcon className="h-4 w-4" />
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>

          {mode === 'login' && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-slate-800">Demo Account</p>
                  <p className="font-mono text-[11px] text-slate-500">
                    {DEMO_ACCOUNT.email} / {DEMO_ACCOUNT.password}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleFillDemo}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-red-600 transition-colors hover:bg-red-50"
                >
                  <SparklesIcon className="h-3.5 w-3.5" />
                  Use Demo
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
