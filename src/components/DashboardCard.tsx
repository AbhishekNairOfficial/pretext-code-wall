import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { DashboardCardDef } from '../data/dashboard';
import type { CardMetrics } from '../hooks/usePretextLayout';
import { Sparkline, MiniBarChart, DonutChart } from './charts';
import { DebugBadge } from './DebugBadge';
import { cn } from '../lib/utils';

interface DashboardCardProps {
  card: DashboardCardDef;
  layoutTop: number;
  layoutLeft: number;
  layoutWidth: number;
  layoutHeight: number;
  expandedHeight: number;
  isExpanded: boolean;
  metrics?: CardMetrics;
  debugMode: boolean;
  onToggle: () => void;
  enterDelay?: number;
}

const spring = { type: 'spring' as const, stiffness: 420, damping: 36, mass: 0.85 };

export function DashboardCard({
  card,
  layoutTop,
  layoutLeft,
  layoutWidth,
  layoutHeight,
  expandedHeight,
  isExpanded,
  metrics,
  debugMode,
  onToggle,
  enterDelay = 0,
}: DashboardCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const targetHeight = isExpanded ? expandedHeight : layoutHeight;

  useEffect(() => {
    if (!isExpanded) return;
    let cancelled = false;
    const outer = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (cancelled) return;
        cardRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'nearest',
        });
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(outer);
    };
  }, [isExpanded]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        top: layoutTop,
        left: layoutLeft,
        width: layoutWidth,
        height: targetHeight,
      }}
      transition={{
        opacity: { duration: 0.28, delay: enterDelay },
        top: spring,
        left: spring,
        width: spring,
        height: spring,
      }}
      style={{ position: 'absolute' }}
      onClick={onToggle}
      className={cn(
        'group flex h-full scroll-mt-24 cursor-pointer flex-col overflow-hidden rounded-xl border bg-surface-900 p-5 transition-colors duration-150',
        isExpanded
          ? 'z-20 border-surface-700'
          : 'z-10 border-surface-850 hover:border-surface-700',
      )}
    >
      {debugMode && metrics && (
        <DebugBadge
          metrics={metrics}
          card={card}
          cardRef={cardRef}
          isExpanded={isExpanded}
          predictedLayoutHeight={targetHeight}
        />
      )}

      <div className="mb-1.5 flex shrink-0 items-start justify-between gap-3">
        <h3 className="text-[15px] font-semibold leading-snug text-surface-100">{card.title}</h3>
        <span className="shrink-0 rounded-md bg-surface-800 px-2 py-0.5 text-[10px] font-medium text-surface-500">
          {card.category}
        </span>
      </div>

      {card.kpi && (
        <div className="mb-3 mt-1 shrink-0">
          <p className="mb-0.5 text-[11px] text-surface-500">{card.kpi.label}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold tracking-tight text-surface-50">{card.kpi.value}</span>
            <span
              className={cn(
                'text-xs font-medium',
                card.kpi.positive ? 'text-emerald-400' : 'text-red-400',
              )}
            >
              {card.kpi.change}
            </span>
          </div>
        </div>
      )}

      {card.chartType && !isExpanded && (
        <div className="mb-3 shrink-0">
          <CardChart card={card} />
        </div>
      )}

      {card.tableData && !card.chartType && !isExpanded && (
        <div className="mb-3 shrink-0">
          <MiniTable data={card.tableData.slice(0, 4)} />
        </div>
      )}

      {isExpanded ? (
        <p
          className="whitespace-pre-line text-[13px] leading-[20px] text-surface-400"
          style={{
            fontFamily: '"Geist Variable", system-ui, sans-serif',
            fontSize: '13px',
            lineHeight: '20px',
          }}
        >
          {card.description}
        </p>
      ) : (
        <p
          className={cn(
            'text-[13px] leading-[20px] text-surface-400',
            metrics?.collapsedTruncated && 'whitespace-pre-line',
          )}
          style={{
            fontFamily: '"Geist Variable", system-ui, sans-serif',
            fontSize: '13px',
            lineHeight: '20px',
          }}
        >
          {metrics?.collapsedDisplayText ?? card.description}
          {metrics?.collapsedTruncated && (
            <>
              {' '}
              <span className="font-semibold text-accent transition-colors hover:text-accent-muted">
                Show more
              </span>
            </>
          )}
        </p>
      )}

      {isExpanded && (
        <div className="shrink-0 overflow-hidden">
          <div className="mt-4 border-t border-surface-800 pt-4">
            {card.chartType && (
              <div className="mb-4">
                <CardChart card={card} expanded />
              </div>
            )}

            {card.tableData && (
              <div className="mb-4">
                <MiniTable data={card.tableData} />
              </div>
            )}

            {card.expandedText && (
              <p
                className="text-[13px] leading-[20px] text-surface-300"
                style={{
                  fontFamily: '"Geist Variable", system-ui, sans-serif',
                  fontSize: '13px',
                  lineHeight: '20px',
                }}
              >
                {card.expandedText}
              </p>
            )}

            {metrics && (
              <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-lg bg-surface-800">
                <div className="bg-surface-900 px-3 py-2.5 text-center">
                  <div className="font-mono text-xs font-semibold text-surface-200">
                    {card.description.length + (card.expandedText?.length ?? 0)}
                  </div>
                  <div className="text-[10px] text-surface-500">chars</div>
                </div>
                <div className="bg-surface-900 px-3 py-2.5 text-center">
                  <div className="font-mono text-xs font-semibold text-surface-200">
                    {metrics.descriptionLineCountWide +
                      (isExpanded ? (metrics.expandedLineCount ?? 0) : 0)}
                  </div>
                  <div className="text-[10px] text-surface-500">lines</div>
                </div>
                <div className="bg-surface-900 px-3 py-2.5 text-center">
                  <div className="font-mono text-xs font-semibold text-surface-200">
                    {Math.round(
                      metrics.descriptionHeightWide +
                        (isExpanded ? (metrics.expandedHeight ?? 0) : 0),
                    )}
                  </div>
                  <div className="text-[10px] text-surface-500">px text</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}

function CardChart({ card, expanded = false }: { card: DashboardCardDef; expanded?: boolean }) {
  const height = expanded ? 120 : 60;

  if (card.chartType === 'sparkline' || card.chartType === 'area') {
    return <Sparkline data={card.chartData ?? []} height={height} />;
  }
  if (card.chartType === 'bar') {
    return <MiniBarChart data={card.chartData ?? []} height={height} />;
  }
  if (card.chartType === 'donut') {
    return <DonutChart data={card.donutData ?? []} size={expanded ? 120 : 80} />;
  }
  return null;
}

function MiniTable({ data }: { data: { label: string; value: string; highlight?: boolean }[] }) {
  return (
    <div className="space-y-px">
      {data.map((row) => (
        <div
          key={row.label}
          className={cn(
            'flex items-center justify-between px-2 py-1.5 text-xs',
            row.highlight ? 'text-surface-200' : 'text-surface-400',
          )}
        >
          <span className="font-medium">{row.label}</span>
          <span className="font-mono text-[11px]">{row.value}</span>
        </div>
      ))}
    </div>
  );
}
