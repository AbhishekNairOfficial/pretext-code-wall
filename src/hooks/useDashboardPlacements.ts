import { useMemo } from 'react';
import type { DashboardCardDef } from '../data/dashboard';
import type { CardMetrics } from './usePretextLayout';
import { estimateCardHeight, estimateExpandedCardHeight } from './useMasonryColumns';

export const GRID_GAP = 20;

export interface DashboardPlacement {
  card: DashboardCardDef;
  top: number;
  left: number;
  width: number;
  height: number;
  collapsedHeight: number;
  expandedHeight: number;
  expandedWidth: number;
}

export function getColumnCount(containerWidth: number): number {
  if (containerWidth >= 1024) return 5;
  if (containerWidth >= 820) return 4;
  if (containerWidth >= 640) return 3;
  if (containerWidth >= 420) return 2;
  return 1;
}

/**
 * Masonry: expanded card uses two columns at the shortest adjacent pair; other cards
 * use shortest-column placement. Reflows on expand so nothing overlaps.
 */
export function useDashboardPlacements(
  cards: DashboardCardDef[],
  containerWidth: number,
  metricsMap: Map<string, CardMetrics>,
  expandedId: string | null,
): { placements: DashboardPlacement[]; containerHeight: number; cellWidth: number; columnCount: number } {
  return useMemo(() => {
    const gap = GRID_GAP;
    const columnCount = Math.max(1, getColumnCount(containerWidth));

    if (containerWidth <= 0) {
      return {
        placements: [],
        containerHeight: 0,
        cellWidth: 0,
        columnCount,
      };
    }

    const cellWidth = (containerWidth - (columnCount - 1) * gap) / columnCount;
    const colHeights = new Array<number>(columnCount).fill(0);
    const placements: DashboardPlacement[] = [];
    const span = columnCount >= 2 ? 2 : 1;

    for (const card of cards) {
      const metrics = metricsMap.get(card.id);
      const collapsedHeight = estimateCardHeight(card, metrics);
      const expandedHeight = estimateExpandedCardHeight(card, metrics);
      const isExpanded = expandedId === card.id;
      const expandedWidth = columnCount >= 2 ? cellWidth * 2 + gap : cellWidth;

      if (isExpanded && span === 2) {
        let bestIdx = 0;
        let bestScore = Number.POSITIVE_INFINITY;
        for (let i = 0; i <= columnCount - 2; i++) {
          const score = Math.max(colHeights[i]!, colHeights[i + 1]!);
          if (score < bestScore) {
            bestScore = score;
            bestIdx = i;
          }
        }
        const top = Math.max(colHeights[bestIdx]!, colHeights[bestIdx + 1]!);
        const left = bestIdx * (cellWidth + gap);
        const width = Math.min(expandedWidth, containerWidth - left);
        const bottom = top + expandedHeight + gap;
        colHeights[bestIdx] = bottom;
        colHeights[bestIdx + 1] = bottom;

        placements.push({
          card,
          top,
          left,
          width,
          height: expandedHeight,
          collapsedHeight,
          expandedHeight,
          expandedWidth: width,
        });
      } else {
        let shortest = 0;
        for (let i = 1; i < columnCount; i++) {
          if (colHeights[i]! < colHeights[shortest]!) shortest = i;
        }
        const top = colHeights[shortest]!;
        const left = shortest * (cellWidth + gap);
        const height = isExpanded ? expandedHeight : collapsedHeight;
        colHeights[shortest] = top + height + gap;

        placements.push({
          card,
          top,
          left,
          width: cellWidth,
          height,
          collapsedHeight,
          expandedHeight,
          expandedWidth,
        });
      }
    }

    const containerHeight = colHeights.length ? Math.max(...colHeights) - gap : 0;

    return { placements, containerHeight, cellWidth, columnCount };
  }, [cards, containerWidth, metricsMap, expandedId]);
}
