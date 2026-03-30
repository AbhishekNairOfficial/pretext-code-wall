import { DashboardView } from '../components/DashboardView';
import { useDashboardShell } from '../hooks/useDashboardShell';
import { useNaiveLayoutMetrics } from '../hooks/useNaiveLayoutMetrics';

export function LegacyDashboardPage() {
  const shell = useDashboardShell();
  const metricsMap = useNaiveLayoutMetrics(shell.filteredCards, shell.collapsedInner);

  return (
    <DashboardView
      variant="legacy"
      filteredCards={shell.filteredCards}
      metricsMap={metricsMap}
      activeCategory={shell.activeCategory}
      onCategoryChange={shell.setActiveCategory}
      debugMode={shell.debugMode}
      onDebugModeChange={shell.setDebugMode}
      onReset={shell.handleReset}
      expandedId={shell.expandedId}
      onToggleExpand={shell.handleToggleExpand}
      onContainerWidthChange={shell.handleContainerWidthChange}
    />
  );
}
