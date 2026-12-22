import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  GraduationCap,
  Lightbulb,
  Sparkles,
  Tag,
} from 'lucide-react';
import { ALL_UNITS } from './data/allUnits';
import { TopicVisualizer } from './components/VisualizerRegistry';

export default function App() {
  const [unitNum, setUnitNum] = useState<number>(1);
  const [topicId, setTopicId] = useState<string>(ALL_UNITS[0].topics[0].id);
  const [activeTag, setActiveTag] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyExamAnswer = (id: string, lines: string[]) => {
    navigator.clipboard.writeText(lines.join('\n\n'));
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const activeUnit =
    ALL_UNITS.find((u) => u.unitNumber === unitNum) ?? ALL_UNITS[0];

  const allTags = useMemo(() => {
    const tags = new Set<string>(['All']);
    activeUnit.topics.forEach((t) => t.tags.forEach((tg) => tags.add(tg)));
    return Array.from(tags);
  }, [activeUnit]);

  const filteredTopics = useMemo(() => {
    if (activeTag === 'All') return activeUnit.topics;
    return activeUnit.topics.filter((t) => t.tags.includes(activeTag));
  }, [activeUnit, activeTag]);

  const activeTopic =
    activeUnit.topics.find((t) => t.id === topicId) ?? activeUnit.topics[0];

  const totalQuestions = useMemo(
    () => ALL_UNITS.reduce((acc, u) => acc + u.topics.length, 0),
    []
  );

  const handleSelectUnit = (num: number) => {
    const nextUnit = ALL_UNITS.find((u) => u.unitNumber === num);
    if (!nextUnit) return;
    setUnitNum(num);
    setActiveTag('All');
    setTopicId(nextUnit.topics[0].id);
  };

  const handleSelectTag = (tag: string) => {
    setActiveTag(tag);
    if (tag !== 'All') {
      const first = activeUnit.topics.find((t) => t.tags.includes(tag));
      if (first) setTopicId(first.id);
    }
  };

  const currentIdx = activeUnit.topics.findIndex((t) => t.id === activeTopic.id);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-stone-900">
      {/* Top Header */}
      <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-stone-900 sm:text-lg">
                  AI Visual Interactive Study Studio
                </h1>
                <p className="text-xs text-stone-500">
                  Units 1–9 Complete Syllabus • {totalQuestions} Exam Questions
                </p>
              </div>
            </div>

            <span className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-semibold text-stone-700">
              Unit {activeUnit.unitNumber} • Q{activeTopic.number}/{activeUnit.topics.length}
            </span>
          </div>

          {/* Unit Navigation Strip */}
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
            {ALL_UNITS.map((u) => {
              const isSelected = u.unitNumber === activeUnit.unitNumber;
              return (
                <button
                  key={u.unitNumber}
                  onClick={() => handleSelectUnit(u.unitNumber)}
                  className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  Unit {u.unitNumber} ({u.topics.length})
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Left Sidebar */}
        <aside className="space-y-4 lg:col-span-4 xl:col-span-3">
          {/* Unit Overview Card */}
          <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <div className="text-xs font-bold text-indigo-700">
              {activeUnit.title}
            </div>
            <p className="mt-0.5 text-[11px] text-stone-500">
              {activeUnit.subtitle}
            </p>
          </div>

          {/* Tag Filter */}
          <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-500">
              <Tag className="h-3.5 w-3.5 text-indigo-600" />
              Filter by Tag
            </div>
            <div className="flex flex-wrap gap-1.5">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleSelectTag(tag)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                    activeTag === tag
                      ? 'bg-indigo-600 text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Topic List */}
          <nav className="rounded-2xl border border-stone-200 bg-white p-2 shadow-sm">
            <div className="px-2.5 py-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
              Questions ({filteredTopics.length})
            </div>
            <ul className="max-h-[460px] space-y-1 overflow-y-auto pr-1">
              {filteredTopics.map((topic) => {
                const isActive = topic.id === activeTopic.id;
                return (
                  <li key={topic.id}>
                    <button
                      onClick={() => setTopicId(topic.id)}
                      className={`w-full rounded-xl px-3 py-2 text-left transition ${
                        isActive
                          ? 'bg-indigo-50 text-indigo-950 ring-1 ring-indigo-200'
                          : 'text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[11px] font-bold ${
                            isActive
                              ? 'bg-indigo-600 text-white'
                              : 'bg-stone-100 text-stone-600'
                          }`}
                        >
                          {topic.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold leading-snug">
                            {topic.shortTitle}
                          </div>
                          <div className="mt-1 flex flex-wrap gap-1">
                            {topic.tags.slice(0, 2).map((tg) => (
                              <span
                                key={tg}
                                className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] text-stone-500"
                              >
                                {tg}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Main Content Stage */}
        <main className="space-y-5 lg:col-span-8 xl:col-span-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTopic.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="space-y-5"
            >
              {/* Question & Simple Meaning */}
              <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white">
                    Unit {activeUnit.unitNumber} · Q{activeTopic.number}
                  </span>
                  {activeTopic.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h2 className="text-lg font-bold leading-snug text-stone-900 sm:text-xl">
                  {activeTopic.question}
                </h2>

                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                  <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
                    <Sparkles className="h-3.5 w-3.5" />
                    Simple Meaning (Plain English)
                  </div>
                  <p className="text-sm leading-relaxed text-emerald-950">
                    {activeTopic.simpleMeaning}
                  </p>
                </div>
              </section>

              {/* Interactive Visual Animation Card */}
              <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-4 flex items-center justify-between border-b border-stone-100 pb-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-stone-700">
                    Interactive Visual Explorer
                  </h3>
                  <span className="text-xs text-stone-400">
                    Interact with controls below
                  </span>
                </div>
                <TopicVisualizer visualizerKey={activeTopic.visualizerKey} />
              </section>

              {/* What to Write in Exam (Complete Answer Guide) */}
              <section className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 pb-3">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-indigo-600" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-950">
                      What to Write in Exam (Step-by-Step Answer)
                    </h3>
                  </div>
                  <button
                    onClick={() =>
                      handleCopyExamAnswer(activeTopic.id, activeTopic.examWriteup)
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 hover:bg-indigo-100"
                  >
                    {copiedId === activeTopic.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Exam Answer
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-3">
                  {activeTopic.examWriteup.map((para, idx) => {
                    const lines = para.split('\n').filter((l) => l.trim().length > 0);
                    const isTable =
                      lines.length >= 2 && lines.every((l) => l.includes(' | '));
                    if (isTable) {
                      const rows = lines.map((l) =>
                        l.split(' | ').map((cell) => cell.trim())
                      );
                      const [header, ...body] = rows;
                      return (
                        <div
                          key={idx}
                          className="overflow-x-auto rounded-xl border border-stone-200 bg-white shadow-xs"
                        >
                          <table className="w-full border-collapse text-left text-xs sm:text-[13px]">
                            <thead className="bg-indigo-50 text-indigo-950 border-b border-indigo-200">
                              <tr>
                                {header.map((h, ci) => (
                                  <th key={ci} className="px-3.5 py-2.5 font-bold">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200">
                              {body.map((row, ri) => (
                                <tr
                                  key={ri}
                                  className={ri % 2 === 1 ? 'bg-stone-50/60' : 'bg-white'}
                                >
                                  {row.map((cell, ci) => (
                                    <td
                                      key={ci}
                                      className={`px-3.5 py-2.5 align-top leading-relaxed ${
                                        ci === 0
                                          ? 'font-semibold text-stone-900'
                                          : 'text-stone-700'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      );
                    }
                    return (
                      <div
                        key={idx}
                        className="whitespace-pre-line rounded-xl border border-stone-100 bg-[#FAF9F5] px-4 py-3 text-xs leading-relaxed text-stone-800 sm:text-[13px]"
                      >
                        {para}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Key Points & Exam Tip */}
              <div className="grid gap-5 md:grid-cols-3">
                <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm md:col-span-2">
                  <div className="mb-3 flex items-center gap-2 text-sm font-bold text-stone-800">
                    <BookOpen className="h-4 w-4 text-indigo-600" />
                    Exam Key Points
                  </div>
                  <ul className="space-y-2.5">
                    {activeTopic.keyPoints.map((kp, i) => (
                      <li
                        key={i}
                        className="rounded-lg border border-stone-100 bg-stone-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-stone-700"
                      >
                        <span className="font-bold text-stone-900">{kp.label}: </span>
                        {kp.text}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="flex flex-col justify-between rounded-2xl border border-amber-200 bg-amber-50/60 p-5 shadow-sm">
                  <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-bold text-amber-900">
                      <Lightbulb className="h-4 w-4 text-amber-600" />
                      Exam Writing Tip
                    </div>
                    <p className="text-xs leading-relaxed text-amber-950">
                      {activeTopic.examTip}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-amber-200/70 pt-3">
                    <button
                      onClick={() => {
                        if (currentIdx > 0) {
                          setTopicId(activeUnit.topics[currentIdx - 1].id);
                        }
                      }}
                      disabled={currentIdx <= 0}
                      className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-40"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      Prev
                    </button>
                    <button
                      onClick={() => {
                        if (currentIdx < activeUnit.topics.length - 1) {
                          setTopicId(activeUnit.topics[currentIdx + 1].id);
                        } else if (unitNum < ALL_UNITS.length) {
                          handleSelectUnit(unitNum + 1);
                        }
                      }}
                      disabled={
                        currentIdx === activeUnit.topics.length - 1 &&
                        unitNum === ALL_UNITS.length
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
                    >
                      {currentIdx === activeUnit.topics.length - 1 &&
                      unitNum < ALL_UNITS.length
                        ? `Unit ${unitNum + 1}`
                        : 'Next'}
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </section>
              </div>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
