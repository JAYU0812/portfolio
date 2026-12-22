import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Play,
  Pause,
  StepForward,
} from 'lucide-react';

// 1. Live Animated 3-Block Blocks World Simulator (Unit 7 Q1-Q7)
interface BWFrame {
  stepTitle: string;
  plainEnglish: string;
  predicates: string;
  holding: 'A' | 'B' | 'C' | null;
  armX: number; // 0..240 SVG x
  armY: number; // gripper height
  // Positions of A, B, C on table/stacks (x in px, bottomY from table)
  blocks: {
    A: { x: number; level: number }; // level 0 = table, 1 = on 1 block, 2 = on 2 blocks
    B: { x: number; level: number };
    C: { x: number; level: number };
  };
}

const BW_FRAMES: BWFrame[] = [
  {
    stepTitle: 'Start State',
    plainEnglish:
      'Start: Block C is sitting on top of A. Block B is alone on the table. Goal: Build tower A → B → C (A on B, B on C).',
    predicates: 'ON(C,A) ∧ ONTABLE(A) ∧ ONTABLE(B) ∧ CLEAR(C) ∧ CLEAR(B) ∧ ARMEMPTY',
    holding: null,
    armX: 160,
    armY: 22,
    blocks: { A: { x: 80, level: 0 }, B: { x: 220, level: 0 }, C: { x: 80, level: 1 } },
  },
  {
    stepTitle: 'Step 1: Unstack C off A',
    plainEnglish:
      'Why? We need A to be free! The robot arm grabs C from the top of A.',
    predicates: 'UNSTACK(C, A) → HOLDING(C) ∧ CLEAR(A)',
    holding: 'C',
    armX: 80,
    armY: 34,
    blocks: { A: { x: 80, level: 0 }, B: { x: 220, level: 0 }, C: { x: 80, level: 2.2 } },
  },
  {
    stepTitle: 'Step 2: Put C on Table',
    plainEnglish:
      'The robot arm places C onto an empty spot on the table so C is ready to be the base of our tower.',
    predicates: 'PUTDOWN(C) → ONTABLE(C) ∧ CLEAR(C) ∧ ARMEMPTY',
    holding: null,
    armX: 150,
    armY: 22,
    blocks: { A: { x: 80, level: 0 }, B: { x: 220, level: 0 }, C: { x: 150, level: 0 } },
  },
  {
    stepTitle: 'Step 3: Pick up B',
    plainEnglish:
      'Now the robot arm picks up B from the table so we can place it on top of C.',
    predicates: 'PICKUP(B) → HOLDING(B) ∧ CLEAR(C)',
    holding: 'B',
    armX: 220,
    armY: 34,
    blocks: { A: { x: 80, level: 0 }, B: { x: 220, level: 2.2 }, C: { x: 150, level: 0 } },
  },
  {
    stepTitle: 'Step 4: Stack B on C',
    plainEnglish:
      'The robot arm places B neatly on top of C! Half of the goal is done.',
    predicates: 'STACK(B, C) → ON(B, C) ∧ ONTABLE(C) ∧ ARMEMPTY',
    holding: null,
    armX: 150,
    armY: 22,
    blocks: { A: { x: 80, level: 0 }, B: { x: 150, level: 1 }, C: { x: 150, level: 0 } },
  },
  {
    stepTitle: 'Step 5: Pick up A',
    plainEnglish:
      'Next, the robot arm picks up A (which is now free!).',
    predicates: 'PICKUP(A) → HOLDING(A) ∧ CLEAR(B)',
    holding: 'A',
    armX: 80,
    armY: 34,
    blocks: { A: { x: 80, level: 2.2 }, B: { x: 150, level: 1 }, C: { x: 150, level: 0 } },
  },
  {
    stepTitle: 'Step 6: Stack A on B — GOAL!',
    plainEnglish:
      'Finally, the robot arm places A on top of B. Tower A → B → C is complete!',
    predicates: 'STACK(A, B) → ON(A, B) ∧ ON(B, C) ∧ ONTABLE(C) [GOAL!]',
    holding: null,
    armX: 150,
    armY: 20,
    blocks: { A: { x: 150, level: 2 }, B: { x: 150, level: 1 }, C: { x: 150, level: 0 } },
  },
];

const BLOCK_COLORS: Record<'A' | 'B' | 'C', string> = {
  A: '#4f46e5',
  B: '#059669',
  C: '#d97706',
};

export function BlocksWorldVisualizer() {
  const [frameIdx, setFrameIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setFrameIdx((prev) => {
        if (prev >= BW_FRAMES.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1350);
    return () => clearInterval(timer);
  }, [playing]);

  const frame = BW_FRAMES[frameIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              if (frameIdx >= BW_FRAMES.length - 1) setFrameIdx(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-indigo-700"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause Animation' : 'Play Live Animation'}
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setFrameIdx((f) => Math.min(BW_FRAMES.length - 1, f + 1));
            }}
            disabled={frameIdx >= BW_FRAMES.length - 1}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-40"
          >
            <StepForward className="h-3.5 w-3.5" />
            Next Step
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setFrameIdx(0);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            frameIdx === BW_FRAMES.length - 1
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-stone-100 text-stone-700'
          }`}
        >
          {frame.stepTitle} ({frameIdx}/{BW_FRAMES.length - 1})
        </span>
      </div>

      <div className="grid gap-4 rounded-xl border border-stone-200 bg-stone-50/70 p-4 sm:grid-cols-2">
        {/* Animated SVG Stage */}
        <div className="rounded-xl border border-stone-200 bg-white p-3">
          <svg viewBox="0 0 320 190" className="mx-auto w-full max-w-[320px]">
            {/* Overhead Rail */}
            <line x1="20" y1="14" x2="300" y2="14" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />

            {/* Animated Robot Arm */}
            <motion.g
              animate={{ x: frame.armX }}
              transition={{ type: 'spring', stiffness: 110, damping: 16 }}
            >
              <line x1="0" y1="14" x2="0" y2={frame.armY + 26} stroke="#475569" strokeWidth="4" />
              <rect x="-14" y={frame.armY + 24} width="28" height="8" rx="3" fill="#334155" />
              {/* Gripper prongs */}
              <line x1="-12" y1={frame.armY + 32} x2="-12" y2={frame.armY + 42} stroke="#334155" strokeWidth="3" />
              <line x1="12" y1={frame.armY + 32} x2="12" y2={frame.armY + 42} stroke="#334155" strokeWidth="3" />
            </motion.g>

            {/* Table */}
            <rect x="20" y="166" width="280" height="10" rx="4" fill="#78716c" />
            <text x="160" y="186" textAnchor="middle" className="text-[10px] font-semibold" fill="#78716c">
              TABLE (Unlimited Space)
            </text>

            {/* Animated Blocks A, B, C */}
            {(['A', 'B', 'C'] as const).map((id) => {
              const pos = frame.blocks[id];
              const blockY = 166 - (pos.level + 1) * 34;
              return (
                <motion.g
                  key={id}
                  animate={{ x: pos.x - 18, y: blockY }}
                  transition={{ type: 'spring', stiffness: 120, damping: 16 }}
                >
                  <rect
                    width="36"
                    height="32"
                    rx="6"
                    fill={BLOCK_COLORS[id]}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x="18"
                    y="21"
                    textAnchor="middle"
                    className="text-sm font-bold"
                    fill="#ffffff"
                  >
                    {id}
                  </text>
                </motion.g>
              );
            })}
          </svg>
        </div>

        {/* Plain-English Explanation + Logic State */}
        <div className="flex flex-col justify-between space-y-3 text-xs">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-emerald-950">
            <div className="mb-1 font-bold text-emerald-800">What is happening?</div>
            <p className="leading-relaxed">{frame.plainEnglish}</p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-3">
            <div className="mb-1 text-[11px] font-bold uppercase text-stone-500">
              Robot Logic State (For Exam)
            </div>
            <div className="font-mono text-[11px] text-indigo-900 break-words">
              {frame.predicates}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. Planning System Architecture & Execution Monitoring (Unit 7 Q8-Q11)
export function PlanningArchitectureVisualizer() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setFailed((f) => !f)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-white ${
            failed ? 'bg-emerald-600' : 'bg-rose-600'
          }`}
        >
          {failed ? <RotateCcw className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
          {failed ? 'Restore Normal Execution' : 'Simulate Obstacle / Slip'}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-stone-200 bg-stone-50/70 p-4 text-xs font-bold">
        <div className="rounded-lg border border-indigo-300 bg-white px-3 py-2 text-indigo-900">
          1. Knowledge Base (KR)
        </div>
        <ArrowRight className="h-4 w-4 text-stone-400" />
        <div className="rounded-lg border border-indigo-300 bg-indigo-50 px-3 py-2 text-indigo-900">
          2. Planner (Inference)
        </div>
        <ArrowRight className="h-4 w-4 text-stone-400" />
        <div className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-emerald-900">
          3. Plan Execution
        </div>
        <ArrowRight className="h-4 w-4 text-stone-400" />
        <div
          className={`rounded-lg border px-3 py-2 ${
            failed
              ? 'border-rose-400 bg-rose-100 text-rose-900'
              : 'border-stone-300 bg-white text-stone-800'
          }`}
        >
          4. Monitor {failed ? '→ MISMATCH! Replanning...' : '→ OK'}
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs text-stone-700">
        {failed ? (
          <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
        ) : (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
        )}
        <span>
          {failed
            ? 'Monitoring detects that actual sensor state ≠ expected state, sending feedback to the Planner to build a recovery plan!'
            : 'Normal loop: KR provides facts & operators → Planner builds sequence → Executor runs steps → Monitor verifies world.'}
        </span>
      </div>
    </div>
  );
}

// 3. Nonlinear (Partial-Order) vs Hierarchical Planning (Unit 7 Q16-Q19)
export function NonlinearHierarchicalVisualizer() {
  const [tab, setTab] = useState<'nonlinear' | 'hierarchical'>('nonlinear');

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setTab('nonlinear')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            tab === 'nonlinear'
              ? 'bg-indigo-600 text-white'
              : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          Nonlinear (Partial-Order)
        </button>
        <button
          onClick={() => setTab('hierarchical')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            tab === 'hierarchical'
              ? 'bg-indigo-600 text-white'
              : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          Hierarchical (ABSTRIPS / HTN)
        </button>
      </div>

      {tab === 'nonlinear' ? (
        <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 text-xs space-y-2">
          <div className="font-bold text-stone-800">Least-Commitment Strategy (Solves Sussman Anomaly):</div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded bg-white px-2.5 py-1 border">Start</span>
            <span>→</span>
            <div className="flex flex-col gap-1.5">
              <span className="rounded bg-indigo-50 px-2.5 py-1 border border-indigo-200">Branch 1: Put C on Table</span>
              <span className="rounded bg-emerald-50 px-2.5 py-1 border border-emerald-200">Branch 2: Stack B on C</span>
            </div>
            <span>→</span>
            <span className="rounded bg-amber-50 px-2.5 py-1 border border-amber-200 font-bold">Stack A on B</span>
          </div>
          <p className="text-stone-600">
            Independent actions stay unordered until a dependency forces an arrow—preventing subgoals from undoing each other.
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 text-xs space-y-2">
          <div className="font-bold text-stone-800">Top-Down Abstraction Refinement:</div>
          <div className="rounded-lg bg-indigo-600 px-3 py-2 font-semibold text-white">
            Level 1 (Abstract): Travel Ahmedabad → Delhi
          </div>
          <div className="ml-6 rounded-lg bg-white px-3 py-2 border border-indigo-200">
            Level 2 (Refined): Go to Airport → Take Flight → Take Metro
          </div>
          <div className="ml-12 rounded-lg bg-stone-100 px-3 py-2 border border-stone-200">
            Level 3 (Primitive): Book Uber → Security Check → Board Gate 4
          </div>
        </div>
      )}
    </div>
  );
}
