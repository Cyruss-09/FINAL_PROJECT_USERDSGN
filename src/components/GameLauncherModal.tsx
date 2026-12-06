import { useEffect, useRef, useState } from 'react';
import type { Game } from '../types/game';
import { formatPeso } from '../utils/currency';
import {
  GamepadIcon,
  LockIcon,
  PlayIcon,
  RotateCcwIcon,
  TrophyIcon,
  XIcon,
} from './Icons';

interface GameLauncherModalProps {
  game: Game;
  isOwned: boolean;
  onUnlockClick: (game: Game) => void;
  onClose: () => void;
}

interface TargetOrb {
  x: number;

  y: number;
  vx: number;
  vy: number;
  r: number;
  isHazard: boolean;
}

export function GameLauncherModal({
  game,
  isOwned,
  onUnlockClick,
  onClose,
}: GameLauncherModalProps) {
  const canPlay = game.isFree || isOwned;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [roundId, setRoundId] = useState(1);
  const [gameOver, setGameOver] = useState(false);

  const scoreRef = useRef(0);
  const timeRef = useRef(30);
  const playerXRef = useRef(260);
  const keysRef = useRef<{ left: boolean; right: boolean }>({
    left: false,
    right: false,
  });

  useEffect(() => {
    if (!canPlay || gameOver) return;
    const timer = window.setInterval(() => {
      timeRef.current -= 1;
      setTimeLeft(timeRef.current);
      if (timeRef.current <= 0) {
        setGameOver(true);
        setBestScore((prev) => Math.max(prev, scoreRef.current));
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [canPlay, gameOver, roundId]);

  useEffect(() => {
    if (!canPlay) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        keysRef.current.left = true;
      }
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        keysRef.current.right = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        keysRef.current.left = false;
      }
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        keysRef.current.right = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [canPlay]);

  useEffect(() => {
    if (!canPlay || gameOver) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;

    const orbs: TargetOrb[] = Array.from({ length: 7 }, (_, idx) => ({
      x: 40 + Math.random() * (W - 80),
      y: -30 - idx * 45,
      vx: (Math.random() - 0.5) * 1.4,
      vy: 1.9 + Math.random() * 1.8,
      r: idx % 3 === 0 ? 13 : 11,
      isHazard: idx % 3 === 0,
    }));

    let animId = 0;

    const tick = () => {
      if (keysRef.current.left) {
        playerXRef.current = Math.max(24, playerXRef.current - 5.5);
      }
      if (keysRef.current.right) {
        playerXRef.current = Math.min(W - 24, playerXRef.current + 5.5);
      }

      ctx.fillStyle = game.art.primary;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = game.art.accent;
      ctx.globalAlpha = 0.14;
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y < H; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      const py = H - 28;
      const px = playerXRef.current;

      for (const orb of orbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;

        if (orb.x < orb.r || orb.x > W - orb.r) {
          orb.vx *= -1;
        }

        const dx = orb.x - px;
        const dy = orb.y - py;
        if (Math.hypot(dx, dy) < orb.r + 18) {
          if (orb.isHazard) {
            scoreRef.current = Math.max(0, scoreRef.current - 15);
          } else {
            scoreRef.current += 25;
          }
          setScore(scoreRef.current);
          orb.y = -20;
          orb.x = 30 + Math.random() * (W - 60);
        } else if (orb.y > H + 20) {
          orb.y = -20;
          orb.x = 30 + Math.random() * (W - 60);
        }

        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fillStyle = orb.isHazard ? '#dc2626' : '#ffffff';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = orb.isHazard ? '#fecaca' : game.art.accent;
        ctx.stroke();
      }

      ctx.fillStyle = game.art.glow;
      ctx.beginPath();
      ctx.moveTo(px, py - 16);
      ctx.lineTo(px + 22, py + 12);
      ctx.lineTo(px - 22, py + 12);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(animId);
  }, [canPlay, gameOver, roundId, game.art.accent, game.art.glow, game.art.primary]);

  const handleRestart = () => {
    scoreRef.current = 0;
    timeRef.current = 30;
    setScore(0);
    setTimeLeft(30);
    setGameOver(false);
    setRoundId((r) => r + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const nextX = (e.clientX - rect.left) * scaleX;
    playerXRef.current = Math.min(canvas.width - 24, Math.max(24, nextX));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="launcher-title"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-red-600 px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <GamepadIcon className="h-5 w-5 text-white" />
            <div>
              <h2 id="launcher-title" className="font-display text-lg font-bold">
                {game.title} — Instant Play Session
              </h2>
              <p className="text-xs text-red-100">
                {game.isFree
                  ? 'Free-to-Play Steam Hit'
                  : isOwned
                    ? 'Verified Paid License Active'
                    : 'Access Locked'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Exit game launcher"
            className="rounded-lg p-1.5 text-red-100 hover:bg-red-700 hover:text-white"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        {!canPlay ? (
          <div className="space-y-5 p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <LockIcon className="h-8 w-8" />
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Payment Required Before Playing
            </h3>
            <p className="mx-auto max-w-md text-sm text-slate-600">
              {game.title} is a paid Steam title ({formatPeso(game.price)}). Complete payment first to unlock play access.
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onUnlockClick(game);
                }}
                className="rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white hover:bg-red-700"
              >
                Pay {formatPeso(game.price)} &amp; Unlock
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 p-6">
            {/* HUD */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs">
              <div className="flex items-center gap-4">
                <span className="text-slate-500">
                  Score:{' '}
                  <strong className="font-mono text-base text-red-600">
                    {score}
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <TrophyIcon className="h-3.5 w-3.5 text-red-600" />
                  Best:{' '}
                  <strong className="font-mono text-slate-900">
                    {Math.max(bestScore, score)}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-slate-600">
                  Time:{' '}
                  <strong
                    className={
                      timeLeft <= 5 ? 'text-red-600' : 'text-emerald-700'
                    }
                  >
                    {timeLeft}s
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <RotateCcwIcon className="h-3.5 w-3.5" />
                  Restart
                </button>
              </div>
            </div>

            {/* Canvas Viewport */}
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-black">
              <canvas
                ref={canvasRef}
                width={560}
                height={300}
                onPointerMove={handlePointerMove}
                className="block w-full cursor-crosshair touch-none"
              />

              {gameOver && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 p-6 text-center backdrop-blur-sm">
                  <p className="text-xs font-bold uppercase tracking-widest text-red-600">
                    Session Complete
                  </p>
                  <h3 className="font-display mt-1 text-3xl font-bold text-slate-900">
                    Final Score: {score}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    High Score: {Math.max(bestScore, score)}
                  </p>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
                  >
                    <PlayIcon className="h-4 w-4" />
                    Play Again
                  </button>
                </div>
              )}
            </div>

            <p className="text-center text-xs text-slate-500">
              Controls: Move mouse/finger or use{' '}
              <span className="font-mono font-semibold text-slate-800">
                ← / →
              </span>{' '}
              or{' '}
              <span className="font-mono font-semibold text-slate-800">
                A / D
              </span>
              . Catch white energy orbs (+25) and avoid red hazards (-15).
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
