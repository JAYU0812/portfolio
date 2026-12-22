import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  RotateCcw,
  StepForward,
  Network,
  Table,
  Mountain,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

// ============================================================================
// Topic 6: Min-Max Search Procedure (Game Playing)
// ============================================================================
export function MinMaxVisualizer() {
  // 3-level game tree: A(MAX) -> [B(MIN), C(MIN)], leaves: B->[3, 5], C->[2, 9]
  // Step 0: Only leaf values shown
  // Step 1: MIN node B picks min(3, 5) = 3
  // Step 2: MIN node C picks min(2, 9) = 2
  // Step 3: MAX node A picks max(3, 2) = 3
  const [step, setStep] = useState(0);

  const stepsInfo = [
    'Initial state: Leaf nodes hold static utility scores from the evaluation function.',
    'Level 2 (MIN turn): Node B picks the MINIMUM of (3, 5) = 3, assuming opponent plays optimally.',
    'Level 2 (MIN turn): Node C picks the MINIMUM of (2, 9) = 2.',
    'Level 1 (MAX turn): Root A picks the MAXIMUM of (3, 2) = 3. Best move is A -> B!',
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStep((s) => Math.min(3, s + 1))}
            disabled={step >= 3}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-indigo-700 disabled:opacity-40"
          >
            <StepForward className="h-3.5 w-3.5" />
            {step === 0 ? 'Start Bottom-Up' : 'Next Step'}
          </button>
          <button
            onClick={() => setStep(3)}
            disabled={step === 3}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-40"
          >
            <Play className="h-3.5 w-3.5" />
            Solve All
          </button>
          <button
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-600">
          Step {step} / 3
        </span>
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
        <svg viewBox="0 0 520 250" className="mx-auto w-full max-w-lg overflow-visible">
          {/* Edges */}
          <line
            x1="260"
            y1="40"
            x2="140"
            y2="120"
            stroke={step >= 3 ? '#4f46e5' : '#cbd5e1'}
            strokeWidth={step >= 3 ? 3 : 2}
          />
          <line
            x1="260"
            y1="40"
            x2="380"
            y2="120"
            stroke="#cbd5e1"
            strokeWidth={2}
            strokeDasharray={step >= 3 ? '5 4' : undefined}
          />

          {/* B -> leaves */}
          <line
            x1="140"
            y1="120"
            x2="80"
            y2="205"
            stroke={step >= 1 ? '#059669' : '#cbd5e1'}
            strokeWidth={step >= 1 ? 3 : 2}
          />
          <line x1="140" y1="120" x2="200" y2="205" stroke="#cbd5e1" strokeWidth={2} />

          {/* C -> leaves */}
          <line
            x1="380"
            y1="120"
            x2="320"
            y2="205"
            stroke={step >= 2 ? '#059669' : '#cbd5e1'}
            strokeWidth={step >= 2 ? 3 : 2}
          />
          <line x1="380" y1="120" x2="440" y2="205" stroke="#cbd5e1" strokeWidth={2} />

          {/* Root Node A (MAX) */}
          <g transform="translate(260, 40)">
            <motion.circle
              r="24"
              fill={step >= 3 ? '#4f46e5' : '#ffffff'}
              stroke="#4f46e5"
              strokeWidth="2.5"
              animate={{ scale: step === 3 ? [1, 1.1, 1] : 1 }}
              transition={{ duration: 0.4 }}
            />
            <text
              textAnchor="middle"
              dy="4"
              className="text-sm font-bold"
              fill={step >= 3 ? '#ffffff' : '#312e81'}
            >
              {step >= 3 ? 'A: 3' : 'A'}
            </text>
            <text x="34" y="4" className="text-[11px] font-semibold" fill="#4f46e5">
              MAX
            </text>
          </g>

          {/* Node B (MIN) */}
          <g transform="translate(140, 120)">
            <motion.rect
              x="-24"
              y="-20"
              width="48"
              height="40"
              rx="8"
              fill={step >= 1 ? '#059669' : '#ffffff'}
              stroke="#059669"
              strokeWidth="2.5"
              animate={{ scale: step === 1 ? [1, 1.1, 1] : 1 }}
              transition={{ duration: 0.4 }}
            />
            <text
              textAnchor="middle"
              dy="4"
              className="text-sm font-bold"
              fill={step >= 1 ? '#ffffff' : '#065f46'}
            >
              {step >= 1 ? 'B: 3' : 'B'}
            </text>
            <text x="-58" y="4" className="text-[11px] font-semibold" fill="#059669">
              MIN
            </text>
          </g>

          {/* Node C (MIN) */}
          <g transform="translate(380, 120)">
            <motion.rect
              x="-24"
              y="-20"
              width="48"
              height="40"
              rx="8"
              fill={step >= 2 ? '#059669' : '#ffffff'}
              stroke="#059669"
              strokeWidth="2.5"
              animate={{ scale: step === 2 ? [1, 1.1, 1] : 1 }}
              transition={{ duration: 0.4 }}
            />
            <text
              textAnchor="middle"
              dy="4"
              className="text-sm font-bold"
              fill={step >= 2 ? '#ffffff' : '#065f46'}
            >
              {step >= 2 ? 'C: 2' : 'C'}
            </text>
            <text x="34" y="4" className="text-[11px] font-semibold" fill="#059669">
              MIN
            </text>
          </g>

          {/* Leaf Nodes */}
          {[
            { x: 80, val: 3, chosen: step >= 1 },
            { x: 200, val: 5, chosen: false },
            { x: 320, val: 2, chosen: step >= 2 },
            { x: 440, val: 9, chosen: false },
          ].map((leaf, i) => (
            <g key={i} transform={`translate(${leaf.x}, 205)`}>
              <rect
                x="-20"
                y="-16"
                width="40"
                height="32"
                rx="6"
                fill={leaf.chosen ? '#d1fae5' : '#ffffff'}
                stroke={leaf.chosen ? '#059669' : '#94a3b8'}
                strokeWidth="2"
              />
              <text
                textAnchor="middle"
                dy="5"
                className="text-sm font-bold"
                fill={leaf.chosen ? '#065f46' : '#334155'}
              >
                {leaf.val}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="rounded-lg border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5 text-xs text-indigo-900">
        <span className="font-semibold">Trace: </span>
        {stepsInfo[step]}
      </div>
    </div>
  );
}

// ============================================================================
// Topic 7: Perceptron Learning (Linearly Separable AND Gate)
// ============================================================================
interface SamplePoint {
  x1: number;
  x2: number;
  target: number; // 0 or 1 for AND gate
}

const AND_SAMPLES: SamplePoint[] = [
  { x1: 0, x2: 0, target: 0 },
  { x1: 0, x2: 1, target: 0 },
  { x1: 1, x2: 0, target: 0 },
  { x1: 1, x2: 1, target: 1 },
];

export function PerceptronVisualizer() {
  const [weights, setWeights] = useState({ w1: -0.4, w2: 0.2, b: 0.1 });
  const [sampleIdx, setSampleIdx] = useState(0);
  const [epoch, setEpoch] = useState(1);
  const [lastLog, setLastLog] = useState(
    'Initial random weights: w1 = -0.4, w2 = 0.2, b = 0.1. Click "Train 1 Step" to update.'
  );

  const lr = 0.3;

  const trainStep = () => {
    const sample = AND_SAMPLES[sampleIdx];
    const net = weights.w1 * sample.x1 + weights.w2 * sample.x2 + weights.b;
    const pred = net >= 0 ? 1 : 0;
    const err = sample.target - pred;

    const nw1 = Number((weights.w1 + lr * err * sample.x1).toFixed(2));
    const nw2 = Number((weights.w2 + lr * err * sample.x2).toFixed(2));
    const nb = Number((weights.b + lr * err).toFixed(2));

    setWeights({ w1: nw1, w2: nw2, b: nb });

    if (err === 0) {
      setLastLog(
        `Sample (${sample.x1}, ${sample.x2}) -> Target ${sample.target}, Predicted ${pred}. Correct! No weight change.`
      );
    } else {
      setLastLog(
        `Sample (${sample.x1}, ${sample.x2}) -> Target ${sample.target}, Predicted ${pred} (Error ${err}). Updated weights: w1=${nw1}, w2=${nw2}, b=${nb}.`
      );
    }

    const nextIdx = (sampleIdx + 1) % AND_SAMPLES.length;
    setSampleIdx(nextIdx);
    if (nextIdx === 0) setEpoch((e) => e + 1);
  };

  const resetPerceptron = () => {
    setWeights({ w1: -0.4, w2: 0.2, b: 0.1 });
    setSampleIdx(0);
    setEpoch(1);
    setLastLog(
      'Reset to initial weights: w1 = -0.4, w2 = 0.2, b = 0.1. Click "Train 1 Step" to start.'
    );
  };

  // Check if all 4 points are currently classified accurately
  const allCorrect = AND_SAMPLES.every((s) => {
    const pred = weights.w1 * s.x1 + weights.w2 * s.x2 + weights.b >= 0 ? 1 : 0;
    return pred === s.target;
  });

  // Compute line endpoints for w1*x1 + w2*x2 + b = 0 in plot range [-0.4, 1.4]
  const getLineCoords = () => {
    const { w1, w2, b } = weights;
    if (Math.abs(w2) > 0.05) {
      const xStart = -0.4;
      const yStart = -(w1 * xStart + b) / w2;
      const xEnd = 1.4;
      const yEnd = -(w1 * xEnd + b) / w2;
      return { x1: xStart, y1: yStart, x2: xEnd, y2: yEnd };
    }
    if (Math.abs(w1) > 0.05) {
      const xVal = -b / w1;
      return { x1: xVal, y1: -0.4, x2: xVal, y2: 1.4 };
    }
    return { x1: -0.4, y1: 0.5, x2: 1.4, y2: 0.5 };
  };

  const line = getLineCoords();
  // Map data [-0.4, 1.4] to SVG [30, 270]
  const toSvgX = (x: number) => 30 + ((x + 0.4) / 1.8) * 240;
  const toSvgY = (y: number) => 250 - ((y + 0.4) / 1.8) * 220;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={trainStep}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-indigo-700"
          >
            <StepForward className="h-3.5 w-3.5" />
            Train 1 Step
          </button>
          <button
            onClick={resetPerceptron}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
            Epoch {epoch}
          </span>
          {allCorrect && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Converged!
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-3">
          <svg viewBox="0 0 300 280" className="mx-auto w-full max-w-[280px] overflow-hidden">
            {/* Axes */}
            <line
              x1={toSvgX(-0.3)}
              y1={toSvgY(0)}
              x2={toSvgX(1.3)}
              y2={toSvgY(0)}
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            <line
              x1={toSvgX(0)}
              y1={toSvgY(-0.3)}
              x2={toSvgX(0)}
              y2={toSvgY(1.3)}
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />

            {/* Decision Boundary */}
            <motion.line
              animate={{
                x1: toSvgX(line.x1),
                y1: toSvgY(line.y1),
                x2: toSvgX(line.x2),
                y2: toSvgY(line.y2),
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 16 }}
              stroke={allCorrect ? '#059669' : '#4f46e5'}
              strokeWidth="2.5"
            />

            {/* Data points */}
            {AND_SAMPLES.map((pt, idx) => {
              const isCurrent = idx === sampleIdx;
              const cx = toSvgX(pt.x1);
              const cy = toSvgY(pt.x2);
              return (
                <g key={idx}>
                  {isCurrent && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r="14"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2"
                      strokeDasharray="3 3"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r="8"
                    fill={pt.target === 1 ? '#059669' : '#e11d48'}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x={cx + 11}
                    y={cy + 4}
                    className="text-[10px] font-semibold"
                    fill="#334155"
                  >
                    ({pt.x1},{pt.x2})={pt.target}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-col justify-between space-y-3 rounded-xl border border-stone-200 bg-white p-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Current Parameters (η = 0.3)
            </p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-stone-50 p-2 border border-stone-200">
                <div className="text-[10px] text-stone-500">w1</div>
                <div className="font-mono text-sm font-bold text-indigo-700">{weights.w1}</div>
              </div>
              <div className="rounded-lg bg-stone-50 p-2 border border-stone-200">
                <div className="text-[10px] text-stone-500">w2</div>
                <div className="font-mono text-sm font-bold text-indigo-700">{weights.w2}</div>
              </div>
              <div className="rounded-lg bg-stone-50 p-2 border border-stone-200">
                <div className="text-[10px] text-stone-500">bias (b)</div>
                <div className="font-mono text-sm font-bold text-indigo-700">{weights.b}</div>
              </div>
            </div>
            <p className="font-mono text-[11px] text-stone-600 pt-1">
              Line: {weights.w1}x₁ + {weights.w2}x₂ + ({weights.b}) = 0
            </p>
          </div>

          <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 text-xs text-amber-950">
            {lastLog}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// Topic 8: Semantic Nets, Partitioned Nets & Frames
// ============================================================================
export function SemanticNetFrameVisualizer() {
  const [mode, setMode] = useState<'semantic' | 'partitioned' | 'frame'>('semantic');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setMode('semantic')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
            mode === 'semantic'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          <Network className="h-3.5 w-3.5" />
          Semantic Net
        </button>
        <button
          onClick={() => setMode('partitioned')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
            mode === 'partitioned'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          <Network className="h-3.5 w-3.5" />
          Partitioned Net
        </button>
        <button
          onClick={() => setMode('frame')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
            mode === 'frame'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          <Table className="h-3.5 w-3.5" />
          Frame Representation
        </button>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'semantic' && (
          <motion.div
            key="semantic"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="rounded-xl border border-stone-200 bg-stone-50/70 p-4"
          >
            <svg viewBox="0 0 500 200" className="mx-auto w-full max-w-lg">
              <defs>
                <marker
                  id="arrow-sn"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L0,6 L7,3 z" fill="#4f46e5" />
                </marker>
              </defs>

              {/* Edges */}
              <line
                x1="120"
                y1="100"
                x2="230"
                y2="100"
                stroke="#4f46e5"
                strokeWidth="2"
                markerEnd="url(#arrow-sn)"
              />
              <text x="175" y="92" textAnchor="middle" className="text-[11px] font-semibold" fill="#4f46e5">
                is-a
              </text>

              <line
                x1="310"
                y1="85"
                x2="395"
                y2="50"
                stroke="#059669"
                strokeWidth="2"
                markerEnd="url(#arrow-sn)"
              />
              <text x="355" y="55" textAnchor="middle" className="text-[11px] font-semibold" fill="#059669">
                has-part
              </text>

              <line
                x1="310"
                y1="115"
                x2="395"
                y2="150"
                stroke="#d97706"
                strokeWidth="2"
                markerEnd="url(#arrow-sn)"
              />
              <text x="355" y="150" textAnchor="middle" className="text-[11px] font-semibold" fill="#d97706">
                can
              </text>

              {/* Nodes */}
              <g transform="translate(75, 100)">
                <ellipse cx="0" cy="0" rx="45" ry="22" fill="#ffffff" stroke="#4f46e5" strokeWidth="2" />
                <text textAnchor="middle" dy="4" className="text-xs font-bold" fill="#1e1b4b">
                  Tweety
                </text>
              </g>
              <g transform="translate(275, 100)">
                <ellipse cx="0" cy="0" rx="42" ry="22" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
                <text textAnchor="middle" dy="4" className="text-xs font-bold" fill="#1e1b4b">
                  Bird
                </text>
              </g>
              <g transform="translate(435, 42)">
                <ellipse cx="0" cy="0" rx="40" ry="20" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
                <text textAnchor="middle" dy="4" className="text-xs font-bold" fill="#064e3b">
                  Wings
                </text>
              </g>
              <g transform="translate(435, 158)">
                <ellipse cx="0" cy="0" rx="40" ry="20" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
                <text textAnchor="middle" dy="4" className="text-xs font-bold" fill="#78350f">
                  Fly
                </text>
              </g>
            </svg>
            <p className="mt-2 text-center text-xs text-stone-600">
              Inheritance in action: Because <span className="font-semibold">Tweety is-a Bird</span>, it inherits <span className="font-semibold">Wings</span> and <span className="font-semibold">Fly</span> automatically.
            </p>
          </motion.div>
        )}

        {mode === 'partitioned' && (
          <motion.div
            key="partitioned"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 space-y-3"
          >
            <div className="rounded-xl border-2 border-dashed border-indigo-400 bg-indigo-50/40 p-3">
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                Space S1 (Universal Scope: ∀x)
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded-md bg-white px-2.5 py-1 font-semibold border border-indigo-200">
                  Dog (x)
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-indigo-500" />
                <div className="rounded-lg border-2 border-emerald-500 bg-emerald-50/60 px-3 py-2">
                  <div className="text-[10px] font-bold uppercase text-emerald-700">
                    Space S2 (Sub-space: Implication)
                  </div>
                  <div className="mt-1 font-medium text-emerald-950">
                    Every Dog(x) → has Tail(y)
                  </div>
                </div>
              </div>
            </div>
            <p className="text-xs text-stone-600">
              Partitioned Semantic Nets group nodes and arcs into scoped boxes (Spaces) to represent quantifiers like "Every" (∀) and "There exists" (∃) cleanly.
            </p>
          </motion.div>
        )}

        {mode === 'frame' && (
          <motion.div
            key="frame"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="rounded-xl border border-stone-200 bg-white overflow-hidden"
          >
            <div className="bg-indigo-600 px-4 py-2 text-xs font-bold tracking-wide text-white">
              FRAME: Student_Aryan
            </div>
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-stone-500 border-b border-stone-200">
                <tr>
                  <th className="px-4 py-2 font-semibold">Slot (Attribute)</th>
                  <th className="px-4 py-2 font-semibold">Filler / Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                <tr>
                  <td className="px-4 py-2 font-medium text-stone-800">is-a (Parent)</td>
                  <td className="px-4 py-2 text-indigo-700 font-semibold">BTech_Student</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-medium text-stone-800">Branch</td>
                  <td className="px-4 py-2 text-stone-700">Information Technology</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-medium text-stone-800">Semester</td>
                  <td className="px-4 py-2 text-stone-700">7 (Default: Current)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-medium text-stone-800">If-Needed (Procedure)</td>
                  <td className="px-4 py-2 font-mono text-[11px] text-emerald-700">
                    compute_CGPA()
                  </td>
                </tr>
              </tbody>
            </table>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// Topic 9: Simple vs Steepest-Ascent Hill Climbing
// ============================================================================
export function HillClimbingVisualizer() {
  const [algo, setAlgo] = useState<'simple' | 'steepest'>('simple');
  const [posIdx, setPosIdx] = useState(0);

  // Curve points from index 0..6 representing states & heuristic values
  const states = [
    { x: 40, y: 170, h: 20, label: 'Start (h=20)' },
    { x: 110, y: 130, h: 45, label: 'Neighbor A (h=45)' },
    { x: 180, y: 80, h: 75, label: 'Peak 1 (Local Max, h=75)' },
    { x: 250, y: 115, h: 55, label: 'Valley (h=55)' },
    { x: 320, y: 55, h: 90, label: 'Higher Slope (h=90)' },
    { x: 390, y: 30, h: 100, label: 'Global Max (h=100)' },
  ];

  // Simple Hill Climbing checks left-to-right and stops at first local peak (index 2)
  // Steepest-Ascent scans wider neighborhood and jumps to better slope (or compares all neighbors)
  const stepForward = () => {
    if (algo === 'simple') {
      if (posIdx < 2) setPosIdx(posIdx + 1);
    } else {
      // Steepest-Ascent picks the best among visible neighbors (simulated jump past small dip or direct to best)
      if (posIdx === 0) setPosIdx(2);
      else if (posIdx === 2) setPosIdx(4);
      else if (posIdx === 4) setPosIdx(5);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setAlgo('simple');
              setPosIdx(0);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              algo === 'simple'
                ? 'bg-indigo-600 text-white'
                : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            Simple Hill Climbing
          </button>
          <button
            onClick={() => {
              setAlgo('steepest');
              setPosIdx(0);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              algo === 'steepest'
                ? 'bg-emerald-600 text-white'
                : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            Steepest-Ascent
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={stepForward}
            className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-stone-800"
          >
            <Mountain className="h-3.5 w-3.5" />
            Climb Step
          </button>
          <button
            onClick={() => setPosIdx(0)}
            className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-700 hover:bg-stone-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
        <svg viewBox="0 0 440 200" className="mx-auto w-full max-w-lg overflow-visible">
          {/* Landscape path */}
          <path
            d="M 40 170 Q 110 130, 180 80 Q 215 95, 250 115 Q 320 55, 390 30 L 420 60"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="3"
          />

          {/* State markers */}
          {states.map((st, i) => (
            <g key={i} transform={`translate(${st.x}, ${st.y})`}>
              <circle r="5" fill={i === posIdx ? '#4f46e5' : '#cbd5e1'} />
              <text
                y={i === 2 || i === 5 ? -12 : 18}
                textAnchor="middle"
                className="text-[9px] font-semibold"
                fill="#475569"
              >
                h={st.h}
              </text>
            </g>
          ))}

          {/* Active Climber */}
          <motion.circle
            animate={{ cx: states[posIdx].x, cy: states[posIdx].y }}
            transition={{ type: 'spring', stiffness: 150, damping: 16 }}
            r="9"
            fill={algo === 'simple' ? '#4f46e5' : '#059669'}
            stroke="#ffffff"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      <div className="rounded-lg border border-stone-200 bg-white px-3.5 py-2.5 text-xs text-stone-700">
        {algo === 'simple' ? (
          <span>
            <strong className="text-indigo-700">Simple Hill Climbing:</strong> Picks the{' '}
            <em>first</em> neighbor that improves score ({states[posIdx].label}).{' '}
            {posIdx === 2 && 'Stuck at Local Maximum (h=75) because immediate neighbors look lower!'}
          </span>
        ) : (
          <span>
            <strong className="text-emerald-700">Steepest-Ascent:</strong> Evaluates{' '}
            <em>all</em> candidate neighbors in range and jumps to the steepest upward move (
            {states[posIdx].label}).
          </span>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// Topic 10: 5 Issues in Knowledge Representation
// ============================================================================
const KR_ISSUES = [
  {
    title: '1. Important Attributes',
    question: 'Which properties actually matter for reasoning?',
    example: 'For a "Car" in a traffic AI: Speed & Brakes matter; Paint Brand does not.',
  },
  {
    title: '2. Relationships Among Attributes',
    question: 'How do properties connect or depend on each other?',
    example: 'Knowing "instance-of" and "part-of" lets AI infer a car has wheels.',
  },
  {
    title: '3. Choosing Granularity',
    question: 'At what level of detail should facts be stored?',
    example: '"John hit the ball" vs. breaking it down into muscle movement & force vectors.',
  },
  {
    title: '4. Representing Sets & Exceptions',
    question: 'How to store general rules while allowing real-world exceptions?',
    example: 'All birds fly (general set) — EXCEPT Penguins & Ostriches.',
  },
  {
    title: '5. Finding the Right Knowledge',
    question: 'How does the system retrieve only relevant facts quickly?',
    example: 'Indexing facts by context so a medical AI does not scan cooking recipes.',
  },
];

export function KRIssuesVisualizer() {
  const [selected, setSelected] = useState(0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
        {KR_ISSUES.map((item, idx) => (
          <button
            key={item.title}
            onClick={() => setSelected(idx)}
            className={`rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition ${
              selected === idx
                ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      <motion.div
        key={selected}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2"
      >
        <div className="flex items-center gap-2 text-sm font-bold text-indigo-950">
          <AlertCircle className="h-4 w-4 text-indigo-600" />
          {KR_ISSUES[selected].title}
        </div>
        <p className="text-xs font-medium text-stone-700">
          Core Challenge: {KR_ISSUES[selected].question}
        </p>
        <div className="rounded-lg border border-stone-200 bg-white p-3 text-xs text-stone-800">
          <span className="font-semibold text-emerald-700">Real Example: </span>
          {KR_ISSUES[selected].example}
        </div>
      </motion.div>
    </div>
  );
}
