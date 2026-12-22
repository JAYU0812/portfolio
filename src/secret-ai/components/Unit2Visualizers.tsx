import { useState } from 'react';
import { motion } from 'framer-motion';
import { StepForward, RotateCcw, Layers, CheckCircle2 } from 'lucide-react';

// 1. Unit 2 Q1: Non-Optimal Minimax + AND-OR Graph + Semantic Net (Sita-Hanuman)
export function AndOrVisualizer() {
  const [tab, setTab] = useState<'andor' | 'nonopt' | 'hanuman'>('andor');
  const [mode, setMode] = useState<'or' | 'and'>('and');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('andor')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            tab === 'andor' ? 'bg-indigo-600 text-white' : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          1. AND-OR Graph
        </button>
        <button
          onClick={() => setTab('nonopt')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            tab === 'nonopt' ? 'bg-rose-600 text-white' : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          2. Non-Optimal Opponent (Fig 10.1)
        </button>
        <button
          onClick={() => setTab('hanuman')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            tab === 'hanuman' ? 'bg-emerald-600 text-white' : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          3. Semantic Net (Sita → Hanuman)
        </button>
      </div>

      {tab === 'andor' && (
        <div className="space-y-3">
          <div className="flex gap-2">
            <button
              onClick={() => setMode('and')}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                mode === 'and' ? 'bg-indigo-600 text-white' : 'border border-stone-300 bg-white text-stone-700'
              }`}
            >
              AND Branch (Solve BOTH)
            </button>
            <button
              onClick={() => setMode('or')}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                mode === 'or' ? 'bg-emerald-600 text-white' : 'border border-stone-300 bg-white text-stone-700'
              }`}
            >
              OR Branch (Pick Cheapest 1)
            </button>
          </div>
          <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
            <svg viewBox="0 0 460 190" className="mx-auto w-full max-w-md">
              <line x1="230" y1="35" x2="120" y2="125" stroke={mode === 'or' ? '#059669' : '#4f46e5'} strokeWidth="2.5" />
              <line x1="230" y1="35" x2="340" y2="125" stroke={mode === 'and' ? '#4f46e5' : '#cbd5e1'} strokeWidth="2.5" />
              {mode === 'and' && (
                <path d="M 180 76 Q 230 96 280 76" fill="none" stroke="#4f46e5" strokeWidth="3" />
              )}
              <g transform="translate(230, 35)">
                <rect x="-52" y="-18" width="104" height="36" rx="8" fill="#fff" stroke="#334155" strokeWidth="2" />
                <text textAnchor="middle" dy="4" className="text-xs font-bold" fill="#0f172a">
                  {mode === 'and' ? 'Goal (Cost = 9)' : 'Goal (Cost = 4)'}
                </text>
              </g>
              <g transform="translate(120, 135)">
                <rect x="-48" y="-18" width="96" height="36" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
                <text textAnchor="middle" dy="4" className="text-xs font-bold" fill="#065f46">
                  Subgoal A (4)
                </text>
              </g>
              <g transform="translate(340, 135)">
                <rect
                  x="-48"
                  y="-18"
                  width="96"
                  height="36"
                  rx="8"
                  fill={mode === 'and' ? '#eef2ff' : '#f8fafc'}
                  stroke={mode === 'and' ? '#4f46e5' : '#94a3b8'}
                  strokeWidth="2"
                />
                <text textAnchor="middle" dy="4" className="text-xs font-bold" fill="#1e1b4b">
                  Subgoal B (5)
                </text>
              </g>
            </svg>
            <p className="mt-2 text-center text-xs text-stone-700">
              {mode === 'and'
                ? 'Curved AND arc means BOTH Subgoal A and Subgoal B must be solved → Total Cost = 4 + 5 = 9.'
                : 'No arc means OR choice → pick minimum branch min(4, 5) = 4.'}
            </p>
          </div>
        </div>
      )}

      {tab === 'nonopt' && (
        <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4 text-xs space-y-2">
          <div className="font-bold text-rose-950">College Notes Example (Fig. 10.1): Node B → E(9), F(-6), G(0)</div>
          <p className="text-stone-700">
            Minimax assumes MIN always picks the worst for us: <code>min(9, -6, 0) = -6</code>. So MAX avoids B.
            <strong> Catch:</strong> If a beginner opponent blunders and picks <code>E = +9</code>, Minimax missed a huge +9 win!
          </p>
        </div>
      )}

      {tab === 'hanuman' && (
        <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
          <svg viewBox="0 0 460 150" className="mx-auto w-full max-w-md">
            <defs>
              <marker id="arr-sh" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L7,3 z" fill="#4f46e5" />
              </marker>
            </defs>
            <line x1="230" y1="45" x2="90" y2="110" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#arr-sh)" />
            <line x1="230" y1="45" x2="230" y2="110" stroke="#059669" strokeWidth="2" markerEnd="url(#arr-sh)" />
            <line x1="230" y1="45" x2="370" y2="110" stroke="#d97706" strokeWidth="2" markerEnd="url(#arr-sh)" />
            <text x="145" y="72" className="text-[11px] font-bold" fill="#4f46e5">agent</text>
            <text x="236" y="82" className="text-[11px] font-bold" fill="#059669">object</text>
            <text x="310" y="72" className="text-[11px] font-bold" fill="#d97706">recipient</text>
            <rect x="190" y="14" width="80" height="30" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
            <text x="230" y="33" textAnchor="middle" className="text-xs font-bold" fill="#1e1b4b">GAVE</text>
            <rect x="45" y="112" width="80" height="28" rx="8" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
            <text x="85" y="130" textAnchor="middle" className="text-xs font-bold">Sita</text>
            <rect x="175" y="112" width="110" height="28" rx="8" fill="#fff" stroke="#059669" strokeWidth="2" />
            <text x="230" y="130" textAnchor="middle" className="text-xs font-bold">Pearl Garland</text>
            <rect x="330" y="112" width="85" height="28" rx="8" fill="#fff" stroke="#d97706" strokeWidth="2" />
            <text x="372" y="130" textAnchor="middle" className="text-xs font-bold">Hanuman</text>
          </svg>
        </div>
      )}
    </div>
  );
}

// 2. Goal Stack Planning Interactive Trace
const GSP_STEPS = [
  { stack: ['ON(A,B)'], blocks: 'A, B on Table', note: 'Push Goal ON(A,B) onto the empty stack.' },
  { stack: ['STACK(A,B)', 'HOLDING(A)', 'CLEAR(B)', 'ON(A,B)'], blocks: 'A, B on Table', note: 'ON(A,B) is false → Push operator STACK(A,B) + its preconditions.' },
  { stack: ['STACK(A,B)', 'HOLDING(A)', 'ON(A,B)'], blocks: 'A, B on Table', note: 'CLEAR(B) is already TRUE → Pop CLEAR(B).' },
  { stack: ['STACK(A,B)', 'PICKUP(A)', 'ONTABLE(A)', 'CLEAR(A)', 'ARMEMPTY', 'ON(A,B)'], blocks: 'A, B on Table', note: 'HOLDING(A) is false → Push PICKUP(A) + preconditions.' },
  { stack: ['STACK(A,B)', 'ON(A,B)'], blocks: 'Arm holding A; B on Table', note: 'Preconditions true → Execute PICKUP(A)!' },
  { stack: [], blocks: 'A stacked on B! Plan: [PICKUP(A), STACK(A,B)]', note: 'Execute STACK(A,B) → ON(A,B) satisfied & popped → DONE!' },
];

export function GoalStackVisualizer() {
  const [step, setStep] = useState(0);
  const curr = GSP_STEPS[step];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setStep((s) => Math.min(GSP_STEPS.length - 1, s + 1))}
            disabled={step >= GSP_STEPS.length - 1}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
          >
            <StepForward className="h-3.5 w-3.5" />
            Next Stack Step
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
          Step {step + 1} / {GSP_STEPS.length}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase text-stone-600">
            <Layers className="h-3.5 w-3.5 text-indigo-600" />
            Goal Stack (Top → Bottom)
          </div>
          <div className="flex min-h-[150px] flex-col justify-end gap-1.5 rounded-lg border border-stone-200 bg-white p-3">
            {curr.stack.length === 0 ? (
              <div className="flex items-center justify-center gap-1.5 py-8 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Stack Empty — Goal Achieved!
              </div>
            ) : (
              curr.stack.map((item, i) => (
                <motion.div
                  key={`${step}-${i}-${item}`}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold ${
                    i === 0
                      ? 'bg-indigo-600 text-white'
                      : 'bg-stone-100 text-stone-800'
                  }`}
                >
                  {i === 0 ? `TOP → ${item}` : item}
                </motion.div>
              ))
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4 space-y-3">
          <div>
            <div className="text-xs font-bold uppercase text-stone-500">World State</div>
            <div className="mt-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 border border-emerald-200">
              {curr.blocks}
            </div>
          </div>
          <div className="rounded-lg bg-amber-50 px-3 py-2.5 text-xs text-amber-950 border border-amber-200">
            {curr.note}
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. Abduction / Prolog Chaining / Uncertainty Switcher
export function Reasoning3Visualizer() {
  const [tab, setTab] = useState<'abduction' | 'prolog' | 'uncertainty'>('abduction');
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'abduction', label: '1. Abductive Reasoning' },
          { id: 'prolog', label: '2. Prolog Backward Chaining' },
          { id: 'uncertainty', label: '3. Uncertainty (CF)' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as typeof tab)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              tab === t.id
                ? 'bg-indigo-600 text-white'
                : 'border border-stone-300 bg-white text-stone-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 text-xs space-y-2">
        {tab === 'abduction' && (
          <>
            <div className="font-bold text-stone-900">Rule: Rain → Wet_Grass</div>
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg bg-white p-3 border border-stone-200">
                <span className="font-bold text-emerald-700">Deduction (100% certain):</span>
                <p className="mt-1">Observe Rain → Conclude Grass is Wet.</p>
              </div>
              <div className="rounded-lg bg-white p-3 border border-indigo-200">
                <span className="font-bold text-indigo-700">Abduction (Plausible Guess):</span>
                <p className="mt-1">Observe Grass is Wet → Guess Rain (could also be sprinkler!).</p>
              </div>
            </div>
          </>
        )}
        {tab === 'prolog' && (
          <pre className="rounded-lg bg-white p-3 font-mono text-[11px] text-stone-800 border border-stone-200">
            {`Query:  ?- mortal(socrates).\n  ↳ Matches Rule: mortal(X) :- human(X).\n  ↳ Subgoal:      ?- human(socrates).\n  ↳ Matches Fact: human(socrates).  → TRUE!`}
          </pre>
        )}
        {tab === 'uncertainty' && (
          <div className="rounded-lg bg-white p-3 border border-stone-200">
            <span className="font-bold text-amber-700">Certainty Factor (CF):</span> Ranges from -1 (False) to +1 (True). Example: <code className="font-mono">IF Fever AND Cough THEN Flu (CF = 0.75)</code>.
          </div>
        )}
      </div>
    </div>
  );
}

// 4. CSP Map Coloring Constraint Propagation
export function CspMapVisualizer() {
  const [step, setStep] = useState(0);

  const states = [
    { wa: ['R', 'G', 'B'], nt: ['R', 'G', 'B'], sa: ['R', 'G', 'B'], msg: 'Initial Domains: Every region can be Red, Green, or Blue.' },
    { wa: ['R'], nt: ['R', 'G', 'B'], sa: ['R', 'G', 'B'], msg: 'Assign WA = Red.' },
    { wa: ['R'], nt: ['G', 'B'], sa: ['G', 'B'], msg: 'Constraint Propagation: Remove Red from neighbors NT and SA!' },
    { wa: ['R'], nt: ['G'], sa: ['B'], msg: 'Assign NT = Green → SA domain shrinks to [Blue] → Valid Coloring Found!' },
  ];
  const curr = states[step];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setStep((s) => Math.min(3, s + 1))}
            disabled={step >= 3}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
          >
            <StepForward className="h-3.5 w-3.5" />
            Propagate Step
          </button>
          <button
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
          Step {step} / 3
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 rounded-xl border border-stone-200 bg-stone-50/70 p-4">
        {[
          { name: 'WA', dom: curr.wa, color: step >= 1 ? 'bg-rose-100 border-rose-400 text-rose-900' : 'bg-white border-stone-300' },
          { name: 'NT', dom: curr.nt, color: step >= 3 ? 'bg-emerald-100 border-emerald-400 text-emerald-900' : 'bg-white border-stone-300' },
          { name: 'SA', dom: curr.sa, color: step >= 3 ? 'bg-sky-100 border-sky-400 text-sky-900' : 'bg-white border-stone-300' },
        ].map((r) => (
          <div key={r.name} className={`rounded-xl border-2 p-3 text-center transition ${r.color}`}>
            <div className="text-sm font-bold">{r.name}</div>
            <div className="mt-1 font-mono text-xs">Domain: [{r.dom.join(', ')}]</div>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs text-indigo-950">
        {curr.msg}
      </div>
    </div>
  );
}

// 5. Bayesian Network Interactive Evidence Toggle
export function BayesianNetworkVisualizer() {
  const [johnCalls, setJohnCalls] = useState(false);
  const [maryCalls, setMaryCalls] = useState(false);
  const [earthquake, setEarthquake] = useState(false);

  // Illustrative posterior P(Burglary | evidence) matching Pearl's Alarm network behavior
  let probBurglary = 0.001;
  if (johnCalls && maryCalls && !earthquake) probBurglary = 0.284;
  else if (johnCalls && maryCalls && earthquake) probBurglary = 0.042;
  else if (johnCalls || maryCalls) probBurglary = earthquake ? 0.008 : 0.016;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setJohnCalls((v) => !v)}
          className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
            johnCalls ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-stone-300 bg-white text-stone-700'
          }`}
        >
          Evidence: JohnCalls = {johnCalls ? 'TRUE' : 'FALSE'}
        </button>
        <button
          onClick={() => setMaryCalls((v) => !v)}
          className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
            maryCalls ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-stone-300 bg-white text-stone-700'
          }`}
        >
          Evidence: MaryCalls = {maryCalls ? 'TRUE' : 'FALSE'}
        </button>
        <button
          onClick={() => setEarthquake((v) => !v)}
          className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
            earthquake ? 'border-amber-600 bg-amber-600 text-white' : 'border-stone-300 bg-white text-stone-700'
          }`}
        >
          Evidence: Earthquake = {earthquake ? 'TRUE' : 'FALSE'}
        </button>
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold">
          <span className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-1.5 text-rose-900">
            Burglary (P = {(probBurglary * 100).toFixed(1)}%)
          </span>
          <span>+</span>
          <span className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-amber-900">
            Earthquake ({earthquake ? 'True' : 'False'})
          </span>
          <span>→</span>
          <span className="rounded-lg border border-stone-300 bg-white px-3 py-1.5">Alarm</span>
          <span>→</span>
          <span className="rounded-lg border border-indigo-300 bg-indigo-50 px-3 py-1.5 text-indigo-900">
            John ({johnCalls ? 'Yes' : 'No'}) &amp; Mary ({maryCalls ? 'Yes' : 'No'})
          </span>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs font-semibold text-stone-700">
            <span>Posterior P(Burglary | Evidence)</span>
            <span>{(probBurglary * 100).toFixed(1)}%</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-stone-200">
            <motion.div
              animate={{ width: `${Math.min(100, probBurglary * 300)}%` }}
              className="h-full bg-rose-500"
            />
          </div>
          <p className="text-[11px] text-stone-600">
            Notice "Explaining Away": When John &amp; Mary both call, P(Burglary) jumps to 28.4% — unless an Earthquake is observed, which explains the alarm away!
          </p>
        </div>
      </div>
    </div>
  );
}
