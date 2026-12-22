import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// 1. Statistical Learning Framework & Symbolic vs Statistical (Unit 8 Q1, Q2, Q6, Q11-Q13)
export function StatisticalFrameworkVisualizer() {
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    { name: '1. IID Data', desc: 'Collect independent, identically distributed samples (x, y).' },
    { name: '2. Hypothesis Space H', desc: 'Choose candidate model family (e.g., lines, trees, neural nets).' },
    { name: '3. Loss Function L', desc: 'Measure prediction error, e.g., Mean Squared Error (MSE).' },
    { name: '4. Optimizer', desc: 'Adjust parameters to minimize loss on training data.' },
    { name: '5. Generalization', desc: 'Predict accurately on unseen test data (or infer feature impact).' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {steps.map((s, i) => (
          <div key={s.name} className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveStep(i)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                activeStep === i
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              {s.name}
            </button>
            {i < steps.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-stone-400" />}
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 text-xs text-indigo-950">
        <strong>{steps[activeStep].name}: </strong>
        {steps[activeStep].desc}
      </div>
    </div>
  );
}

// 2. Supervised vs Unsupervised Interactive Scatter Plot (Unit 8 Q4, Q5)
export function SupUnsupVisualizer() {
  const [mode, setMode] = useState<'supervised' | 'unsupervised'>('supervised');

  const points = [
    { x: 60, y: 120, cls: 0 },
    { x: 85, y: 100, cls: 0 },
    { x: 105, y: 135, cls: 0 },
    { x: 240, y: 55, cls: 1 },
    { x: 270, y: 80, cls: 1 },
    { x: 295, y: 45, cls: 1 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setMode('supervised')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            mode === 'supervised'
              ? 'bg-indigo-600 text-white'
              : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          Supervised (Labeled + Boundary)
        </button>
        <button
          onClick={() => setMode('unsupervised')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            mode === 'unsupervised'
              ? 'bg-emerald-600 text-white'
              : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          Unsupervised (Clustering)
        </button>
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
        <svg viewBox="0 0 360 175" className="mx-auto w-full max-w-md">
          {mode === 'supervised' ? (
            <line x1="175" y1="15" x2="185" y2="160" stroke="#4f46e5" strokeWidth="2.5" strokeDasharray="5 4" />
          ) : (
            <>
              <ellipse cx="83" cy="118" rx="45" ry="35" fill="#ecfdf5" stroke="#059669" strokeDasharray="4 4" strokeWidth="2" />
              <ellipse cx="268" cy="60" rx="48" ry="35" fill="#ecfdf5" stroke="#059669" strokeDasharray="4 4" strokeWidth="2" />
            </>
          )}
          {points.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="7"
              fill={
                mode === 'unsupervised'
                  ? '#475569'
                  : p.cls === 0
                    ? '#e11d48'
                    : '#059669'
              }
              stroke="#fff"
              strokeWidth="2"
            />
          ))}
        </svg>
        <p className="mt-2 text-center text-xs text-stone-600">
          {mode === 'supervised'
            ? 'Data has labels (Red vs Green). Model learns a decision boundary to classify new points.'
            : 'Data has NO labels! Model discovers natural clusters (k-Means / GMM) on its own.'}
        </p>
      </div>
    </div>
  );
}

// 3. Hypothesis Space & Loss Function Slider (Unit 8 Q3, Q7, Q8, Q14)
export function LossHypothesisVisualizer() {
  const [complexity, setComplexity] = useState<'underfit' | 'good' | 'overfit'>('good');

  const cfg = {
    underfit: {
      path: 'M 30 120 L 330 85',
      trainLoss: 42,
      testLoss: 46,
      note: 'Small Hypothesis Space (Straight Line): High Training & Test Loss → Underfitting.',
    },
    good: {
      path: 'M 30 135 Q 180 110, 330 35',
      trainLoss: 8,
      testLoss: 11,
      note: 'Balanced Hypothesis Space (Smooth Curve): Low Loss & Strong Generalization!',
    },
    overfit: {
      path: 'M 30 135 L 85 95 L 145 125 L 210 60 L 270 90 L 330 35',
      trainLoss: 1,
      testLoss: 38,
      note: 'Huge Hypothesis Space (Wiggly Fit): Memorizes noise (Train Loss ~0) but fails Test Data → Overfitting!',
    },
  }[complexity];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(['underfit', 'good', 'overfit'] as const).map((k) => (
          <button
            key={k}
            onClick={() => setComplexity(k)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
              complexity === k
                ? 'bg-indigo-600 text-white'
                : 'border border-stone-300 bg-white text-stone-700'
            }`}
          >
            {k === 'underfit' ? 'Simple Line (Underfit)' : k === 'good' ? 'Smooth Curve (Good Fit)' : 'Complex Zigzag (Overfit)'}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-3">
          <svg viewBox="0 0 360 165" className="w-full">
            <motion.path
              d={cfg.path}
              fill="none"
              stroke="#4f46e5"
              strokeWidth="2.5"
              initial={{ pathLength: 0.4 }}
              animate={{ pathLength: 1 }}
            />
            {[
              [40, 130],
              [85, 95],
              [145, 125],
              [210, 60],
              [270, 90],
              [325, 38],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5" fill="#059669" stroke="#fff" strokeWidth="1.5" />
            ))}
          </svg>
        </div>

        <div className="flex flex-col justify-center space-y-3 rounded-xl border border-stone-200 bg-white p-4 text-xs">
          <div>
            <div className="flex justify-between font-semibold">
              <span>Training MSE Loss</span>
              <span>{cfg.trainLoss}</span>
            </div>
            <div className="mt-1 h-2.5 rounded-full bg-stone-100 overflow-hidden">
              <motion.div animate={{ width: `${cfg.trainLoss * 2}%` }} className="h-full bg-indigo-500" />
            </div>
          </div>
          <div>
            <div className="flex justify-between font-semibold">
              <span>Unseen Test MSE Loss</span>
              <span>{cfg.testLoss}</span>
            </div>
            <div className="mt-1 h-2.5 rounded-full bg-stone-100 overflow-hidden">
              <motion.div animate={{ width: `${cfg.testLoss * 2}%` }} className="h-full bg-rose-500" />
            </div>
          </div>
          <p className="text-stone-700">{cfg.note}</p>
        </div>
      </div>
    </div>
  );
}

// 4. Generative vs Discriminative & Hidden Variables (Unit 8 Q9, Q10, Q15, Q16)
export function GenDiscHiddenVisualizer() {
  const [tab, setTab] = useState<'gendisc' | 'hidden'>('gendisc');

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setTab('gendisc')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            tab === 'gendisc'
              ? 'bg-indigo-600 text-white'
              : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          Generative vs Discriminative
        </button>
        <button
          onClick={() => setTab('hidden')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            tab === 'hidden'
              ? 'bg-indigo-600 text-white'
              : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          Hidden (Latent) Variables
        </button>
      </div>

      {tab === 'gendisc' ? (
        <div className="grid gap-3 sm:grid-cols-2 text-xs">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-1">
            <div className="font-bold text-indigo-900">Discriminative: Learns P(y | x)</div>
            <p className="text-stone-700">
              Draws the dividing fence between Cats and Dogs without learning what a Cat looks like (e.g., Logistic Regression, SVM).
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-1">
            <div className="font-bold text-emerald-900">Generative: Learns P(x, y)</div>
            <p className="text-stone-700">
              Models the full distribution of Cats AND Dogs so it can classify AND generate new samples (e.g., Naive Bayes, GMM).
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 text-xs space-y-2">
          <div className="font-bold text-stone-900">Example: Unlabeled Crowd Heights</div>
          <p className="text-stone-700">
            Observed variable: <strong>Height</strong>. Hidden (unrecorded) variable: <strong>Gender / Age Group</strong>.
            Using Expectation-Maximization (EM), the model infers the hidden cluster probabilities!
          </p>
        </div>
      )}
    </div>
  );
}
