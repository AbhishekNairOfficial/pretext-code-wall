import { useState, useCallback, useEffect, useMemo } from 'react';
import { cards } from '../data/dashboard';
import { getColumnCount, GRID_GAP } from './useDashboardPlacements';

export const DEFAULT_CATEGORY = 'All';

export function estimateGridInnerWidth(): number {
  if (typeof window === 'undefined') return 1200;
  return Math.max(360, Math.min(1880, window.innerWidth - 56));
}

export function useDashboardShell() {
  const [gridInnerWidth, setGridInnerWidth] = useState(estimateGridInnerWidth);
  const [activeCategory, setActiveCategory] = useState(DEFAULT_CATEGORY);
  const [debugMode, setDebugMode] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredCards =
    activeCategory === 'All' ? cards : cards.filter((c) => c.category === activeCategory);

  const { collapsedInner, expandedInner } = useMemo(() => {
    const w = gridInnerWidth > 0 ? gridInnerWidth : estimateGridInnerWidth();
    const cols = getColumnCount(w);
    const cellW = (w - (cols - 1) * GRID_GAP) / cols;
    const collapsed = Math.max(40, cellW - 40);
    const theoreticalWide = cols >= 2 ? cellW * 2 + GRID_GAP - 40 : collapsed;
    const expanded =
      cols >= 2 ? Math.max(40, Math.min(theoreticalWide, w - 48)) : collapsed;
    return { collapsedInner: collapsed, expandedInner: expanded };
  }, [gridInnerWidth]);

  const handleReset = useCallback(() => {
    setActiveCategory(DEFAULT_CATEGORY);
    setDebugMode(false);
    setExpandedId(null);
    setGridInnerWidth(estimateGridInnerWidth());
  }, []);

  const handleToggleExpand = useCallback((id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  }, []);

  const handleContainerWidthChange = useCallback((width: number) => {
    setGridInnerWidth(width);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpandedId(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return {
    filteredCards,
    collapsedInner,
    expandedInner,
    activeCategory,
    setActiveCategory,
    debugMode,
    setDebugMode,
    expandedId,
    handleReset,
    handleToggleExpand,
    handleContainerWidthChange,
  };
}
