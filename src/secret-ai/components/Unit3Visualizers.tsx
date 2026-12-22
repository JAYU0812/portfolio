import { useState } from 'react';
import { motion } from 'framer-motion';
import { StepForward, RotateCcw, Grid3X3, Sparkles } from 'lucide-react';

// 1. Cryptarithmetic Interactive Explorer (All 4 Exam Puzzles)
const PUZZLES = [
  {
    name: 'DONALD + GERALD = ROBERT',
    top: 'DONALD',
    mid: 'GERALD',
    bot: 'ROBERT',
    topNum: '526485',
    midNum: '197485',
    botNum: '723970',
    steps: [
      'Column 1 (D+D=T): Try D=5 → 5+5=10 → T=0, carry C1=1.',
      'Column 5 (O+E=O): With carry C4=1 → O+E+1 = O+10 → E=9!',
      'Column 2 (L+L+1=R): R must be odd; remaining digits give L=8, R=7.',
      'Column 3 & 4: A+A+1=E(9) → A=4; N+R(7)+1=B+10 → N=6, B=3; G=1, O=2.',
    ],
  },
  {
    name: 'CROSS + ROADS = DANGER',
    top: ' CROSS',
    mid: ' ROADS',
    bot: 'DANGER',
    topNum: ' 96233',
    midNum: ' 62513',
    botNum: '158746',
    steps: [
      '6-digit sum from 5-digit addends → Leading carry D = 1!',
      'Column 1 (S+S=R): Try S=3 → R=6 (no carry).',
      'Column 2 (S+D=E): 3 + 1 = 4 → E = 4.',
      'Remaining columns: O=2, A=5, N=8, G=7, C=9 → 96233 + 62513 = 158746.',
    ],
  },
  {
    name: 'BASE + BALL = GAMES',
    top: ' BASE',
    mid: ' BALL',
    bot: 'GAMES',
    topNum: ' 7483',
    midNum: ' 7455',
    botNum: '14938',
    steps: [
      '5-digit sum from 4-digit addends → Leading carry G = 1!',
      'B+B+carry = 10+A → Try B=7, A=4 (7+7+0=14).',
      'E+L = S and S+L = E+10 → L=5, E=3, S=8.',
      'Check: 7483 + 7455 = 14938 (M=9).',
    ],
  },
  {
    name: 'EAT + THAT = APPLE',
    top: '  EAT',
    mid: ' THAT',
    bot: 'APPLE',
    topNum: '  819',
    midNum: ' 9219',
    botNum: '10038',
    steps: [
      '4-digit + 3-digit = 5-digit → T=9, A=1, P=0 immediately!',
      'Column 1 (T+T=E): 9+9=18 → E=8, carry C1=1.',
      'Column 2 (A+A+1=L): 1+1+1=3 → L=3.',
      'Column 3 (E+H=P): 8+H=10 → H=2. Check: 819 + 9219 = 10038.',
    ],
  },
];

export function CryptarithmeticVisualizer() {
  const [pIdx, setPIdx] = useState(0);
  const [step, setStep] = useState(0);
  const p = PUZZLES[pIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {PUZZLES.map((pz, i) => (
          <button
            key={pz.name}
            onClick={() => {
              setPIdx(i);
              setStep(0);
            }}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
              pIdx === i
                ? 'bg-indigo-600 text-white'
                : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            {pz.name}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 font-mono text-sm">
          <div className="text-[11px] font-sans font-bold uppercase text-stone-500 mb-2">
            {step >= p.steps.length ? 'Solved Numeric Sum' : 'Letter Puzzle'}
          </div>
          <div className="inline-block rounded-lg bg-white p-4 border border-stone-200 text-right tracking-widest">
            <div>{step >= p.steps.length ? p.topNum : p.top}</div>
            <div>+ {step >= p.steps.length ? p.midNum : p.mid}</div>
            <div className="border-t-2 border-stone-800 pt-1 font-bold text-indigo-700">
              {step >= p.steps.length ? p.botNum : p.bot}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between space-y-3 rounded-xl border border-stone-200 bg-white p-4">
          <div className="space-y-1.5">
            {p.steps.map((s, idx) => (
              <div
                key={idx}
                className={`rounded-md px-2.5 py-1.5 text-xs transition ${
                  idx < step
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                    : idx === step
                      ? 'bg-indigo-50 text-indigo-950 border border-indigo-200 font-semibold'
                      : 'bg-stone-50 text-stone-400'
                }`}
              >
                {idx + 1}. {s}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setStep((s) => Math.min(p.steps.length, s + 1))}
              disabled={step >= p.steps.length}
              className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40"
            >
              <StepForward className="h-3.5 w-3.5" />
              {step >= p.steps.length ? 'Solved!' : 'Next Deduction'}
            </button>
            <button
              onClick={() => setStep(0)}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs text-stone-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. BFS vs DFS vs Depth-Limited Search Interactive Animator
const ORDERS = {
  bfs: {
    name: 'BFS (Queue FIFO)',
    steps: [
      { visited: ['A'], frontier: 'Queue: [B, C]', note: 'Visit A, enqueue children B, C.' },
      { visited: ['A', 'B'], frontier: 'Queue: [C, D, E]', note: 'Pop B (front), enqueue D, E.' },
      { visited: ['A', 'B', 'C'], frontier: 'Queue: [D, E, F, G]', note: 'Pop C, enqueue F, G. Level 1 complete!' },
      { visited: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], frontier: 'Queue: []', note: 'Finish Level 2: D, E, F, G.' },
    ],
  },
  dfs: {
    name: 'DFS (Stack LIFO)',
    steps: [
      { visited: ['A'], frontier: 'Stack: [B, C]', note: 'Visit A, push children B, C.' },
      { visited: ['A', 'B'], frontier: 'Stack: [D, E, C]', note: 'Pop B (top), dive deep by pushing D, E.' },
      { visited: ['A', 'B', 'D'], frontier: 'Stack: [E, C]', note: 'Pop D (leaf) → Backtrack to E.' },
      { visited: ['A', 'B', 'D', 'E', 'C', 'F', 'G'], frontier: 'Stack: []', note: 'Visit E, then backtrack to C → F → G.' },
    ],
  },
  dls: {
    name: 'DLS (Limit L = 1)',
    steps: [
      { visited: ['A'], frontier: 'Depth 0 → Expand B, C', note: 'Start at A (depth 0).' },
      { visited: ['A', 'B'], frontier: 'Depth 1 (At Limit L=1!)', note: 'Visit B at depth 1 — STOP expanding D, E!' },
      { visited: ['A', 'B', 'C'], frontier: 'Depth 1 (Limit Reached)', note: 'Visit C at depth 1 — prevents infinite loop!' },
    ],
  },
};

const TREE_NODES = [
  { id: 'A', x: 220, y: 35 },
  { id: 'B', x: 120, y: 105 },
  { id: 'C', x: 320, y: 105 },
  { id: 'D', x: 70, y: 175 },
  { id: 'E', x: 170, y: 175 },
  { id: 'F', x: 270, y: 175 },
  { id: 'G', x: 370, y: 175 },
];

export function BfsDfsVisualizer() {
  const [algo, setAlgo] = useState<'bfs' | 'dfs' | 'dls'>('bfs');
  const [step, setStep] = useState(0);
  const data = ORDERS[algo];
  const curr = data.steps[Math.min(step, data.steps.length - 1)];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(['bfs', 'dfs', 'dls'] as const).map((k) => (
            <button
              key={k}
              onClick={() => {
                setAlgo(k);
                setStep(0);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                algo === k
                  ? 'bg-indigo-600 text-white'
                  : 'border border-stone-300 bg-white text-stone-700'
              }`}
            >
              {ORDERS[k].name}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setStep((s) => Math.min(data.steps.length - 1, s + 1))}
            disabled={step >= data.steps.length - 1}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40"
          >
            <StepForward className="h-3.5 w-3.5" />
            Step
          </button>
          <button
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
        <svg viewBox="0 0 440 205" className="mx-auto w-full max-w-md">
          {[
            ['A', 'B'],
            ['A', 'C'],
            ['B', 'D'],
            ['B', 'E'],
            ['C', 'F'],
            ['C', 'G'],
          ].map(([u, v], i) => {
            const nu = TREE_NODES.find((n) => n.id === u)!;
            const nv = TREE_NODES.find((n) => n.id === v)!;
            return (
              <line
                key={i}
                x1={nu.x}
                y1={nu.y}
                x2={nv.x}
                y2={nv.y}
                stroke="#cbd5e1"
                strokeWidth="2"
              />
            );
          })}
          {TREE_NODES.map((n) => {
            const isVisited = curr.visited.includes(n.id);
            return (
              <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
                <motion.circle
                  r="18"
                  animate={{ scale: isVisited ? 1.05 : 1 }}
                  fill={isVisited ? '#4f46e5' : '#ffffff'}
                  stroke={isVisited ? '#4f46e5' : '#94a3b8'}
                  strokeWidth="2"
                />
                <text
                  textAnchor="middle"
                  dy="4"
                  className="text-xs font-bold"
                  fill={isVisited ? '#ffffff' : '#334155'}
                >
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 text-xs">
        <div className="rounded-lg border border-stone-200 bg-white px-3 py-2 font-mono">
          <strong>{curr.frontier}</strong>
        </div>
        <div className="rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-indigo-950">
          {curr.note}
        </div>
      </div>
    </div>
  );
}

// 3. A* 8-Puzzle f(n) = g(n) + h(n) Explorer
export function AStarPuzzleVisualizer() {
  const [step, setStep] = useState(0);
  const boards = [
    { tiles: [1, 2, 3, 4, 0, 6, 7, 5, 8], g: 0, h: 2, note: 'Start: 2 tiles (5, 8) out of place → f = 0 + 2 = 2.' },
    { tiles: [1, 2, 3, 4, 5, 6, 7, 0, 8], g: 1, h: 1, note: 'Slide 5 UP (lowest f=2 vs Left/Right/Down f=4) → f = 1 + 1 = 2.' },
    { tiles: [1, 2, 3, 4, 5, 6, 7, 8, 0], g: 2, h: 0, note: 'Slide 8 LEFT → h=0, f=2 → GOAL REACHED!' },
  ];
  const curr = boards[step];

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
            Expand Best f(n)
          </button>
          <button
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <div className="flex gap-2 font-mono text-xs font-bold">
          <span className="rounded bg-stone-100 px-2 py-1">g={curr.g}</span>
          <span className="rounded bg-amber-100 px-2 py-1 text-amber-900">h={curr.h}</span>
          <span className="rounded bg-indigo-600 px-2 py-1 text-white">f={curr.g + curr.h}</span>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 rounded-xl border border-stone-200 bg-stone-50/70 p-4 sm:flex-row sm:justify-around">
        <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-stone-300 p-2 shadow-inner">
          {curr.tiles.map((t, i) => (
            <motion.div
              key={i}
              layout
              className={`flex h-12 w-12 items-center justify-center rounded-lg text-base font-bold ${
                t === 0
                  ? 'bg-stone-200/70 text-transparent'
                  : 'bg-white text-indigo-900 shadow-sm'
              }`}
            >
              {t || '_'}
            </motion.div>
          ))}
        </div>
        <div className="max-w-xs space-y-2 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-stone-800">
            <Grid3X3 className="h-4 w-4 text-indigo-600" />
            A* Cost Selection
          </div>
          <p className="text-stone-700">{curr.note}</p>
        </div>
      </div>
    </div>
  );
}

// 4. John Likes Peanuts Proof Toggle (Resolution / Forward / Backward)
export function PeanutsProofVisualizer() {
  const [mode, setMode] = useState<'fc' | 'bc' | 'res'>('fc');
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'fc', label: 'Forward Chaining' },
          { id: 'bc', label: 'Backward Chaining' },
          { id: 'res', label: 'Resolution Refutation' },
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id as typeof mode)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              mode === m.id
                ? 'bg-indigo-600 text-white'
                : 'border border-stone-300 bg-white text-stone-700'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 text-xs space-y-2">
        {mode === 'fc' && (
          <div className="space-y-1.5 font-mono">
            <div>1. Eats(Bill, Peanuts) ∧ Alive(Bill) → Food(Peanuts)</div>
            <div>2. Food(Peanuts) + ∀x(Food(x) → Likes(John, x))</div>
            <div className="font-bold text-emerald-700">3. ∴ Likes(John, Peanuts) PROVED!</div>
          </div>
        )}
        {mode === 'bc' && (
          <div className="space-y-1.5 font-mono">
            <div>Goal: Likes(John, Peanuts)?</div>
            <div> ↳ Subgoal: Food(Peanuts)?</div>
            <div> ↳ Subgoal: Eats(x, Peanuts) ∧ Alive(x)?</div>
            <div className="font-bold text-indigo-700"> ↳ Matches x = Bill → TRUE!</div>
          </div>
        )}
        {mode === 'res' && (
          <div className="space-y-1.5 font-mono">
            <div>Negate Goal: ¬Likes(John, Peanuts)</div>
            <div>Resolve with ¬Food(x) ∨ Likes(John, x) → ¬Food(Peanuts)</div>
            <div>Resolve with Eats/Alive clauses → <span className="font-bold text-rose-700">□ (Contradiction!)</span></div>
          </div>
        )}
        <div className="flex items-center gap-1 pt-1 text-[11px] text-stone-500">
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          All three methods prove the exact same conclusion using different inference directions!
        </div>
      </div>
    </div>
  );
}
