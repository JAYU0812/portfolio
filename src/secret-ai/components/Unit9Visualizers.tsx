import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, StepForward, Terminal } from 'lucide-react';

// 1. Prolog Query, Unification & Backtracking Tracer (Unit 9 Q1-Q7)
export function PrologQueryVisualizer() {
  const [step, setStep] = useState(0);
  const trace = [
    'Knowledge Base loaded: parent(tom, bob). parent(tom, liz). parent(bob, ann).',
    'Query: ?- parent(tom, X). → Unifies with Fact 1 → X = bob!',
    'User presses ";" (Backtrack) → Rewinds to choice point → Unifies with Fact 2 → X = liz!',
    'User presses ";" again → No more matching facts → false (fails).',
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setStep((s) => Math.min(trace.length - 1, s + 1))}
            disabled={step >= trace.length - 1}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40"
          >
            <StepForward className="h-3.5 w-3.5" />
            {step === 0 ? 'Run Query' : 'Backtrack (;)'}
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
          Step {step + 1} / {trace.length}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <pre className="rounded-xl border border-stone-200 bg-stone-900 p-4 font-mono text-xs text-emerald-300 overflow-x-auto">
          {`% Facts\nparent(tom, bob).\nparent(tom, liz).\nparent(bob, ann).\n\n% Query\n?- parent(tom, X).`}
        </pre>
        <div className="flex flex-col justify-center rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-xs text-indigo-950">
          <div className="mb-1 flex items-center gap-1.5 font-bold">
            <Terminal className="h-3.5 w-3.5 text-indigo-600" />
            Prolog Engine Trace
          </div>
          <p>{trace[step]}</p>
        </div>
      </div>
    </div>
  );
}

// 2. "=" (Unification) vs "is" (Arithmetic) Lab (Unit 9 Q8, Q9, Q19)
export function PrologArithVisualizer() {
  const [op, setOp] = useState<'eq' | 'is' | 'fact'>('eq');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setOp('eq')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            op === 'eq' ? 'bg-indigo-600 text-white' : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          X = 2 + 3 (Unification)
        </button>
        <button
          onClick={() => setOp('is')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            op === 'is' ? 'bg-emerald-600 text-white' : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          X is 2 + 3 (Arithmetic)
        </button>
        <button
          onClick={() => setOp('fact')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            op === 'fact' ? 'bg-amber-600 text-white' : 'border border-stone-300 bg-white text-stone-700'
          }`}
        >
          Factorial Trace: fact(3, F)
        </button>
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 font-mono text-xs space-y-2">
        {op === 'eq' && (
          <>
            <div className="text-stone-700">Query: ?- X = 2 + 3.</div>
            <div className="font-bold text-indigo-700">Output: X = 2+3  (Treats 2+3 as a symbolic structure, NO math evaluated!)</div>
          </>
        )}
        {op === 'is' && (
          <>
            <div className="text-stone-700">Query: ?- X is 2 + 3.</div>
            <div className="font-bold text-emerald-700">Output: X = 5  (Evaluates right-hand arithmetic expression and binds X!)</div>
          </>
        )}
        {op === 'fact' && (
          <div className="space-y-1 text-stone-800">
            <div>fact(3, F) → calls fact(2, F1) → calls fact(1, F2) → calls fact(0, 1)</div>
            <div className="font-bold text-amber-800">Unwinds: F2 is 1*1=1 → F1 is 2*1=2 → F is 3*2 = 6!</div>
          </div>
        )}
      </div>
    </div>
  );
}

// 3. Prolog [Head | Tail] List Slicer & Programs (Unit 9 Q10-Q15, Q17, Q18)
const LIST_PROGS = [
  { name: 'member(X, L)', code: 'member(X, [X|_]).\nmember(X, [_|T]) :- member(X, T).', io: '?- member(20, [10,20,30]). → true' },
  { name: 'sum(L, S)', code: 'sum([], 0).\nsum([H|T], S) :- sum(T, S1), S is H + S1.', io: '?- sum([10,20,30], S). → S = 60' },
  { name: 'max(L, M)', code: 'max([X], X).\nmax([H|T], M) :- max(T, M1), (H > M1 -> M = H ; M = M1).', io: '?- max([10,30,20], M). → M = 30' },
  { name: 'reverse(L, R)', code: 'rev([], []).\nrev([H|T], R) :- rev(T, RT), append(RT, [H], R).', io: '?- rev([1,2,3], R). → R = [3,2,1]' },
  { name: 'intersect(A, B, R)', code: 'intersect([], _, []).\nintersect([H|T], B, [H|R]) :- member(H, B), !, intersect(T, B, R).\nintersect([_|T], B, R) :- intersect(T, B, R).', io: '?- intersect([1,2,3],[2,3,4],R). → R = [2,3]' },
  { name: 'merge(A, B, R)', code: 'merge([], L, L).\nmerge(L, [], L).\nmerge([H1|T1],[H2|T2],[H1|R]) :- H1=<H2, !, merge(T1,[H2|T2],R).\nmerge([H1|T1],[H2|T2],[H2|R]) :- merge([H1|T1],T2,R).', io: '?- merge([1,3],[0,2],L). → L = [0,1,2,3]' },
];

export function PrologListVisualizer() {
  const [list, setList] = useState([10, 20, 30, 40]);
  const [progIdx, setProgIdx] = useState(0);

  const head = list[0];
  const tail = list.slice(1);

  return (
    <div className="space-y-4">
      {/* Interactive [H | T] Slicer */}
      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-bold text-stone-700">
            Interactive [Head | Tail] List Peeler
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => list.length > 0 && setList(tail)}
              disabled={list.length === 0}
              className="rounded-lg bg-indigo-600 px-3 py-1 text-xs font-medium text-white disabled:opacity-40"
            >
              Recurse on Tail (T)
            </button>
            <button
              onClick={() => setList([10, 20, 30, 40])}
              className="rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-xs text-stone-700"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="rounded-lg bg-white px-3 py-1.5 border border-stone-200">
            List = [{list.join(', ')}]
          </span>
          <span>→</span>
          {list.length > 0 ? (
            <>
              <motion.span
                key={`h-${list.length}`}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="rounded-lg bg-emerald-100 px-3 py-1.5 font-bold text-emerald-900 border border-emerald-300"
              >
                Head (H) = {head}
              </motion.span>
              <span className="rounded-lg bg-indigo-100 px-3 py-1.5 font-bold text-indigo-900 border border-indigo-300">
                Tail (T) = [{tail.join(', ')}]
              </span>
            </>
          ) : (
            <span className="rounded-lg bg-amber-100 px-3 py-1.5 font-bold text-amber-900">
              Empty List [] — Base Case Reached!
            </span>
          )}
        </div>
      </div>

      {/* Program Switcher */}
      <div className="flex flex-wrap gap-1.5">
        {LIST_PROGS.map((p, i) => (
          <button
            key={p.name}
            onClick={() => setProgIdx(i)}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
              progIdx === i
                ? 'bg-stone-900 text-white'
                : 'border border-stone-200 bg-white text-stone-700'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>
      <pre className="rounded-xl bg-stone-900 p-3.5 font-mono text-xs text-emerald-300 overflow-x-auto">
        {LIST_PROGS[progIdx].code}
      </pre>
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 font-mono text-xs text-emerald-900">
        {LIST_PROGS[progIdx].io}
      </div>
    </div>
  );
}

// 4. Travelling Salesman Problem (Unit 9 Q16)
export function TspVisualizer() {
  const [step, setStep] = useState(0);
  const tour = [
    { path: 'A', cost: 0, note: 'Start at City A.' },
    { path: 'A → B (10)', cost: 10, note: 'Nearest unvisited neighbor from A is B (cost 10).' },
    { path: 'A → B → D (10+25)', cost: 35, note: 'Nearest unvisited from B is D (cost 25).' },
    { path: 'A → B → D → C (35+30)', cost: 65, note: 'Only unvisited city left is C (cost 30).' },
    { path: 'A → B → D → C → A (65+15 = 80)', cost: 80, note: 'Return home to A (cost 15). Total Tour Cost = 80!' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setStep((s) => Math.min(tour.length - 1, s + 1))}
            disabled={step >= tour.length - 1}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40"
          >
            <StepForward className="h-3.5 w-3.5" />
            Next City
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
          Cost: {tour[step].cost}
        </span>
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 text-xs space-y-2">
        <div className="font-mono font-bold text-stone-900">{tour[step].path}</div>
        <div className="text-stone-700">{tour[step].note}</div>
      </div>
    </div>
  );
}

// 5. Prolog Terms Dictionary (Unit 9 Q20)
const TERMS = [
  { term: 'Clauses', def: 'Facts and rules that make up a Prolog program (every line ending with ".").' },
  { term: 'Predicates', def: 'Named relationships with arguments, e.g., parent(X, Y) has arity 2.' },
  { term: 'Domains', def: 'Data types of arguments (integer, symbol, string) used in Turbo/Visual Prolog.' },
  { term: 'Goal', def: 'The query/question you ask Prolog to prove (e.g., ?- mortal(socrates).).' },
  { term: 'Cut (!)', def: 'Freezes choices made so far and blocks backtracking past "!".' },
  { term: 'Fail', def: 'Always fails; forces Prolog to backtrack and try the next matching clause.' },
  { term: 'Inference Engine', def: 'Prolog’s built-in solver using Unification + Backward Chaining + DFS.' },
];

export function PrologTermsVisualizer() {
  const [idx, setIdx] = useState(0);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {TERMS.map((t, i) => (
          <button
            key={t.term}
            onClick={() => setIdx(i)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
              idx === i
                ? 'bg-indigo-600 text-white'
                : 'border border-stone-200 bg-white text-stone-700'
            }`}
          >
            {t.term}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 text-xs text-indigo-950">
        <strong>{TERMS[idx].term}: </strong>
        {TERMS[idx].def}
      </div>
    </div>
  );
}
