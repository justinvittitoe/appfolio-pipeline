import type { Tier } from '../types';

export function getTierBadgeClasses(tier: Tier): string {
  const base = 'text-xs font-semibold px-2 py-0.5 rounded border';
  switch (tier) {
    case 'Tier 1': return `${base} bg-amber-50 text-amber-800 border-amber-200`;
    case 'Tier 2': return `${base} bg-blue-50 text-blue-800 border-blue-200`;
    case 'Tier 3': return `${base} bg-gray-100 text-gray-600 border-gray-200`;
    case 'Tier 4': return `${base} bg-purple-50 text-purple-800 border-purple-200`;
    default:       return `${base} bg-red-50 text-red-700 border-red-200`;
  }
}

export function getTierNumber(tier: string): number {
  return parseInt(tier.replace(/\D/g, '')) || 99;
}

export function getWorthColor(worth: string): string {
  switch (worth) {
    case 'High Potential': return 'text-green-600';
    case 'Working': return 'text-blue-600';
    case 'Nurture': return 'text-yellow-600';
    case 'Difficult': return 'text-red-500';
    default: return 'text-gray-400';
  }
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function formatRelativeDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return date.toLocaleDateString();
}
