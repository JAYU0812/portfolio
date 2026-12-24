import {
  Download,
  Keyboard,
  Languages,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Terminal,
  BookOpen,
  Sliders,
  PlayCircle,
} from "lucide-react";
import SEO from "../components/SEO";

export default function IndicKeyboard() {
  const features = [
    {
      icon: Languages,
      title: "English → Gujarati & Hindi",
      desc: "Type in English, Hinglish, or Gujlish and get instant Gujarati and Hindi word suggestions or full-canvas conversion.",
    },
    {
      icon: Keyboard,
      title: "Works Across All Windows Apps",
      desc: "Type directly inside Notepad, Chrome, Word, WhatsApp Desktop, or VS Code using the non-focus-stealing floating bar.",
    },
    {
      icon: Sparkles,
      title: "Smart Auto Detect & Context",
      desc: "Detects Hinglish vs Gujlish automatically, corrects variant spellings (keem → કેમ, kese → कैसे), and predicts next words.",
    },
    {
      icon: BookOpen,
      title: "Custom Dictionary & Shortcuts",
      desc: "Save personal names and text-expansion shortcuts (gm → Good morning, kemcho → કેમ છો?) in a local SQLite database.",
    },
    {
      icon: Sliders,
      title: "Typing Notepad Canvas",
      desc: "Dedicated light-theme Notepad Canvas with one-click Gujarati/Hindi conversion, font sizing, Copy All, and Save .txt.",
    },
    {
      icon: ShieldCheck,
      title: "100% Offline & Privacy-First",
      desc: "Zero cloud calls, zero keystroke logging, and no internet connection required after downloading the executable.",
    },
  ];

  const shortcuts = [
    ["Ctrl + Space / F9", "Switch mode (Gujarati / Hindi / Auto Detect / Off)"],
    ["Space", "Commit highlighted suggestion + space"],
    ["1 – 7 or Click", "Pick a specific suggestion from the bar"],
    ["Up / Down", "Move highlight across suggestions"],
    ["Tab", "Keep raw English word as typed"],
    ["Esc", "Clear current word buffer"],
  ];

  return (
    <>
      <SEO
        title="Indic Keyboard for Windows — English to Gujarati & Hindi | Jay Soni"
        description="Download IndicKeyboard.exe for Windows 10/11: offline English, Hinglish, and Gujlish to Gujarati and Hindi typing keyboard with live word suggestions and Notepad Canvas."
        canonicalPath="/indickeyboard"
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Hero Card */}
        <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
            <div className="flex items-start gap-5">
              <img
                src="/downloads/indickeyboard-logo.png"
                alt="Indic Keyboard Logo"
                className="w-20 h-20 rounded-2xl border border-black/10 shadow-sm object-cover shrink-0"
              />
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-2">
                  Windows 10 / 11 &bull; 100% Offline &bull; v2.0
                </span>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#121316] tracking-tight">
                  Indic Keyboard
                </h1>
                <p className="text-sm sm:text-base text-[#4B5563] mt-1.5 max-w-xl">
                  Type in English, Hinglish, or Gujlish and get instant{" "}
                  <strong className="text-[#059669]">Gujarati (ગુજરાતી)</strong> and{" "}
                  <strong className="text-[#EA580C]">Hindi (हिन्दी)</strong> word suggestions
                  anywhere on Windows, plus a built-in Typing Notepad Canvas.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-stretch sm:items-end gap-2 w-full md:w-auto shrink-0">
              <a
                href="/downloads/IndicKeyboard.exe"
                download="IndicKeyboard.exe"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-base shadow-sm transition-colors"
              >
                <Download className="w-5 h-5" />
                Download IndicKeyboard.exe
              </a>
              <span className="text-xs text-[#656A76] text-center sm:text-right">
                Standalone .exe &bull; ~45.5 MB &bull; No installation required
              </span>
            </div>
          </div>

          {/* Quick Modes Preview */}
          <div className="mt-8 pt-6 border-t border-black/10 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3">
              <div className="text-xs font-bold text-emerald-700">GU Mode</div>
              <div className="text-sm font-semibold text-[#121316] mt-0.5">
                English → Gujarati
              </div>
            </div>
            <div className="rounded-xl bg-orange-50 border border-orange-200 px-4 py-3">
              <div className="text-xs font-bold text-orange-700">HI Mode</div>
              <div className="text-sm font-semibold text-[#121316] mt-0.5">
                English → Hindi
              </div>
            </div>
            <div className="rounded-xl bg-blue-50 border border-blue-200 px-4 py-3">
              <div className="text-xs font-bold text-blue-700">Auto Detect</div>
              <div className="text-sm font-semibold text-[#121316] mt-0.5">
                Smart HI + GU
              </div>
            </div>
            <div className="rounded-xl bg-slate-100 border border-slate-200 px-4 py-3">
              <div className="text-xs font-bold text-slate-600">Off</div>
              <div className="text-sm font-semibold text-[#121316] mt-0.5">
                Standard English
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-xl border border-black/10 bg-white p-5 shadow-sm"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FEF3C7] text-[#92400E] flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold text-[#121316]">{feat.title}</h2>
                <p className="text-sm text-[#4B5563] mt-1.5 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </section>

        {/* How to Use & Shortcuts */}
        <section className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-black/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#121316] flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-[#059669]" />
              How to Run on Windows
            </h2>
            <ol className="space-y-3 text-sm text-[#4B5563] list-decimal list-inside">
              <li>
                Click <strong>Download IndicKeyboard.exe</strong> above to save the file.
              </li>
              <li>
                Double-click <code className="px-1.5 py-0.5 bg-slate-100 rounded">IndicKeyboard.exe</code> to open the{" "}
                <strong>Typing Notepad Canvas</strong> (no setup wizard needed).
              </li>
              <li>
                If Windows SmartScreen appears on first launch, click{" "}
                <strong>More info</strong> → <strong>Run anyway</strong>.
              </li>
              <li>
                Choose <strong>English → Gujarati</strong>, <strong>English → Hindi</strong>, or{" "}
                <strong>Auto Detect</strong> and start typing anywhere on Windows.
              </li>
            </ol>
          </div>

          <div className="rounded-xl border border-black/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#121316] flex items-center gap-2 mb-4">
              <Terminal className="w-5 h-5 text-[#C27803]" />
              Keyboard Shortcuts
            </h2>
            <div className="divide-y divide-black/5">
              {shortcuts.map(([key, action]) => (
                <div key={key} className="py-2 flex items-center justify-between gap-4 text-sm">
                  <kbd className="px-2 py-1 rounded bg-slate-100 border border-slate-200 font-mono text-xs font-semibold text-[#121316] shrink-0">
                    {key}
                  </kbd>
                  <span className="text-[#4B5563] text-right">{action}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Download & Setup Video Guide */}
        <section className="mt-10 rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h2 className="text-lg font-bold text-[#121316] flex items-center gap-2">
              <PlayCircle className="w-5 h-5 text-[#059669]" />
              How to Download &amp; Run (Video Guide)
            </h2>
            <span className="text-xs text-[#656A76]">
              Watch this quick walkthrough if Windows SmartScreen prompts on first launch
            </span>
          </div>
          <div className="rounded-xl overflow-hidden border border-black/10 bg-slate-950">
            <video
              controls
              playsInline
              preload="metadata"
              className="w-full max-h-[540px] object-contain"
              src="/downloads/indickeyboard-guide.mp4"
            >
              Your browser does not support the video tag.{" "}
              <a href="/downloads/indickeyboard-guide.mp4" className="underline text-emerald-400">
                Download the video guide
              </a>
              .
            </video>
          </div>
        </section>
      </main>
    </>
  );
}
