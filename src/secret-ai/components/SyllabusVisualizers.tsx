import { useState } from 'react';
import { motion } from 'framer-motion';
import { StepForward, RotateCcw, Sliders, RefreshCw } from 'lucide-react';

// 1. Unit 5 Syllabus: Fuzzy Logic Membership & Dempster-Shafer Belief/Plausibility
export function FuzzyDempsterVisualizer() {
  const [tab, setTab] = useState<'fuzzy' | 'ds'>('fuzzy');
  const [temp, setTemp] = useState(24);

  // Triangular/trapezoidal fuzzy memberships for 0..45 C
  const cold = Math.max(0, Math.min(1, (22 - temp) / 12));
  const warm = Math.max(0, Math.min(1, temp <= 24 ? (temp - 12) / 12 : (36 - temp) / 12));
  const hot = Math.max(0, Math.min(1, (temp - 26) / 12));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('fuzzy')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            tab === 'fuzzy'
              ? 'bg-indigo-600 text-white'
              : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          Fuzzy Logic (Membership μ)
        </button>
        <button
          onClick={() => setTab('ds')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            tab === 'ds'
              ? 'bg-emerald-600 text-white'
              : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          Dempster-Shafer [Bel, Pl]
        </button>
      </div>

      {tab === 'fuzzy' ? (
        <div className="space-y-4 rounded-xl border border-stone-200 bg-stone-50/70 p-4">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-stone-700">
              <Sliders className="h-3.5 w-3.5 text-indigo-600" />
              Room Temperature: {temp}°C
            </span>
            <span className="text-indigo-700">
              Crisp = True/False · Fuzzy = 0.0 to 1.0
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={45}
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            {[
              { label: 'Cold', val: cold, color: 'bg-sky-500' },
              { label: 'Warm', val: warm, color: 'bg-emerald-500' },
              { label: 'Hot', val: hot, color: 'bg-rose-500' },
            ].map((m) => (
              <div key={m.label} className="rounded-lg border border-stone-200 bg-white p-3">
                <div className="flex justify-between font-bold">
                  <span>{m.label}</span>
                  <span>μ = {m.val.toFixed(2)}</span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-stone-100">
                  <motion.div animate={{ width: `${m.val * 100}%` }} className={`h-full ${m.color}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-3 rounded-xl border border-stone-200 bg-stone-50/70 p-4 text-xs">
          <div className="font-bold text-stone-900">
            Dempster-Shafer Uncertainty Interval: [Belief(A), Plausibility(A)]
          </div>
          <div className="rounded-lg border border-stone-200 bg-white p-3 space-y-2">
            <div className="flex justify-between font-mono text-[11px]">
              <span>Bel(A) = 0.45 (Direct Support)</span>
              <span>Ignorance = 0.30</span>
              <span>Pl(A) = 0.75 (Max Possible)</span>
            </div>
            <div className="relative h-5 w-full overflow-hidden rounded-full bg-stone-100">
              <div className="absolute left-0 top-0 h-full bg-emerald-500" style={{ width: '45%' }} />
              <div className="absolute top-0 h-full bg-amber-300" style={{ left: '45%', width: '30%' }} />
            </div>
            <p className="text-stone-600">
              Unlike Bayes (which forces a single number), Dempster-Shafer explicitly tracks <strong>Ignorance = Pl(A) − Bel(A)</strong> and combines independent evidence using Dempster’s Rule of Combination!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// 2. Unit 6 Syllabus: Iterative Deepening & Minimax Refinements
export function IterativeDeepeningRefinementsVisualizer() {
  const [depth, setDepth] = useState(1);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            onClick={() => setDepth((d) => (d >= 3 ? 1 : d + 1))}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            <StepForward className="h-3.5 w-3.5" />
            Deepen Search (d = {depth})
          </button>
          <button
            onClick={() => setDepth(1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold">
          Current Depth Limit: {depth}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-3 text-xs">
        <div className={`rounded-xl border p-3 ${depth >= 1 ? 'border-indigo-400 bg-indigo-50/70' : 'border-stone-200 bg-white opacity-50'}`}>
          <div className="font-bold text-indigo-950">Iteration 1 (d = 1)</div>
          <p className="mt-1 text-stone-700">Quick 1-ply lookahead gives an instant fallback move if time runs out.</p>
        </div>
        <div className={`rounded-xl border p-3 ${depth >= 2 ? 'border-indigo-400 bg-indigo-50/70' : 'border-stone-200 bg-white opacity-50'}`}>
          <div className="font-bold text-indigo-950">Iteration 2 (d = 2)</div>
          <p className="mt-1 text-stone-700">Reorders best moves first so Alpha-Beta prunes way more branches!</p>
        </div>
        <div className={`rounded-xl border p-3 ${depth >= 3 ? 'border-emerald-400 bg-emerald-50/70' : 'border-stone-200 bg-white opacity-50'}`}>
          <div className="font-bold text-emerald-950">Refinements (d = 3+)</div>
          <p className="mt-1 text-stone-700">Wait for Quiescence (avoid Horizon Effect), Secondary Search, &amp; Book Moves.</p>
        </div>
      </div>
    </div>
  );
}

// 3. Unit 7 Syllabus: TWEAK Constraint Posting & Reactive Systems
const TWEAK_STEPS = [
  { name: '1. Step Addition', desc: 'Add operators (PICKUP, STACK) needed to achieve missing goal predicates.' },
  { name: '2. Promotion', desc: 'Add ordering constraint (PICKUP(B) < STACK(A,B)) so B is picked up before A covers it.' },
  { name: '3. Declobbering', desc: 'Insert a step S2 between S1 and S3 to restore a precondition clobbered by S1 (e.g., ARMEMPTY).' },
  { name: '4. Simple Establishment', desc: 'Bind variable x = C in UNSTACK(x, A) to match initial state ON(C, A).' },
  { name: '5. Separation', desc: 'Prevent two variables from taking the same value (x ≠ y) to avoid conflicts.' },
];

export function TweakReactiveVisualizer() {
  const [idx, setIdx] = useState(0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {TWEAK_STEPS.map((s, i) => (
          <button
            key={s.name}
            onClick={() => setIdx(i)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
              idx === i
                ? 'bg-indigo-600 text-white'
                : 'border border-stone-200 bg-white text-stone-700'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 text-xs text-indigo-950">
        <strong>{TWEAK_STEPS[idx].name}: </strong>
        {TWEAK_STEPS[idx].desc}
      </div>

      <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-xs text-emerald-950">
        <strong>Reactive Systems (Brooks):</strong> Instead of building a slow full plan in advance, a reactive robot maps sensor inputs directly to immediate actions (Sense → React) for fast real-time obstacle avoidance.
      </div>
    </div>
  );
}

// 4. Unit 8 Syllabus: EM Algorithm (E-Step <-> M-Step)
const EM_STEPS = [
  { iter: 'Init', mu1: '2.0', mu2: '8.0', desc: 'Start with initial guesses for hidden cluster centers μ₁ and μ₂.' },
  { iter: 'E-Step (Expectation)', mu1: '2.0', mu2: '8.0', desc: 'Estimate soft probability P(cluster | point) for each data point using current parameters.' },
  { iter: 'M-Step (Maximization)', mu1: '2.4', mu2: '7.6', desc: 'Recompute cluster centers μ₁, μ₂ weighted by the E-step probabilities to maximize likelihood.' },
  { iter: 'Converged!', mu1: '2.5', mu2: '7.5', desc: 'Repeat E-Step ↔ M-Step until parameters stop changing!' },
];

export function EmAlgorithmVisualizer() {
  const [step, setStep] = useState(0);
  const curr = EM_STEPS[step];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setStep((s) => (s + 1) % EM_STEPS.length)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Next EM Phase
          </button>
          <button
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-900">
          {curr.iter}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 text-xs">
        <div className="rounded-xl border border-stone-200 bg-white p-3 font-mono">
          <div>Cluster 1 Mean (μ₁) = <strong className="text-indigo-700">{curr.mu1}</strong></div>
          <div className="mt-1">Cluster 2 Mean (μ₂) = <strong className="text-emerald-700">{curr.mu2}</strong></div>
        </div>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-indigo-950">
          {curr.desc}
        </div>
      </div>
    </div>
  );
}
