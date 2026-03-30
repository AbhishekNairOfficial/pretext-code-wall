import { useMemo } from 'react';
import type { DashboardCardDef } from '../data/dashboard';
import { prepareText, measureHeight, type PreparedText } from '../lib/pretext';

export interface CardMetrics {
  descriptionHeight: number;
  descriptionLineCount: number;
  descriptionHeightWide: number;
  descriptionLineCountWide: number;
  expandedHeight?: number;
  expandedLineCount?: number;
}

export function usePretextLayout(
  cards: DashboardCardDef[],
  collapsedInnerWidth: number,
  expandedInnerWidth: number,
  fontReady: boolean,
): Map<string, CardMetrics> {
  const prepared = useMemo(() => {
    if (!fontReady) return new Map<string, { desc: PreparedText; expanded?: PreparedText }>();
    const map = new Map<string, { desc: PreparedText; expanded?: PreparedText }>();
    for (const c of cards) {
      map.set(c.id, {
        desc: prepareText(c.description),
        expanded: c.expandedText ? prepareText(c.expandedText) : undefined,
      });
    }
    return map;
  }, [cards, fontReady]);

  return useMemo(() => {
    const map = new Map<string, CardMetrics>();
    if (!fontReady) return map;

    const wNarrow = Math.max(40, collapsedInnerWidth);
    const wWide = Math.max(40, expandedInnerWidth);

    for (const c of cards) {
      const prep = prepared.get(c.id);
      if (!prep) continue;

      const descNarrow = measureHeight(prep.desc, wNarrow);
      const descWide = measureHeight(prep.desc, wWide);

      const entry: CardMetrics = {
        descriptionHeight: descNarrow.height,
        descriptionLineCount: descNarrow.lineCount,
        descriptionHeightWide: descWide.height,
        descriptionLineCountWide: descWide.lineCount,
      };

      if (prep.expanded) {
        const expResult = measureHeight(prep.expanded, wWide);
        entry.expandedHeight = expResult.height;
        entry.expandedLineCount = expResult.lineCount;
      }

      map.set(c.id, entry);
    }
    return map;
  }, [cards, collapsedInnerWidth, expandedInnerWidth, fontReady, prepared]);
}
