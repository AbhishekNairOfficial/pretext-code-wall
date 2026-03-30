import { DashboardView } from '../components/DashboardView';
import { useDashboardShell } from '../hooks/useDashboardShell';
import { useFontReady } from '../hooks/useFontReady';
import { usePretextLayout } from '../hooks/usePretextLayout';

export function PretextDashboardPage() {
  const shell = useDashboardShell();
  const fontReady = useFontReady();
  const metricsMap = usePretextLayout(
    shell.filteredCards,
    shell.collapsedInner,
    shell.expandedInner,
    fontReady,
  );

  return (
    <DashboardView
      variant="pretext"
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
