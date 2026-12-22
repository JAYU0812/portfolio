import { useState } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw, ArrowRight, CheckCircle2, XCircle, Plus, ChevronRight } from "lucide-react";

/* ============================================================================
 * TOPIC 1: Forward vs Backward Reasoning
 * ==========================================================================*/
export function ReasoningVisualizer() {
  const [mode, setMode] = useState<"forward" | "backward">("forward");
  const [step, setStep] = useState(0);

  const maxStep = 3;
  const next = () => setStep((s) => (s < maxStep ? s + 1 : 0));
  const reset = (m: "forward" | "backward") => {
    setMode(m);
    setStep(0);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            onClick={() => reset("forward")}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold border transition ${
              mode === "forward"
                ? "bg-indigo-700 text-white border-indigo-700"
                : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
            }`}
          >
            Forward (Data → Goal)
          </button>
          <button
            onClick={() => reset("backward")}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold border transition ${
              mode === "backward"
                ? "bg-emerald-700 text-white border-emerald-700"
                : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
            }`}
          >
            Backward (Goal → Data)
          </button>
        </div>
        <div className="flex gap-2">
          <button
            onClick={next}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800"
          >
            <Play className="w-3.5 h-3.5" />
            {step === maxStep ? "Restart" : `Step ${step + 1} / ${maxStep}`}
          </button>
          <button
            onClick={() => setStep(0)}
            className="p-1.5 rounded-lg border border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Visual Flow */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center bg-slate-50 border border-slate-200 rounded-xl p-5">
        {/* Facts */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Known Facts</div>
          {["Patient has Fever", "Patient has Cough"].map((f, idx) => {
            const active =
              (mode === "forward" && step >= 1) ||
              (mode === "backward" && step >= 3);
            return (
              <motion.div
                key={idx}
                animate={{
                  scale: active ? 1.03 : 1,
                  borderColor: active ? "#4338ca" : "#cbd5e1",
                  backgroundColor: active ? "#eef2ff" : "#ffffff",
                }}
                className="p-3 rounded-lg border-2 text-sm font-medium flex items-center justify-between"
              >
                <span>{f}</span>
                {active && <CheckCircle2 className="w-4 h-4 text-indigo-700" />}
              </motion.div>
            );
          })}
        </div>

        {/* Rule */}
        <div className="flex flex-col items-center justify-center space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">IF–THEN Rule</div>
          <motion.div
            animate={{
              scale: step >= 2 ? 1.04 : 1,
              borderColor: step >= 2 ? "#b45309" : "#cbd5e1",
              backgroundColor: step >= 2 ? "#fffbeb" : "#ffffff",
            }}
            className="w-full p-3.5 rounded-lg border-2 text-center text-sm font-semibold"
          >
            IF Fever AND Cough
            <br />
            <span className="text-amber-700">THEN Patient has Flu</span>
          </motion.div>
          <div className="text-xs text-slate-600 font-medium">
            {mode === "forward" ? "Direction: Left → Right" : "Direction: Right → Left"}
          </div>
        </div>

        {/* Goal */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Conclusion / Goal</div>
          {(() => {
            const active =
              (mode === "forward" && step >= 3) ||
              (mode === "backward" && step >= 1);
            return (
              <motion.div
                animate={{
                  scale: active ? 1.04 : 1,
                  borderColor: active ? "#047857" : "#cbd5e1",
                  backgroundColor: active ? "#ecfdf5" : "#ffffff",
                }}
                className="p-4 rounded-lg border-2 text-sm font-bold text-center"
              >
                {mode === "backward" && step < 3 ? "Goal: Patient has Flu?" : "Patient has Flu!"}
              </motion.div>
            );
          })()}
        </div>
      </div>

      <div className="text-sm bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-slate-700">
        <span className="font-bold text-slate-900">What is happening: </span>
        {mode === "forward" && step === 0 && "Click Step 1 to start from known symptoms (Data-Driven)."}
        {mode === "forward" && step === 1 && "Step 1: We observe the known facts: Fever = TRUE and Cough = TRUE."}
        {mode === "forward" && step === 2 && "Step 2: Both conditions match the IF-THEN rule, so the rule fires!"}
        {mode === "forward" && step === 3 && "Step 3: Forward Chaining concludes: Patient has Flu."}
        {mode === "backward" && step === 0 && "Click Step 1 to start from the Goal hypothesis (Goal-Driven)."}
        {mode === "backward" && step === 1 && "Step 1: We start with the question: 'Does the patient have Flu?'"}
        {mode === "backward" && step === 2 && "Step 2: Look up the rule for Flu -> it needs Fever AND Cough as subgoals."}
        {mode === "backward" && step === 3 && "Step 3: Both Fever and Cough are confirmed in Facts -> Goal is PROVED!"}
      </div>
    </div>
  );
}

/* ============================================================================
 * TOPIC 2: Non-Monotonic Reasoning
 * ==========================================================================*/
export function NonMonotonicVisualizer() {
  const [isPenguin, setIsPenguin] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-semibold text-slate-700">
          Live Belief Retraction Demo (Default Reasoning & TMS)
        </div>
        <button
          onClick={() => setIsPenguin((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition ${
            isPenguin
              ? "bg-slate-800 text-white hover:bg-slate-700"
              : "bg-amber-600 text-white hover:bg-amber-700"
          }`}
        >
          {isPenguin ? <RotateCcw className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          {isPenguin ? "Remove Exception (Reset)" : "Add New Fact: Tweety is a Penguin"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center bg-slate-50 border border-slate-200 rounded-xl p-5">
        <div className="space-y-2">
          <div className="p-3 rounded-lg bg-white border-2 border-indigo-600 text-sm font-semibold">
            Fact 1: Tweety is a Bird
          </div>
          <div className="p-3 rounded-lg bg-white border border-slate-300 text-xs text-slate-700">
            Default Rule: Usually, birds can fly.
          </div>
          {isPenguin && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-lg bg-amber-50 border-2 border-amber-600 text-sm font-semibold text-amber-900"
            >
              New Fact: Tweety is a Penguin (Penguins cannot fly!)
            </motion.div>
          )}
        </div>

        <div className="flex justify-center">
          <ArrowRight className="w-6 h-6 text-slate-400 hidden md:block" />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Current Conclusion</div>
          <motion.div
            animate={{
              borderColor: isPenguin ? "#dc2626" : "#047857",
              backgroundColor: isPenguin ? "#fef2f2" : "#ecfdf5",
            }}
            className="p-4 rounded-xl border-2 text-center"
          >
            <div className="flex items-center justify-center gap-2 font-bold text-base">
              {isPenguin ? (
                <>
                  <XCircle className="w-5 h-5 text-red-600" />
                  <span className="line-through text-red-700">Tweety Can Fly</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                  <span className="text-emerald-800">Tweety Can Fly = TRUE</span>
                </>
              )}
            </div>
            {isPenguin && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-2 text-sm font-bold text-red-800"
              >
                Retracted! Tweety Cannot Fly = FALSE
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * TOPIC 3: Certainty Factor (CF)
 * ==========================================================================*/
export function CertaintyFactorVisualizer() {
  const [mb, setMb] = useState(0.8);
  const [md, setMd] = useState(0.1);
  const cf = Number((mb - md).toFixed(2));
  const pct = Math.round(((cf + 1) / 2) * 100);

  return (
    <div className="space-y-4 bg-slate-50 border border-slate-200 rounded-xl p-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="flex justify-between text-sm font-semibold text-slate-700 mb-1">
            <span>Measure of Belief (MB) — Evidence FOR</span>
            <span className="text-emerald-700">{mb.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={mb}
            onChange={(e) => setMb(parseFloat(e.target.value))}
            className="w-full accent-emerald-700"
          />
        </div>
        <div>
          <label className="flex justify-between text-sm font-semibold text-slate-700 mb-1">
            <span>Measure of Disbelief (MD) — Evidence AGAINST</span>
            <span className="text-red-700">{md.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={md}
            onChange={(e) => setMd(parseFloat(e.target.value))}
            className="w-full accent-red-600"
          />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-semibold text-slate-700">
            Formula: <span className="font-mono bg-slate-100 px-2 py-0.5 rounded">CF = MB - MD = {mb.toFixed(2)} - {md.toFixed(2)}</span>
          </div>
          <div className={`text-lg font-bold ${cf > 0 ? "text-emerald-700" : cf < 0 ? "text-red-700" : "text-slate-600"}`}>
            CF = {cf > 0 ? `+${cf}` : cf}
          </div>
        </div>
        <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
          <motion.div
            animate={{ width: `${pct}%` }}
            className={`h-full ${cf >= 0 ? "bg-emerald-600" : "bg-red-500"}`}
          />
        </div>
        <div className="flex justify-between text-xs font-medium text-slate-500">
          <span>-1.0 (Definitely False)</span>
          <span>0.0 (Unknown)</span>
          <span>+1.0 (Definitely True)</span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * TOPIC 4: Unification & WFF to CNF Stepper
 * ==========================================================================*/
export function UnificationCnfVisualizer() {
  const [unified, setUnified] = useState(false);
  const [cnfStep, setCnfStep] = useState(0);

  const cnfSteps = [
    { label: "Original WFF", expr: "∀x (Human(x) → Mortal(x))", note: "Start with logic sentence using arrow (→) and quantifier (∀)." },
    { label: "1. Remove Arrow (→)", expr: "∀x (~Human(x) ∨ Mortal(x))", note: "Replace A → B with ~A ∨ B." },
    { label: "2. Push ~ Inward", expr: "∀x (~Human(x) ∨ Mortal(x))", note: "Negation (~) already sits directly on Human(x)." },
    { label: "3. Drop ∀ & Split", expr: "~Human(x) ∨ Mortal(x)", note: "Drop universal quantifier (∀); ready for Resolution!" },
  ];

  return (
    <div className="space-y-4">
      {/* Unification Demo */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-slate-800">Part A: Unification Matcher</span>
          <button
            onClick={() => setUnified((u) => !u)}
            className="px-3 py-1 rounded-lg text-xs font-semibold bg-indigo-700 text-white hover:bg-indigo-800"
          >
            {unified ? "Reset Match" : "Run Unification"}
          </button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-sm">
          <div className="px-3 py-2 bg-white border border-slate-300 rounded-lg">
            Loves(Mary, <span className={unified ? "bg-amber-200 px-1 rounded font-bold" : "text-indigo-700 font-bold"}>{unified ? "John" : "x"}</span>)
          </div>
          <span className="font-sans font-bold text-slate-500">unifies with</span>
          <div className="px-3 py-2 bg-white border border-slate-300 rounded-lg">
            Loves(Mary, <span className="bg-emerald-100 px-1 rounded font-bold text-emerald-800">John</span>)
          </div>
          {unified && (
            <motion.span
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="px-2.5 py-1 bg-emerald-700 text-white rounded-md font-sans text-xs font-bold"
            >
              Substitution: {"{ x = John }"}
            </motion.span>
          )}
        </div>
      </div>

      {/* CNF Stepper */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-slate-800">Part B: WFF to Clause Form (CNF) Stepper</span>
          <button
            onClick={() => setCnfStep((s) => (s + 1) % cnfSteps.length)}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800"
          >
            Next Step <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="p-3 bg-white border border-slate-200 rounded-lg">
          <div className="text-xs font-bold text-indigo-700">{cnfSteps[cnfStep].label}</div>
          <div className="font-mono text-base font-bold text-slate-900 my-1">{cnfSteps[cnfStep].expr}</div>
          <div className="text-xs text-slate-600">{cnfSteps[cnfStep].note}</div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * TOPIC 5: Resolution Proof Step-by-Step
 * ==========================================================================*/
export function ResolutionVisualizer() {
  const [step, setStep] = useState(0);
  const steps = [
    { left: "Loves(Mary, John)", right: "~Loves(Mary, x) ∨ FootballStar(x)", result: "FootballStar(John)", cancelled: "Loves(Mary, John)" },
    { left: "FootballStar(John)", right: "Play(x) ∨ ~FootballStar(x)", result: "Play(John)", cancelled: "FootballStar(John)" },
    { left: "Play(John)", right: "~Student(x) ∨ Pass(x) ∨ ~Play(x) + Student(John)", result: "Pass(John)", cancelled: "Play(John)" },
    { left: "~Study(John) + Student(John)", right: "~Student(x) ∨ Study(x) ∨ ~Pass(x)", result: "~Pass(John)", cancelled: "Study / Student" },
    { left: "Pass(John)", right: "~Pass(John)", result: "NIL (Contradiction!)", cancelled: "Pass(John)" },
  ];

  return (
    <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-slate-800">Step-by-Step Resolution Refutation</span>
        <div className="flex gap-2">
          <button
            onClick={() => setStep((s) => (s < steps.length ? s + 1 : 0))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-700 text-white hover:bg-indigo-800"
          >
            <Play className="w-3.5 h-3.5" />
            {step === steps.length ? "Restart Proof" : `Resolve Step ${step + 1} / ${steps.length}`}
          </button>
          <button
            onClick={() => setStep(0)}
            className="p-1.5 rounded-lg border border-slate-300 bg-white text-slate-600"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {steps.slice(0, step).map((st, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-3 bg-white border border-slate-200 rounded-lg text-xs md:text-sm flex flex-wrap items-center gap-2"
          >
            <span className="font-bold text-slate-500">#{idx + 1}</span>
            <span className="font-mono bg-slate-100 px-2 py-0.5 rounded">{st.left}</span>
            <span className="font-bold text-slate-400">+</span>
            <span className="font-mono bg-slate-100 px-2 py-0.5 rounded">{st.right}</span>
            <ArrowRight className="w-4 h-4 text-slate-400" />
            <span className={`font-mono font-bold px-2 py-0.5 rounded ${idx === steps.length - 1 ? "bg-emerald-700 text-white" : "bg-indigo-50 text-indigo-800"}`}>
              {st.result}
            </span>
            <span className="text-xs text-red-600 ml-auto">(cancelled: {st.cancelled})</span>
          </motion.div>
        ))}
        {step === 0 && (
          <div className="text-sm text-slate-600 py-3 text-center">
            Click <b>Resolve Step 1</b> to watch opposite clauses cancel out until we reach <b>NIL</b>!
          </div>
        )}
      </div>
    </div>
  );
}
