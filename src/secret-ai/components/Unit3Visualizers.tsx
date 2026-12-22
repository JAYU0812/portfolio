import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { StepForward, RotateCcw, Grid3X3, Sparkles, Play, Pause } from 'lucide-react';

// 1. Animated Column-by-Column Cryptarithmetic Explorer (All 4 Exam Puzzles)
interface CryptStep {
  activeCol: number | null; // 0-based index from left
  carries: number[]; // carry into each column
  known: Record<string, number>;
  explain: string;
}

interface CryptPuzzle {
  name: string;
  top: string[];
  mid: string[];
  bot: string[];
  letters: string[];
  steps: CryptStep[];
}

const PUZZLES: CryptPuzzle[] = [
  {
    name: 'DONALD + GERALD = ROBERT',
    top: ['D', 'O', 'N', 'A', 'L', 'D'],
    mid: ['G', 'E', 'R', 'A', 'L', 'D'],
    bot: ['R', 'O', 'B', 'E', 'R', 'T'],
    letters: ['D', 'T', 'E', 'A', 'L', 'R', 'N', 'B', 'O', 'G'],
    steps: [
      {
        activeCol: null,
        carries: [0, 0, 0, 0, 0, 0],
        known: {},
        explain: 'Goal: Replace each letter with a unique digit (0–9). We start from the rightmost column!',
      },
      {
        activeCol: 5,
        carries: [0, 0, 0, 0, 1, 0],
        known: { D: 5, T: 0 },
        explain: 'Rightmost column (D + D = T): With D = 5, 5 + 5 = 10 → T = 0 and carry +1 goes left!',
      },
      {
        activeCol: 1,
        carries: [1, 1, 0, 0, 1, 0],
        known: { D: 5, T: 0, E: 9 },
        explain: '2nd column (O + E + 1 = O + 10): For O to stay O, E must be 9 (with carry +1)!',
      },
      {
        activeCol: 3,
        carries: [1, 1, 0, 1, 1, 0],
        known: { D: 5, T: 0, E: 9, A: 4, L: 8, R: 7 },
        explain: 'A + A + 1 = 9 → A = 4! And L + L + 1 = R (odd) → L = 8, R = 7 (carry +1).',
      },
      {
        activeCol: 1,
        carries: [1, 1, 0, 1, 1, 0],
        known: { D: 5, T: 0, E: 9, A: 4, L: 8, R: 7, N: 6, B: 3, O: 2, G: 1 },
        explain: 'N + 7 = 10 + B → N = 6, B = 3. Leftmost 5 + G + 1 = 7 → G = 1, O = 2. Done: 526485 + 197485 = 723970!',
      },
    ],
  },
  {
    name: 'SEND + MORE = MONEY (Handwritten)',
    top: [' ', 'S', 'E', 'N', 'D'],
    mid: [' ', 'M', 'O', 'R', 'E'],
    bot: ['M', 'O', 'N', 'E', 'Y'],
    letters: ['M', 'O', 'S', 'E', 'N', 'R', 'D', 'Y'],
    steps: [
      {
        activeCol: null,
        carries: [0, 0, 0, 0, 0],
        known: {},
        explain: 'Classic handwritten example! Notice 4-digit + 4-digit = 5-digit MONEY.',
      },
      {
        activeCol: 0,
        carries: [1, 0, 0, 0, 0],
        known: { M: 1 },
        explain: 'C4 = 1 carry-out from S + M → M MUST be 1!',
      },
      {
        activeCol: 1,
        carries: [1, 0, 0, 0, 0],
        known: { M: 1, O: 0, S: 9 },
        explain: 'C3 + S + 1 = O (+10): S must be 8 or 9; since M=1 is taken, S=9 and O=0 (C3=0)!',
      },
      {
        activeCol: 2,
        carries: [1, 0, 1, 0, 0],
        known: { M: 1, O: 0, S: 9, E: 5, N: 6, R: 8 },
        explain: 'E + 0 = N (needs C2=1) → N = E + 1. Then N + R = E + 10 → R = 8 (with C1=1), E = 5, N = 6!',
      },
      {
        activeCol: 4,
        carries: [1, 0, 1, 1, 0],
        known: { M: 1, O: 0, S: 9, E: 5, N: 6, R: 8, D: 7, Y: 2 },
        explain: 'Units D + E(5) = 10 + Y (C1=1) → D = 7, Y = 2! Verified: 9567 + 1085 = 10652.',
      },
    ],
  },
  {
    name: 'CROSS + ROADS = DANGER',
    top: [' ', 'C', 'R', 'O', 'S', 'S'],
    mid: [' ', 'R', 'O', 'A', 'D', 'S'],
    bot: ['D', 'A', 'N', 'G', 'E', 'R'],
    letters: ['D', 'S', 'R', 'E', 'O', 'A', 'G', 'N', 'C'],
    steps: [
      {
        activeCol: null,
        carries: [0, 0, 0, 0, 0, 0],
        known: {},
        explain: '5-digit + 5-digit = 6-digit number! Watch how the extra digit immediately gives us D.',
      },
      {
        activeCol: 0,
        carries: [1, 0, 0, 0, 0, 0],
        known: { D: 1 },
        explain: 'Extra leftmost digit D comes from carry-out of C + R → D MUST be 1!',
      },
      {
        activeCol: 5,
        carries: [1, 0, 0, 0, 0, 0],
        known: { D: 1, S: 3, R: 6, E: 4 },
        explain: 'Units (S + S = R) & Tens (S + 1 = E): Trying S = 3 gives R = 6 and E = 4!',
      },
      {
        activeCol: 3,
        carries: [1, 0, 0, 0, 0, 0],
        known: { D: 1, S: 3, R: 6, E: 4, O: 2, A: 5, G: 7, N: 8 },
        explain: 'O + A = G and 6 + O = N: Choosing O = 2, A = 5 gives G = 7 and N = 8.',
      },
      {
        activeCol: 1,
        carries: [1, 0, 0, 0, 0, 0],
        known: { D: 1, S: 3, R: 6, E: 4, O: 2, A: 5, G: 7, N: 8, C: 9 },
        explain: 'Left column C + 6 = 15 → C = 9! Verified: 96233 + 62513 = 158746.',
      },
    ],
  },
  {
    name: 'BASE + BALL = GAMES',
    top: [' ', 'B', 'A', 'S', 'E'],
    mid: [' ', 'B', 'A', 'L', 'L'],
    bot: ['G', 'A', 'M', 'E', 'S'],
    letters: ['G', 'B', 'A', 'L', 'E', 'S', 'M'],
    steps: [
      {
        activeCol: null,
        carries: [0, 0, 0, 0, 0],
        known: {},
        explain: '4-digit + 4-digit = 5-digit sum. Let’s unlock each letter column-by-column!',
      },
      {
        activeCol: 0,
        carries: [1, 0, 0, 0, 0],
        known: { G: 1 },
        explain: '5th digit G is a carry-out from B + B → G MUST be 1!',
      },
      {
        activeCol: 1,
        carries: [1, 0, 0, 0, 0],
        known: { G: 1, B: 7, A: 4 },
        explain: 'B + B = 10 + A: Choosing B = 7 gives 7 + 7 = 14 → A = 4!',
      },
      {
        activeCol: 3,
        carries: [1, 0, 1, 0, 0],
        known: { G: 1, B: 7, A: 4, L: 5, E: 3, S: 8 },
        explain: 'E + L = S and S + L = 10 + E → 2L = 10 → L = 5! Then E = 3, S = 8 (carry +1).',
      },
      {
        activeCol: 2,
        carries: [1, 0, 1, 0, 0],
        known: { G: 1, B: 7, A: 4, L: 5, E: 3, S: 8, M: 9 },
        explain: 'Hundreds column: A(4) + A(4) + carry(1) = 9 → M = 9! Verified: 7483 + 7455 = 14938.',
      },
    ],
  },
  {
    name: 'EAT + THAT = APPLE',
    top: [' ', ' ', 'E', 'A', 'T'],
    mid: [' ', 'T', 'H', 'A', 'T'],
    bot: ['A', 'P', 'P', 'L', 'E'],
    letters: ['T', 'A', 'P', 'E', 'L', 'H'],
    steps: [
      {
        activeCol: null,
        carries: [0, 0, 0, 0, 0],
        known: {},
        explain: '3-digit + 4-digit = 5-digit! Look at the leftmost digits A and P.',
      },
      {
        activeCol: 1,
        carries: [1, 1, 0, 0, 0],
        known: { T: 9, A: 1, P: 0 },
        explain: 'Only 9 + carry(1) = 10 can jump from 4 digits to 5 digits → T = 9, A = 1, P = 0!',
      },
      {
        activeCol: 4,
        carries: [1, 1, 0, 1, 0],
        known: { T: 9, A: 1, P: 0, E: 8 },
        explain: 'Units column: T(9) + T(9) = 18 → E = 8 with carry +1!',
      },
      {
        activeCol: 3,
        carries: [1, 1, 0, 1, 0],
        known: { T: 9, A: 1, P: 0, E: 8, L: 3 },
        explain: 'Tens column: A(1) + A(1) + carry(1) = 3 → L = 3!',
      },
      {
        activeCol: 2,
        carries: [1, 1, 0, 1, 0],
        known: { T: 9, A: 1, P: 0, E: 8, L: 3, H: 2 },
        explain: 'Hundreds column: E(8) + H = 10 (P=0, carry 1) → H = 2! Verified: 819 + 9219 = 10038.',
      },
    ],
  },
];

export function CryptarithmeticVisualizer() {
  const [pIdx, setPIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const p = PUZZLES[pIdx];
  const curr = p.steps[Math.min(step, p.steps.length - 1)];

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setStep((s) => {
        if (s >= p.steps.length - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 1500);
    return () => clearInterval(t);
  }, [playing, p.steps.length]);

  const renderCell = (ch: string, colIdx: number, isBot = false) => {
    if (ch === ' ') return <div className="h-11 w-10 sm:w-11" />;
    const val = curr.known[ch];
    const isSolved = val !== undefined;
    const isActive = curr.activeCol === colIdx;

    return (
      <motion.div
        key={`${ch}-${isSolved ? val : 'u'}`}
        initial={{ scale: isSolved ? 0.85 : 1 }}
        animate={{ scale: 1 }}
        className={`flex h-11 w-10 flex-col items-center justify-center rounded-lg border text-xs font-mono transition sm:w-11 ${
          isActive
            ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-300'
            : isSolved
              ? isBot
                ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                : 'border-emerald-300 bg-white text-emerald-800'
              : 'border-stone-200 bg-white text-stone-700'
        }`}
      >
        <span className="text-[10px] font-semibold text-stone-400">{ch}</span>
        <span className={`text-sm font-bold ${isSolved ? 'text-indigo-700' : 'text-stone-400'}`}>
          {isSolved ? val : '?'}
        </span>
      </motion.div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {PUZZLES.map((pz, i) => (
          <button
            key={pz.name}
            onClick={() => {
              setPlaying(false);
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

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              if (step >= p.steps.length - 1) setStep(0);
              setPlaying((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause' : 'Play Animation'}
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setStep((s) => Math.min(p.steps.length - 1, s + 1));
            }}
            disabled={step >= p.steps.length - 1}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-40"
          >
            <StepForward className="h-3.5 w-3.5" />
            Next Step
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setStep(0);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-700 hover:bg-stone-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-700">
          Step {step} / {p.steps.length - 1}
        </span>
      </div>

      {/* Columnar Grid + Live Letter Mapping */}
      <div className="grid gap-4 rounded-xl border border-stone-200 bg-stone-50/70 p-4 lg:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-xl border border-stone-200 bg-white p-4 lg:col-span-7">
          {/* Carry Row (C5..C1 style from Handwritten Notes) */}
          <div className="mb-1 flex items-center gap-1.5 pl-6">
            {curr.carries.map((c, idx) => {
              const carryName = `C${curr.carries.length - 1 - idx}`;
              return (
                <div key={idx} className="flex h-6 w-10 items-center justify-center sm:w-11">
                  {c > 0 ? (
                    <motion.span
                      initial={{ y: 4, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-900"
                    >
                      {carryName}={c}
                    </motion.span>
                  ) : (
                    <span className="font-mono text-[9px] text-stone-300">{carryName}</span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Top Word */}
          <div className="flex items-center gap-1.5 pl-6">
            {p.top.map((ch, idx) => (
              <div key={idx}>{renderCell(ch, idx)}</div>
            ))}
          </div>

          {/* Middle Word */}
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className="w-4 text-center font-mono text-base font-bold text-stone-500">+</span>
            {p.mid.map((ch, idx) => (
              <div key={idx}>{renderCell(ch, idx)}</div>
            ))}
          </div>

          {/* Sum Line */}
          <div className="mt-2 w-full max-w-[320px] border-t-2 border-stone-800 pt-2 flex items-center justify-center gap-1.5 pl-6">
            {p.bot.map((ch, idx) => (
              <div key={idx}>{renderCell(ch, idx, true)}</div>
            ))}
          </div>
        </div>

        {/* Live Mapping Chips + Explanation */}
        <div className="flex flex-col justify-between space-y-3 lg:col-span-5">
          <div>
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-stone-500">
              Discovered Digits
            </div>
            <div className="flex flex-wrap gap-1.5">
              {p.letters.map((lt) => {
                const val = curr.known[lt];
                const solved = val !== undefined;
                return (
                  <span
                    key={lt}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-bold transition ${
                      solved
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-stone-200 bg-white text-stone-400'
                    }`}
                  >
                    {lt}={solved ? val : '?'}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-xs leading-relaxed text-indigo-950">
            <span className="font-bold">Why? </span>
            {curr.explain}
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

// 4. John Likes Peanuts Animated Proof Stepper (Resolution / Forward / Backward)
const PEANUTS_STEPS = {
  fc: [
    'Start with known facts: Eats(Bill, Peanuts) and Alive(Bill).',
    'Rule 4 (Eats ∧ Alive → Food) fires → derives Food(Peanuts)!',
    'Rule 1 (Food(x) → Likes(John, x)) fires with x = Peanuts → PROVED: Likes(John, Peanuts)!',
  ],
  bc: [
    'Start from Goal: Need to prove Likes(John, Peanuts).',
    'Match Rule 1 (Food(Peanuts) → Likes(John, Peanuts)) → New Subgoal: Food(Peanuts).',
    'Match Rule 4 (Eats(x, Peanuts) ∧ Alive(x) → Food(Peanuts)) → Matches Bill! PROVED!',
  ],
  res: [
    'Negate the Goal: Assume ¬Likes(John, Peanuts).',
    'Resolve ¬Likes(John, Peanuts) with (¬Food(x) ∨ Likes(John, x)) → gives ¬Food(Peanuts).',
    'Resolve ¬Food(Peanuts) with (¬Eats(x,y) ∨ ¬Alive(x) ∨ Food(y)) + Bill facts → Empty Clause □ (Contradiction)!',
  ],
};

export function PeanutsProofVisualizer() {
  const [mode, setMode] = useState<'fc' | 'bc' | 'res'>('fc');
  const [step, setStep] = useState(0);
  const steps = PEANUTS_STEPS[mode];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'fc', label: 'Forward Chaining' },
            { id: 'bc', label: 'Backward Chaining' },
            { id: 'res', label: 'Resolution Refutation' },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setMode(m.id as typeof mode);
                setStep(0);
              }}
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
        <div className="flex gap-2">
          <button
            onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
            disabled={step >= steps.length - 1}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40"
          >
            <StepForward className="h-3.5 w-3.5" />
            Next Step
          </button>
          <button
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="space-y-2 rounded-xl border border-stone-200 bg-stone-50/70 p-4">
        {steps.map((s, i) => (
          <motion.div
            key={`${mode}-${i}`}
            animate={{ opacity: i <= step ? 1 : 0.35 }}
            className={`rounded-lg border px-3 py-2 font-mono text-xs ${
              i === step
                ? 'border-indigo-400 bg-indigo-50 text-indigo-950 font-bold'
                : i < step
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : 'border-stone-200 bg-white text-stone-500'
            }`}
          >
            Step {i + 1}: {s}
          </motion.div>
        ))}
        <div className="flex items-center gap-1 pt-1 text-[11px] text-stone-500">
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          All three methods prove "John likes peanuts" using different inference directions!
        </div>
      </div>
    </div>
  );
}
