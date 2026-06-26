import clsx from 'clsx';
import type { Tier } from '../../types';
import { getTierBadgeClasses } from '../../utils/tierHelpers';

interface BadgeProps {
  tier?: Tier;
  label?: string;
  className?: string;
}

export function TierBadge({ tier, label, className }: BadgeProps) {
  if (!tier && !label) return null;
  return (
    <span className={clsx(getTierBadgeClasses(tier ?? ''), className)}>
      {label ?? tier}
    </span>
  );
}

interface WorthBadgeProps { worth: string }

export function WorthBadge({ worth }: WorthBadgeProps) {
  if (worth !== 'High Potential') return null;
  return (
    <span className="text-xs font-semibold text-green-600">↑ High Potential</span>
  );
}
