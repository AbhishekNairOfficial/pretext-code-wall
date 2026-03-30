import { useMemo } from 'react';
import type { DashboardCardDef } from '../data/dashboard';
import type { CardMetrics } from './usePretextLayout';

const CARD_PADDING_Y = 40;
const TITLE_ROW = 24;
const TITLE_GAP = 4;
const KPI_BLOCK = 56;
const CHART_SPARKLINE = 72;
const CHART_DONUT = 92;
const TABLE_ROW_HEIGHT = 28;
const TABLE_ROW_GAP = 6;
const TABLE_BLOCK_GAP = 12;

/** mt-4 + border-t + pt-4 on expanded inner wrapper */
const EXPANDED_PANEL_TOP = 33;
const EXPANDED_CHART_TALL = 136; // 120px chart + mb-4
const EXPANDED_DONUT = 136; // 120 + mb-4
const EXPANDED_TABLE_TAIL = 16; // mb-4 after table when more follows
const EXPANDED_STATS_BLOCK = 88; // mt-4 + padded 3-col grid

function expandedTableHeight(rowCount: number, addTrailingMb: boolean): number {
  if (rowCount <= 0) return 0;
  const body =
    rowCount * TABLE_ROW_HEIGHT + Math.max(0, rowCount - 1) * TABLE_ROW_GAP;
  return body + (addTrailingMb ? EXPANDED_TABLE_TAIL : 0);
}

export function estimateCardHeight(
  card: DashboardCardDef,
  metrics: CardMetrics | undefined,
): number {
  if (!metrics) return 200;

  let h = CARD_PADDING_Y + TITLE_ROW + TITLE_GAP;

  if (card.kpi) h += KPI_BLOCK;

  if (card.chartType === 'donut') {
    h += CHART_DONUT;
  } else if (card.chartType) {
    h += CHART_SPARKLINE;
  }

  if (card.tableData && !card.chartType) {
    const rows = Math.min(4, card.tableData.length);
    h += rows * TABLE_ROW_HEIGHT + Math.max(0, rows - 1) * TABLE_ROW_GAP + TABLE_BLOCK_GAP;
  }

  h += metrics.descriptionHeight;
  return h;
}

/**
 * Total card height when expanded (2-column width): wide description, no mini chart/table,
 * then expanded panel (large chart, full table, expanded text, stats).
 */
export function estimateExpandedCardHeight(
  card: DashboardCardDef,
  metrics: CardMetrics | undefined,
): number {
  if (!metrics) return 260;

  let h = CARD_PADDING_Y + TITLE_ROW + TITLE_GAP;
  if (card.kpi) h += KPI_BLOCK;

  h += metrics.descriptionHeightWide;
  h += EXPANDED_PANEL_TOP;

  const hasExpandedText = Boolean(card.expandedText && metrics.expandedHeight);

  if (card.chartType === 'donut') {
    h += EXPANDED_DONUT;
  } else if (card.chartType) {
    h += EXPANDED_CHART_TALL;
  }

  if (card.tableData?.length) {
    const n = card.tableData.length;
    const moreAfter = hasExpandedText || Boolean(metrics);
    h += expandedTableHeight(n, moreAfter);
  }

  if (hasExpandedText) {
    h += metrics.expandedHeight ?? 0;
  }

  h += EXPANDED_STATS_BLOCK;

  return h;
}

export interface MasonryColumn {
  items: DashboardCardDef[];
  height: number;
}

export function useMasonryColumns(
  cards: DashboardCardDef[],
  columnCount: number,
  metricsMap: Map<string, CardMetrics>,
): MasonryColumn[] {
  return useMemo(() => {
    const columns: MasonryColumn[] = Array.from({ length: columnCount }, () => ({
      items: [],
      height: 0,
    }));

    for (const card of cards) {
      const metrics = metricsMap.get(card.id);
      const cardHeight = estimateCardHeight(card, metrics);

      let shortest = 0;
      for (let i = 1; i < columns.length; i++) {
        if (columns[i].height < columns[shortest].height) {
          shortest = i;
        }
      }

      columns[shortest].items.push(card);
      columns[shortest].height += cardHeight + 20;
    }

    return columns;
  }, [cards, columnCount, metricsMap]);
}
