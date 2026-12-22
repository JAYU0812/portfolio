import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Droplets,
  RotateCcw,
  StepForward,
  Scissors,
  Brain,
  Code2,
  Database,
  Play,
} from 'lucide-react';

// 1. Water Jug Interactive Simulator (4L and 3L jugs, Target: (2, 0))
const WATER_PATH: { x: number; y: number; action: string }[] = [
  { x: 0, y: 0, action: 'Initial State: Both jugs empty (0, 0)' },
  { x: 0, y: 3, action: 'Rule 2: Fill 3L jug → (0, 3)' },
  { x: 3, y: 0, action: 'Rule 9: Pour all of 3L into 4L → (3, 0)' },
  { x: 3, y: 3, action: 'Rule 2: Fill 3L jug again → (3, 3)' },
  { x: 4, y: 2, action: 'Rule 7: Pour 3L into 4L until 4L is full → (4, 2)' },
  { x: 0, y: 2, action: 'Rule 5: Empty 4L jug → (0, 2)' },
  { x: 2, y: 0, action: 'Rule 9: Pour 2L from 3L into 4L → GOAL (2, 0)!' },
];

export function WaterJugVisualizer() {
  const [step, setStep] = useState(0);
  const [custom, setCustom] = useState<{ x: number; y: number } | null>(null);
  const [customMsg, setCustomMsg] = useState('');

  const state = custom ?? WATER_PATH[step];
  const isGoal = state.x === 2;

  const applyOp = (op: string) => {
    let { x, y } = state;
    let msg = '';
    if (op === 'fill4') {
      x = 4;
      msg = 'Filled 4L jug';
    } else if (op === 'fill3') {
      y = 3;
      msg = 'Filled 3L jug';
    } else if (op === 'empty4') {
      x = 0;
      msg = 'Emptied 4L jug';
    } else if (op === 'empty3') {
      y = 0;
      msg = 'Emptied 3L jug';
    } else if (op === 'pour3to4') {
      const amt = Math.min(y, 4 - x);
      x += amt;
      y -= amt;
      msg = `Poured ${amt}L from 3L → 4L`;
    } else if (op === 'pour4to3') {
      const amt = Math.min(x, 3 - y);
      x -= amt;
      y += amt;
      msg = `Poured ${amt}L from 4L → 3L`;
    }
    setCustom({ x, y });
    setCustomMsg(`${msg} → State (${x}, ${y})`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setCustom(null);
              setStep((s) => Math.min(WATER_PATH.length - 1, s + 1));
            }}
            disabled={!custom && step >= WATER_PATH.length - 1}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
          >
            <StepForward className="h-3.5 w-3.5" />
            Next Optimal Step
          </button>
          <button
            onClick={() => {
              setCustom(null);
              setStep(0);
              setCustomMsg('');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            isGoal
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-stone-100 text-stone-700'
          }`}
        >
          State: ({state.x}, {state.y}) {isGoal ? '— GOAL REACHED!' : ''}
        </span>
      </div>

      {/* Animated Glass Jugs */}
      <div className="grid gap-4 rounded-xl border border-stone-200 bg-stone-50/70 p-5 sm:grid-cols-2">
        <div className="flex items-end justify-center gap-8 py-2">
          {/* 4L Jug */}
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-40 w-24 overflow-hidden rounded-b-2xl border-2 border-t-0 border-stone-400 bg-white shadow-inner">
              {/* Target 2L marker */}
              <div
                className="absolute inset-x-0 border-t-2 border-dashed border-emerald-500 z-10"
                style={{ bottom: '50%' }}
              >
                <span className="bg-emerald-50 px-1 text-[9px] font-bold text-emerald-700">
                  2L Goal
                </span>
              </div>
              <motion.div
                animate={{ height: `${(state.x / 4) * 100}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 16 }}
                className="absolute inset-x-0 bottom-0 bg-sky-400/80"
              />
            </div>
            <div className="text-center">
              <div className="text-xs font-bold text-stone-800">4L Jug</div>
              <div className="font-mono text-xs text-sky-700">{state.x} / 4 Liters</div>
            </div>
          </div>

          {/* 3L Jug */}
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-32 w-20 overflow-hidden rounded-b-2xl border-2 border-t-0 border-stone-400 bg-white shadow-inner">
              <motion.div
                animate={{ height: `${(state.y / 3) * 100}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 16 }}
                className="absolute inset-x-0 bottom-0 bg-indigo-400/80"
              />
            </div>
            <div className="text-center">
              <div className="text-xs font-bold text-stone-800">3L Jug</div>
              <div className="font-mono text-xs text-indigo-700">{state.y} / 3 Liters</div>
            </div>
          </div>
        </div>

        {/* Manual Sandbox Controls */}
        <div className="flex flex-col justify-between space-y-3">
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-stone-700">
              <Droplets className="h-3.5 w-3.5 text-sky-600" />
              Try Production Rules Yourself:
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => applyOp('fill4')}
                className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium hover:bg-sky-50"
              >
                Fill 4L
              </button>
              <button
                onClick={() => applyOp('fill3')}
                className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium hover:bg-sky-50"
              >
                Fill 3L
              </button>
              <button
                onClick={() => applyOp('pour3to4')}
                className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium hover:bg-indigo-50"
              >
                Pour 3L → 4L
              </button>
              <button
                onClick={() => applyOp('pour4to3')}
                className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium hover:bg-indigo-50"
              >
                Pour 4L → 3L
              </button>
              <button
                onClick={() => applyOp('empty4')}
                className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium hover:bg-rose-50"
              >
                Empty 4L
              </button>
              <button
                onClick={() => applyOp('empty3')}
                className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium hover:bg-rose-50"
              >
                Empty 3L
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs text-indigo-950">
            {custom ? customMsg : WATER_PATH[step].action}
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. Plateau + Declarative vs Procedural + A* Admissibility (Unit 1 Q2)
export function PlateauKnowledgeVisualizer() {
  const [tab, setTab] = useState<'plateau' | 'knowledge' | 'admissible'>('plateau');
  const [jumped, setJumped] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('plateau')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            tab === 'plateau'
              ? 'bg-indigo-600 text-white'
              : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          1. Plateau Problem
        </button>
        <button
          onClick={() => setTab('knowledge')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            tab === 'knowledge'
              ? 'bg-indigo-600 text-white'
              : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          2. Declarative vs Procedural
        </button>
        <button
          onClick={() => setTab('admissible')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            tab === 'admissible'
              ? 'bg-emerald-600 text-white'
              : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          3. A* Admissibility
        </button>
      </div>

      {tab === 'plateau' && (
        <div className="space-y-3 rounded-xl border border-stone-200 bg-stone-50/70 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-700">
              {jumped
                ? 'Big Random Jump escaped the flat Plateau onto the rising slope!'
                : 'Stuck on flat Plateau: all neighbors have h = 50 (zero gradient).'}
            </span>
            <button
              onClick={() => setJumped((j) => !j)}
              className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-700"
            >
              {jumped ? 'Reset to Plateau' : 'Take Big Jump'}
            </button>
          </div>
          <svg viewBox="0 0 460 160" className="mx-auto w-full max-w-lg">
            <path
              d="M 20 130 L 90 80 L 250 80 Q 320 78, 390 25 L 435 55"
              fill="none"
              stroke="#64748b"
              strokeWidth="3"
            />
            <text x="170" y="68" textAnchor="middle" className="text-[11px] font-bold" fill="#b45309">
              FLAT PLATEAU (h = 50)
            </text>
            <text x="390" y="16" textAnchor="middle" className="text-[11px] font-bold" fill="#059669">
              Global Peak
            </text>
            <motion.circle
              animate={{ cx: jumped ? 360 : 165, cy: jumped ? 45 : 80 }}
              transition={{ type: 'spring', stiffness: 120, damping: 14 }}
              r="9"
              fill={jumped ? '#059669' : '#d97706'}
              stroke="#ffffff"
              strokeWidth="2.5"
            />
          </svg>
        </div>
      )}
      {tab === 'knowledge' && (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-900">
              <Database className="h-4 w-4 text-indigo-600" />
              Declarative ("Know WHAT")
            </div>
            <pre className="rounded-lg bg-white p-2.5 font-mono text-[11px] text-stone-800 border border-indigo-100">
              {`bird(tweety).\ncan_fly(X) :- bird(X).`}
            </pre>
            <p className="text-xs text-stone-700">
              Stores facts &amp; rules separately from control. Easy to read and update, slower execution.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
              <Code2 className="h-4 w-4 text-emerald-600" />
              Procedural ("Know HOW")
            </div>
            <pre className="rounded-lg bg-white p-2.5 font-mono text-[11px] text-stone-800 border border-emerald-100">
              {`function canFly(animal) {\n  if (animal === 'bird') return true;\n}`}
            </pre>
            <p className="text-xs text-stone-700">
              Encodes exact step-by-step instructions. Fast execution, harder to modify or inspect.
            </p>
          </div>
        </div>
      )}
      {tab === 'admissible' && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-xs space-y-2">
          <div className="font-bold text-emerald-950">
            Admissibility Rule: h(n) ≤ h*(n) (Never Overestimate!)
          </div>
          <p className="text-stone-700">
            An algorithm is <strong>admissible</strong> if it is guaranteed to find an optimal (lowest-cost) path whenever one exists.
            A* is admissible when its heuristic <code>h(n)</code> never overestimates the true remaining cost <code>h*(n)</code> (e.g., straight-line distance ≤ actual road distance).
          </p>
        </div>
      )}
    </div>
  );
}

// 3. Alpha-Beta Pruning Interactive Tree
export function AlphaBetaVisualizer() {
  const [step, setStep] = useState(0);

  const trace = [
    'Start at Root A (MAX) with α = -∞, β = +∞.',
    'Visit B (MIN) → Leaf 3, Leaf 5 → B = min(3, 5) = 3. Root A updates α = 3.',
    'Visit C (MIN) → First Leaf = 2 → C updates β = 2. Now α(3) ≥ β(2)!',
    'PRUNED! Remaining child (9) under C is cut off (✂) because MAX already has 3 from B.',
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStep((s) => Math.min(3, s + 1))}
            disabled={step >= 3}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
          >
            <StepForward className="h-3.5 w-3.5" />
            Next Step
          </button>
          <button
            onClick={() => setStep(3)}
            disabled={step === 3}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-40"
          >
            <Play className="h-3.5 w-3.5" />
            Show Pruning
          </button>
          <button
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
          Step {step} / 3
        </span>
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
        <svg viewBox="0 0 520 250" className="mx-auto w-full max-w-lg overflow-visible">
          {/* Edges */}
          <line x1="260" y1="40" x2="140" y2="120" stroke={step >= 1 ? '#4f46e5' : '#cbd5e1'} strokeWidth="2.5" />
          <line x1="260" y1="40" x2="380" y2="120" stroke={step >= 2 ? '#4f46e5' : '#cbd5e1'} strokeWidth="2.5" />
          <line x1="140" y1="120" x2="80" y2="205" stroke={step >= 1 ? '#059669' : '#cbd5e1'} strokeWidth="2.5" />
          <line x1="140" y1="120" x2="200" y2="205" stroke={step >= 1 ? '#94a3b8' : '#cbd5e1'} strokeWidth="2" />
          <line x1="380" y1="120" x2="320" y2="205" stroke={step >= 2 ? '#059669' : '#cbd5e1'} strokeWidth="2.5" />

          {/* Pruned Edge */}
          <line
            x1="380"
            y1="120"
            x2="440"
            y2="205"
            stroke={step >= 3 ? '#e11d48' : '#cbd5e1'}
            strokeWidth="2"
            strokeDasharray={step >= 3 ? '5 4' : undefined}
          />
          {step >= 3 && (
            <g transform="translate(415, 160)">
              <rect x="-26" y="-11" width="52" height="22" rx="6" fill="#ffe4e6" stroke="#e11d48" />
              <text textAnchor="middle" dy="4" className="text-[10px] font-bold" fill="#be123c">
                PRUNED
              </text>
            </g>
          )}

          {/* Root A */}
          <g transform="translate(260, 40)">
            <circle r="24" fill={step >= 1 ? '#4f46e5' : '#fff'} stroke="#4f46e5" strokeWidth="2.5" />
            <text textAnchor="middle" dy="4" className="text-sm font-bold" fill={step >= 1 ? '#fff' : '#312e81'}>
              {step >= 2 ? 'A: 3' : 'A'}
            </text>
            <text x="34" y="-2" className="text-[10px] font-mono font-bold" fill="#4f46e5">
              α={step >= 1 ? '3' : '-∞'}, β=+∞
            </text>
          </g>

          {/* Node B */}
          <g transform="translate(140, 120)">
            <rect x="-24" y="-20" width="48" height="40" rx="8" fill={step >= 1 ? '#059669' : '#fff'} stroke="#059669" strokeWidth="2.5" />
            <text textAnchor="middle" dy="4" className="text-sm font-bold" fill={step >= 1 ? '#fff' : '#065f46'}>
              {step >= 1 ? 'B: 3' : 'B'}
            </text>
          </g>

          {/* Node C */}
          <g transform="translate(380, 120)">
            <rect x="-24" y="-20" width="48" height="40" rx="8" fill={step >= 2 ? '#d97706' : '#fff'} stroke="#d97706" strokeWidth="2.5" />
            <text textAnchor="middle" dy="4" className="text-sm font-bold" fill={step >= 2 ? '#fff' : '#78350f'}>
              {step >= 2 ? 'C≤2' : 'C'}
            </text>
            {step >= 2 && (
              <text x="32" y="4" className="text-[10px] font-mono font-bold" fill="#be123c">
                α(3)≥β(2)!
              </text>
            )}
          </g>

          {/* Leaves */}
          {[
            { x: 80, val: 3, pruned: false },
            { x: 200, val: 5, pruned: false },
            { x: 320, val: 2, pruned: false },
            { x: 440, val: 9, pruned: step >= 3 },
          ].map((l, i) => (
            <g key={i} transform={`translate(${l.x}, 205)`} opacity={l.pruned ? 0.35 : 1}>
              <rect
                x="-20"
                y="-16"
                width="40"
                height="32"
                rx="6"
                fill={l.pruned ? '#ffe4e6' : '#fff'}
                stroke={l.pruned ? '#e11d48' : '#94a3b8'}
                strokeWidth="2"
              />
              <text textAnchor="middle" dy="5" className="text-sm font-bold" fill="#334155">
                {l.val}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50/70 px-3.5 py-2.5 text-xs text-rose-950">
        <Scissors className="h-4 w-4 shrink-0 text-rose-600" />
        <span>{trace[step]}</span>
      </div>
    </div>
  );
}

// 4. AI Task Domains Explorer
const DOMAINS = [
  {
    name: 'Mundane Tasks',
    color: 'indigo',
    examples: ['Vision & Object Recognition', 'Speech & Natural Language', 'Commonsense Reasoning', 'Robotics & Locomotion'],
    note: 'Paradoxically the HARDEST for AI because humans do them subconsciously!',
  },
  {
    name: 'Formal Tasks',
    color: 'emerald',
    examples: ['Games (Chess, Checkers, Go)', 'Logic & Theorem Proving', 'Geometry & Calculus', 'Symbolic Integration'],
    note: 'Clear rules and clean math states make these easier to formalize.',
  },
  {
    name: 'Expert Tasks',
    color: 'amber',
    examples: ['Medical Diagnosis (MYCIN)', 'Engineering Design', 'Financial & Fraud Analysis', 'Scientific Discovery'],
    note: 'Requires specialized domain knowledge from human experts.',
  },
];

export function DomainsVisualizer() {
  const [idx, setIdx] = useState(0);
  const current = DOMAINS[idx];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {DOMAINS.map((d, i) => (
          <button
            key={d.name}
            onClick={() => setIdx(i)}
            className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
              idx === i
                ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            {d.name}
          </button>
        ))}
      </div>

      <motion.div
        key={current.name}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 space-y-3"
      >
        <div className="flex items-center gap-2 text-sm font-bold text-stone-900">
          <Brain className="h-4 w-4 text-indigo-600" />
          {current.name}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {current.examples.map((ex) => (
            <div key={ex} className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-800">
              {ex}
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-950">
          <strong>Key Insight:</strong> {current.note}
        </div>
      </motion.div>
    </div>
  );
}
