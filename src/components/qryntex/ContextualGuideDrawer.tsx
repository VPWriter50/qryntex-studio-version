import { useEffect } from 'react';
import { X, BookOpen, CheckCircle2, AlertTriangle, Ban, ArrowRight } from 'lucide-react';
import { CONTEXTUAL_GUIDES } from '../../data/qryntexGuides';
import { DivisionId } from '../../types/qryntex';
import { CapabilityBadge } from './DesignSystem';

interface ContextualGuideDrawerProps {
  guideId: string | null;
  onClose: () => void;
  onNavigate: (division: DivisionId, subView?: string) => void;
}

export function ContextualGuideDrawer({
  guideId,
  onClose,
  onNavigate,
}: ContextualGuideDrawerProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && guideId) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [guideId, onClose]);

  if (!guideId) return null;

  const guide = CONTEXTUAL_GUIDES[guideId] ?? CONTEXTUAL_GUIDES['dashboard-overview'];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-drawer-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-xl flex-col bg-[#FFFFFF] dark:bg-[#0B1120] border-l border-[#E2E8F0] dark:border-[#1E293B] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] dark:border-[#1E293B] px-6 py-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#3B82F6]">
              <BookOpen className="h-4 w-4" />
              <span>How to Use This Feature · Contextual Guide</span>
            </div>
            <h2
              id="guide-drawer-title"
              className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
            >
              {guide.title}
            </h2>
            <CapabilityBadge status={guide.capability} context={guide.networkOrStorage} />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contextual guide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 12-Part Patient Walkthrough */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 text-xs leading-relaxed">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] p-3.5 space-y-1">
              <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                1. What is this feature?
              </div>
              <p className="text-[#475569] dark:text-[#94A3B8]">{guide.whatIsIt}</p>
            </div>
            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] p-3.5 space-y-1">
              <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                2. Why does it exist?
              </div>
              <p className="text-[#475569] dark:text-[#94A3B8]">{guide.whyItExists}</p>
            </div>
            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] p-3.5 space-y-1">
              <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                3. When should I use it?
              </div>
              <p className="text-[#475569] dark:text-[#94A3B8]">{guide.whenToUse}</p>
            </div>
            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] p-3.5 space-y-1">
              <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                4. Who is it intended for?
              </div>
              <p className="text-[#475569] dark:text-[#94A3B8]">{guide.whoIsItFor}</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              5. What do I need before starting?
            </h3>
            <ul className="space-y-1 text-[#475569] dark:text-[#94A3B8]">
              {guide.beforeStarting.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#14B8A6] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              6. What information should I enter?
            </h3>
            <p className="text-[#475569] dark:text-[#94A3B8]">{guide.whatToEnter}</p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              7. What does every important field mean?
            </h3>
            <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] rounded-lg border border-[#E2E8F0] dark:border-[#1E293B]">
              {guide.fieldDefinitions.map((f) => (
                <div key={f.field} className="p-3">
                  <div className="font-semibold text-[#0F172A] dark:text-[#E2E8F0]">{f.field}</div>
                  <div className="text-[#475569] dark:text-[#94A3B8] mt-0.5">{f.meaning}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              8. What happens when I click each major action?
            </h3>
            <div className="space-y-1.5">
              {guide.actionOutcomes.map((a) => (
                <div
                  key={a.action}
                  className="rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] p-3"
                >
                  <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">{a.action}: </span>
                  <span className="text-[#475569] dark:text-[#94A3B8]">{a.outcome}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              9. What happens after completion?
            </h3>
            <p className="text-[#475569] dark:text-[#94A3B8]">{guide.afterCompletion}</p>
          </div>

          <div className="rounded-lg border border-amber-500/30 bg-amber-500/8 p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>10. What can go wrong?</span>
            </div>
            <ul className="list-disc pl-4 space-y-1 text-amber-800 dark:text-amber-200/90">
              {guide.whatCanGoWrong.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-red-500/25 bg-red-500/6 p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-red-600 dark:text-red-400">
              <Ban className="h-3.5 w-3.5" />
              <span>11. What does this feature NOT do?</span>
            </div>
            <ul className="list-disc pl-4 space-y-1 text-[#475569] dark:text-[#CBD5E1]">
              {guide.whatItDoesNotDo.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer: 12. What should I do next? */}
        <div className="flex items-center justify-between gap-3 border-t border-[#E2E8F0] dark:border-[#1E293B] px-6 py-4 bg-[#F8FAFC] dark:bg-[#060911]">
          <div className="text-xs">
            <div className="text-[#64748B] dark:text-[#94A3B8]">12. What should I do next?</div>
            <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {guide.whatToDoNext.label}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate(guide.whatToDoNext.division, guide.whatToDoNext.subView);
              onClose();
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-3.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Go Next</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
