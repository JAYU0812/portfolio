import { useState } from 'react';
import { motion } from 'framer-motion';
import { StepForward, RotateCcw, Sliders } from 'lucide-react';

// 1. Problem Characteristics Decision Matrix (Unit 1 Q5 & Unit 4 Q1)
const TRAITS = [
  { key: 'decomp', label: 'Decomposable into independent parts?', yes: 'AND-OR / Problem Reduction (AO*)', no: 'State-Space Search (A* / BFS)' },
  { key: 'undo', label: 'Can wrong steps be undone (Recoverable)?', yes: 'Simple Hill Climbing / Backtracking', no: 'Careful Lookahead (Minimax / Planning)' },
  { key: 'pred', label: 'Is the universe 100% predictable?', yes: 'Deterministic Planning (STRIPS)', no: 'Probabilistic Reasoning (Bayes / MDP)' },
  { key: 'opt', label: 'Do you need the absolute BEST path?', yes: 'A* Search (Admissible Heuristic)', no: 'DFS or Hill Climbing (Any good path)' },
];

export function ProblemCharacteristicsVisualizer() {
  const [selected, setSelected] = useState<Record<string, boolean>>({
    decomp: false,
    undo: true,
    pred: true,
    opt: true,
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5 text-xs font-bold text-stone-700">
        <Sliders className="h-3.5 w-3.5 text-indigo-600" />
        Toggle Problem Traits to See Which AI Technique Fits Best:
      </div>
      <div className="space-y-2">
        {TRAITS.map((t) => {
          const isYes = selected[t.key];
          return (
            <div
              key={t.key}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-xs"
            >
              <span className="font-medium text-stone-800">{t.label}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelected((s) => ({ ...s, [t.key]: !s[t.key] }))}
                  className={`rounded-md px-2.5 py-1 font-bold ${
                    isYes ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
                  }`}
                >
                  {isYes ? 'YES' : 'NO'}
                </button>
                <span className="rounded-md bg-indigo-50 px-2.5 py-1 font-semibold text-indigo-900 border border-indigo-200">
                  → {isYes ? t.yes : t.no}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 2. Hill Climbing 3 Problems (Local Max, Plateau, Ridge)
export function HillProblemsVisualizer() {
  const [issue, setIssue] = useState<'local' | 'plateau' | 'ridge'>('local');
  const [fixed, setFixed] = useState(false);

  const info = {
    local: {
      title: 'Local Maximum',
      desc: 'Stuck on a small peak because immediate left/right neighbors are lower.',
      fix: 'Solution: Random Restart or Backtracking to escape to the taller Global Peak!',
      path: 'M 30 160 Q 95 65, 160 120 Q 250 140, 350 25 L 410 70',
      stuck: { x: 95, y: 95 },
      goal: { x: 350, y: 25 },
    },
    plateau: {
      title: 'Plateau (Flat Top)',
      desc: 'Every neighbor has the exact same heuristic value (zero slope).',
      fix: 'Solution: Take a Big Jump (multiple random steps) to land on a new slope!',
      path: 'M 30 150 L 95 95 L 250 95 Q 320 90, 380 25 L 420 60',
      stuck: { x: 170, y: 95 },
      goal: { x: 380, y: 25 },
    },
    ridge: {
      title: 'Ridge (Diagonal Crest)',
      desc: 'Peak rises diagonally, so stepping straight N/S/E/W always goes downhill!',
      fix: 'Solution: Apply two+ operators at once (diagonal / multi-direction step)!',
      path: 'M 30 140 L 140 110 L 230 125 L 330 45 L 410 30',
      stuck: { x: 140, y: 110 },
      goal: { x: 390, y: 32 },
    },
  }[issue];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(['local', 'plateau', 'ridge'] as const).map((k) => (
            <button
              key={k}
              onClick={() => {
                setIssue(k);
                setFixed(false);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
                issue === k
                  ? 'bg-indigo-600 text-white'
                  : 'border border-stone-300 bg-white text-stone-700'
              }`}
            >
              {k === 'local' ? 'Local Maximum' : k === 'plateau' ? 'Plateau' : 'Ridge'}
            </button>
          ))}
        </div>
        <button
          onClick={() => setFixed((f) => !f)}
          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
        >
          {fixed ? 'Reset to Stuck' : 'Apply Fix'}
        </button>
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
        <svg viewBox="0 0 440 180" className="mx-auto w-full max-w-lg">
          <path d={info.path} fill="none" stroke="#64748b" strokeWidth="3" />
          <motion.circle
            animate={{
              cx: fixed ? info.goal.x : info.stuck.x,
              cy: fixed ? info.goal.y : info.stuck.y,
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 14 }}
            r="9"
            fill={fixed ? '#059669' : '#e11d48'}
            stroke="#fff"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-950">
        <strong>{info.title}: </strong>
        {fixed ? info.fix : info.desc}
      </div>
    </div>
  );
}

// 3. A* 3-Iteration Search Tree (Unit 4 Q3 Exact Boards)
const ITERS = [
  {
    title: 'Iteration 0 (Root)',
    nodes: [{ label: '[_ 1 2 / 3 4 5 / 6 7 8]', g: 0, h: 6, f: 6, best: true }],
    note: 'Start with root board in OPEN list.',
  },
  {
    title: 'Iteration 1 (Expand Root)',
    nodes: [
      { label: 'Move Right: [1 _ 2 / 3 4 5 / 6 7 8]', g: 1, h: 5, f: 6, best: true },
      { label: 'Move Down:  [3 1 2 / _ 4 5 / 6 7 8]', g: 1, h: 7, f: 8, best: false },
    ],
    note: 'Pick Move Right because f = 6 < 8.',
  },
  {
    title: 'Iteration 2 & 3 (Expand Lowest f)',
    nodes: [
      { label: 'Move Right: [1 2 _ / 3 4 5 / 6 7 8]', g: 2, h: 4, f: 6, best: true },
      { label: 'Move Down:  [1 4 2 / 3 _ 5 / 6 7 8]', g: 2, h: 6, f: 8, best: false },
    ],
    note: 'Continue expanding the lowest f(n) branch until Goal [1 2 3 / 8 _ 4 / 7 6 5] is reached.',
  },
];

export function AStar3IterVisualizer() {
  const [step, setStep] = useState(0);
  const curr = ITERS[step];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setStep((s) => Math.min(2, s + 1))}
            disabled={step >= 2}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40"
          >
            <StepForward className="h-3.5 w-3.5" />
            Next Iteration
          </button>
          <button
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
          {curr.title}
        </span>
      </div>

      <div className="space-y-2 rounded-xl border border-stone-200 bg-stone-50/70 p-4">
        {curr.nodes.map((n, i) => (
          <div
            key={i}
            className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 font-mono text-xs ${
              n.best
                ? 'border-emerald-400 bg-emerald-50 text-emerald-950 font-bold'
                : 'border-stone-200 bg-white text-stone-600'
            }`}
          >
            <span>{n.label}</span>
            <span>
              g={n.g}, h={n.h}, f={n.f} {n.best ? '← Expand' : ''}
            </span>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs text-indigo-950">
        {curr.note}
      </div>
    </div>
  );
}
