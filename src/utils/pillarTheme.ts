import { PillarId } from '../types/superapp';

export interface PillarTheme {
  id: PillarId;
  accentHex: string;
  gradientBg: string;
  softSurface: string;
  activeTab: string;
  iconBg: string;
  iconText: string;
  borderAccent: string;
}

export const PILLAR_THEMES: Record<PillarId, PillarTheme> = {
  'pay-money': {
    id: 'pay-money',
    accentHex: '#2563EB',
    gradientBg:
      'from-[#2563EB] via-[#1D4ED8] to-[#0891B2]',
    softSurface:
      'bg-gradient-to-br from-blue-50/90 via-white to-cyan-50/80 dark:from-blue-950/35 dark:via-[#111827] dark:to-cyan-950/25',
    activeTab:
      'bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white shadow-sm',
    iconBg: 'bg-blue-100/90 dark:bg-blue-500/20',
    iconText: 'text-[#2563EB] dark:text-blue-400',
    borderAccent: 'border-blue-200/80 dark:border-blue-500/30',
  },
  'work-ops': {
    id: 'work-ops',
    accentHex: '#4F46E5',
    gradientBg:
      'from-[#4F46E5] via-[#2563EB] to-[#3B82F6]',
    softSurface:
      'bg-gradient-to-br from-indigo-50/90 via-white to-blue-50/80 dark:from-indigo-950/35 dark:via-[#111827] dark:to-blue-950/25',
    activeTab:
      'bg-gradient-to-r from-[#4F46E5] to-[#2563EB] text-white shadow-sm',
    iconBg: 'bg-indigo-100/90 dark:bg-indigo-500/20',
    iconText: 'text-[#4F46E5] dark:text-indigo-400',
    borderAccent: 'border-indigo-200/80 dark:border-indigo-500/30',
  },
  'markets-credit': {
    id: 'markets-credit',
    accentHex: '#7C3AED',
    gradientBg:
      'from-[#7C3AED] via-[#6D28D9] to-[#2563EB]',
    softSurface:
      'bg-gradient-to-br from-violet-50/90 via-white to-fuchsia-50/70 dark:from-violet-950/35 dark:via-[#111827] dark:to-fuchsia-950/20',
    activeTab:
      'bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white shadow-sm',
    iconBg: 'bg-violet-100/90 dark:bg-violet-500/20',
    iconText: 'text-[#7C3AED] dark:text-violet-400',
    borderAccent: 'border-violet-200/80 dark:border-violet-500/30',
  },
  'trust-intel': {
    id: 'trust-intel',
    accentHex: '#059669',
    gradientBg:
      'from-[#059669] via-[#0D9488] to-[#0891B2]',
    softSurface:
      'bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/80 dark:from-emerald-950/35 dark:via-[#111827] dark:to-teal-950/25',
    activeTab:
      'bg-gradient-to-r from-[#059669] to-[#0D9488] text-white shadow-sm',
    iconBg: 'bg-emerald-100/90 dark:bg-emerald-500/20',
    iconText: 'text-[#059669] dark:text-emerald-400',
    borderAccent: 'border-emerald-200/80 dark:border-emerald-500/30',
  },
  ecosystem: {
    id: 'ecosystem',
    accentHex: '#D97706',
    gradientBg:
      'from-[#D97706] via-[#EA580C] to-[#E11D48]',
    softSurface:
      'bg-gradient-to-br from-amber-50/90 via-white to-rose-50/75 dark:from-amber-950/30 dark:via-[#111827] dark:to-rose-950/20',
    activeTab:
      'bg-gradient-to-r from-[#D97706] to-[#E11D48] text-white shadow-sm',
    iconBg: 'bg-amber-100/90 dark:bg-amber-500/20',
    iconText: 'text-[#D97706] dark:text-amber-400',
    borderAccent: 'border-amber-200/80 dark:border-amber-500/30',
  },
};
