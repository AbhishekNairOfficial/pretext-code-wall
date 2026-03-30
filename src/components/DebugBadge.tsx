import { useState, useEffect, type RefObject } from 'react';
import type { CardMetrics } from '../hooks/usePretextLayout';
import type { DashboardCardDef } from '../data/dashboard';
import { estimateCardHeight, estimateExpandedCardHeight } from '../hooks/useMasonryColumns';

interface DebugBadgeProps {
  metrics: CardMetrics;
  card: DashboardCardDef;
  cardRef: RefObject<HTMLDivElement | null>;
  isExpanded: boolean;
  /** Total layout height driven by placement (clamped / expanded). */
  predictedLayoutHeight?: number;
}

export function DebugBadge({
  metrics,
  card,
  cardRef,
  isExpanded,
  predictedLayoutHeight,
}: DebugBadgeProps) {
  const [actualHeight, setActualHeight] = useState<number | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setActualHeight(Math.round(entry.borderBoxSize[0]?.blockSize ?? entry.contentRect.height));
      }
    });

    observer.observe(el);
    setActualHeight(Math.round(el.getBoundingClientRect().height));

    return () => observer.disconnect();
  }, [cardRef, isExpanded]);

  const baseline = isExpanded
    ? estimateExpandedCardHeight(card, metrics)
    : estimateCardHeight(card, metrics);
  const predictedCard = Math.round(predictedLayoutHeight ?? baseline);

  const predictedDesc = Math.round(
    isExpanded ? metrics.descriptionHeightWide : metrics.descriptionHeight,
  );
  const delta = actualHeight != null ? actualHeight - predictedCard : null;
  const absDelta = delta != null ? Math.abs(delta) : null;

  return (
    <div
      className="absolute top-2 right-2 z-10 max-w-[11rem] rounded-lg bg-black/80 px-2.5 py-2 font-mono text-[10px] leading-tight backdrop-blur-sm"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="text-surface-400">
        desc: <span className="text-emerald-400">{predictedDesc}px</span> &middot;{' '}
        {isExpanded ? metrics.descriptionLineCountWide : metrics.descriptionLineCount}L
      </div>
      <div className="mt-0.5 text-surface-400">
        layout: <span className="text-indigo-400">{predictedCard}px</span> pred
      </div>
      {actualHeight != null && (
        <div className="mt-0.5 text-surface-400">
          actual: <span className="text-surface-200">{actualHeight}px</span>
        </div>
      )}
      {absDelta != null && (
        <div
          className={`mt-0.5 ${absDelta <= 2 ? 'text-emerald-400' : absDelta <= 10 ? 'text-amber-400' : 'text-red-400'}`}
        >
          {'\u0394'} {delta! > 0 ? '+' : ''}
          {delta}px
        </div>
      )}
    </div>
  );
}
