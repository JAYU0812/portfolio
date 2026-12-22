import { useState } from 'react';
import { Swords, User } from 'lucide-react';

// 1. Single-Agent vs Multi-Agent Adversarial Arena (Unit 6 Q1, Q2, Q4)
export function GameArenaVisualizer() {
  const [mode, setMode] = useState<'single' | 'multi'>('multi');
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setMode('single')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
            mode === 'single'
              ? 'bg-emerald-600 text-white'
              : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          <User className="h-3.5 w-3.5" />
          Single-Agent Search
        </button>
        <button
          onClick={() => setMode('multi')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
            mode === 'multi'
              ? 'bg-rose-600 text-white'
              : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          <Swords className="h-3.5 w-3.5" />
          Multi-Agent Adversarial (Games)
        </button>
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 text-xs space-y-2">
        {mode === 'single' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-white p-3 border border-stone-200">
              <div className="font-bold text-emerald-800">Environment: Static &amp; Friendly</div>
              <p className="mt-1 text-stone-700">Only ONE agent acts (e.g., Maze, 8-Puzzle). The board never fights back.</p>
            </div>
            <div className="rounded-lg bg-white p-3 border border-stone-200">
              <div className="font-bold text-emerald-800">Algorithms: BFS, DFS, A*</div>
              <p className="mt-1 text-stone-700">Goal is simply finding a valid or shortest path to the target.</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-white p-3 border border-rose-200">
              <div className="font-bold text-rose-800">Environment: Competitive Opponent</div>
              <p className="mt-1 text-stone-700">Two players (MAX vs MIN) take turns—Chess, Tic-Tac-Toe, Checkers, Poker.</p>
            </div>
            <div className="rounded-lg bg-white p-3 border border-rose-200">
              <div className="font-bold text-rose-800">Algorithms: Minimax &amp; Alpha-Beta</div>
              <p className="mt-1 text-stone-700">Must maximize your worst-case outcome assuming opponent plays optimally.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 2. Game Tree & Utility Values Explorer (Unit 6 Q3, Q8)
export function GameTreeUtilityVisualizer() {
  const [selectedLeaf, setSelectedLeaf] = useState<'win' | 'draw' | 'loss'>('win');
  const utils = {
    win: { score: '+1', label: 'X Wins (MAX)', color: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
    draw: { score: '0', label: 'Draw / Tie', color: 'bg-amber-100 text-amber-900 border-amber-300' },
    loss: { score: '-1', label: 'O Wins (MIN)', color: 'bg-rose-100 text-rose-900 border-rose-300' },
  }[selectedLeaf];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(['win', 'draw', 'loss'] as const).map((k) => (
          <button
            key={k}
            onClick={() => setSelectedLeaf(k)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
              selectedLeaf === k
                ? 'bg-indigo-600 text-white'
                : 'border border-stone-300 bg-white text-stone-700'
            }`}
          >
            Inspect Terminal: {k}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold">
          <span className="rounded-lg border border-indigo-300 bg-indigo-50 px-3 py-1.5 text-indigo-900">
            Ply 0: Root (MAX Turn)
          </span>
          <span>→</span>
          <span className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-emerald-900">
            Ply 1: Opponent (MIN Turn)
          </span>
          <span>→</span>
          <span className={`rounded-lg border px-3 py-1.5 ${utils.color}`}>
            Terminal Utility = {utils.score} ({utils.label})
          </span>
        </div>
        <p className="text-center text-xs text-stone-600">
          Utility values convert board endings into numbers (+1, 0, -1) so Minimax can compare moves mathematically.
        </p>
      </div>
    </div>
  );
}
