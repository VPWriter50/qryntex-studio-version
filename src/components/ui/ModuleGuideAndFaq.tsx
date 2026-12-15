import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Layers,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { MODULE_GUIDES } from '../../lib/guides/moduleGuides';
import { RouteId } from '../../types/onchainone';

export function ModuleGuideAndFaq({
  route,
  onNavigate,
}: {
  route: RouteId;
  onNavigate: (r: RouteId) => void;
}) {
  const guide = MODULE_GUIDES[route] ?? MODULE_GUIDES.home;
  const [expanded, setExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState<'usecases' | 'guide' | 'faqs'>('usecases');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section
      aria-label="Feature User Guide, Use Cases and FAQs"
      className="mt-8 rounded-2xl border border-indigo-200/70 dark:border-indigo-900/50 bg-white dark:bg-slate-900 overflow-hidden"
    >
      <div className="bg-gradient-to-r from-indigo-600/10 via-cyan-500/10 to-teal-500/10 px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 min-w-0">
          <span className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-600 to-teal-600 text-white flex items-center justify-center shrink-0">
            <BookOpen className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="text-[11px] font-mono text-indigo-600 dark:text-teal-400">
              Interactive Module Guide · Real-World Use Cases · FAQs
            </div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {guide.title}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
              {guide.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{expanded ? 'Hide Guide & FAQs' : 'Show Guide & FAQs'}</span>
          {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      {expanded && (
        <div className="p-5 space-y-5">
          {/* Interactive Tab Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-950 p-1 gap-1">
              {[
                { id: 'usecases' as const, label: 'Real-World Use Cases', icon: Layers },
                { id: 'guide' as const, label: 'Step-by-Step User Guide', icon: Sparkles },
                { id: 'faqs' as const, label: `Feature FAQs (${guide.faqs.length})`, icon: HelpCircle },
              ].map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={`h-8 rounded-lg px-3 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-teal-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              {route !== 'privacy' && (
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Privacy Vault
                </button>
              )}
              {route !== 'quests' && (
                <button
                  type="button"
                  onClick={() => onNavigate('quests')}
                  className="text-xs font-semibold text-indigo-600 dark:text-teal-400 hover:underline inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Trophy className="h-3.5 w-3.5" />
                  <span>Open Genesis Testnet Campaign →</span>
                </button>
              )}
            </div>
          </div>

          {activeTab === 'usecases' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {guide.useCases.map((uc, idx) => {
                const accents = [
                  'from-indigo-500/10 to-violet-500/5 border-indigo-200 dark:border-indigo-900/60',
                  'from-teal-500/10 to-cyan-500/5 border-teal-200 dark:border-teal-900/60',
                  'from-amber-500/10 to-rose-500/5 border-amber-200 dark:border-amber-900/60',
                ];
                return (
                  <div
                    key={uc.persona}
                    className={`rounded-xl border bg-gradient-to-br p-4 flex flex-col justify-between gap-3 ${accents[idx % accents.length]}`}
                  >
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {uc.persona}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {uc.scenario}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800 space-y-2">
                      <div className="text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                        Outcome: {uc.outcome}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('guide');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Try This Flow</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'guide' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {guide.userGuideSteps.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 space-y-1"
                  >
                    <div className="text-xs font-bold text-indigo-600 dark:text-teal-400">
                      {s.step}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {s.detail}
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-violet-300/60 dark:border-violet-800/60 bg-violet-500/10 px-4 py-3 text-xs text-violet-900 dark:text-violet-200 flex items-center justify-between gap-3">
                <span>
                  <strong>Campaign Tip:</strong> {guide.testnetCampaignTip}
                </span>
              </div>
            </div>
          )}

          {activeTab === 'faqs' && (
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              {guide.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.q} className="bg-slate-50/70 dark:bg-slate-950/60">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-xs font-bold text-slate-900 dark:text-white cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
