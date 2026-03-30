import { useState, useLayoutEffect, useRef } from 'react';
import type { DashboardCardDef } from '../data/dashboard';
import type { CardMetrics } from '../hooks/usePretextLayout';
import { useDashboardPlacements } from '../hooks/useDashboardPlacements';
import { DashboardCard } from './DashboardCard';
import { SectionShell } from './SectionShell';

interface DashboardGridProps {
  cards: DashboardCardDef[];
  metricsMap: Map<string, CardMetrics>;
  debugMode: boolean;
  expandedId: string | null;
  onToggleExpand: (id: string) => void;
  onContainerWidthChange: (width: number) => void;
}

export function DashboardGrid({
  cards,
  metricsMap,
  debugMode,
  expandedId,
  onToggleExpand,
  onContainerWidthChange,
}: DashboardGridProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useLayoutEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const update = () => {
      const w = Math.round(el.getBoundingClientRect().width);
      setContainerWidth(w);
      onContainerWidthChange(w);
    };

    const ro = new ResizeObserver(update);
    ro.observe(el);
    update();
    return () => ro.disconnect();
  }, [onContainerWidthChange]);

  const { placements, containerHeight } = useDashboardPlacements(
    cards,
    containerWidth,
    metricsMap,
    expandedId,
  );

  return (
    <SectionShell className="mb-24">
      <div ref={hostRef} className="relative w-full">
        <div
          className="relative w-full"
          style={{
            minHeight: Math.max(containerHeight, 0),
          }}
        >
          {placements.map((p, i) => (
            <DashboardCard
              key={p.card.id}
              card={p.card}
              layoutTop={p.top}
              layoutLeft={p.left}
              layoutWidth={p.width}
              layoutHeight={p.height}
              expandedHeight={p.expandedHeight}
              isExpanded={expandedId === p.card.id}
              metrics={metricsMap.get(p.card.id)}
              debugMode={debugMode}
              onToggle={() => onToggleExpand(p.card.id)}
              enterDelay={i * 0.025}
            />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
