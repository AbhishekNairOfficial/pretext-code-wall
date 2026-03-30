import { Header } from './Header';
import { ControlBar } from './ControlBar';
import { DashboardGrid } from './DashboardGrid';
import { Footer } from './Footer';
import type { DashboardCardDef } from '../data/dashboard';
import type { CardMetrics } from '../hooks/usePretextLayout';

export type DashboardVariant = 'pretext' | 'legacy';

interface DashboardViewProps {
  variant: DashboardVariant;
  filteredCards: DashboardCardDef[];
  metricsMap: Map<string, CardMetrics>;
  activeCategory: string;
  onCategoryChange: (c: string) => void;
  debugMode: boolean;
  onDebugModeChange: (d: boolean) => void;
  onReset: () => void;
  expandedId: string | null;
  onToggleExpand: (id: string) => void;
  onContainerWidthChange: (width: number) => void;
}

export function DashboardView({
  variant,
  filteredCards,
  metricsMap,
  activeCategory,
  onCategoryChange,
  debugMode,
  onDebugModeChange,
  onReset,
  expandedId,
  onToggleExpand,
  onContainerWidthChange,
}: DashboardViewProps) {
  return (
    <div className="min-h-screen">
      <Header variant={variant} />
      <ControlBar
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
        debugMode={debugMode}
        onDebugModeChange={onDebugModeChange}
        onReset={onReset}
      />
      <DashboardGrid
        cards={filteredCards}
        metricsMap={metricsMap}
        debugMode={debugMode}
        expandedId={expandedId}
        onToggleExpand={onToggleExpand}
        onContainerWidthChange={onContainerWidthChange}
      />
      <Footer />
    </div>
  );
}
