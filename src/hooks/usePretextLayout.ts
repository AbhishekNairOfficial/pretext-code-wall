import { useMemo } from 'react';
import type { DashboardCardDef } from '../data/dashboard';
import {
  prepareWithSegments,
  layoutWithLines,
  measureHeight,
  DESC_FONT,
  DESC_LINE_HEIGHT,
  type PreparedTextWithSegments,
} from '../lib/pretext';

type CardPrepared = {
  desc: PreparedTextWithSegments;
  expanded?: PreparedTextWithSegments;
};

/** Suffix measured with preview so masonry matches the collapsed UI. */
export const DESCRIPTION_SHOW_MORE_SUFFIX = ' Show more';

export interface CardMetrics {
  /** Collapsed: preview block (≤2 lines + optional suffix) at narrow width */
  descriptionHeight: number;
  descriptionLineCount: number;
  descriptionHeightWide: number;
  descriptionLineCountWide: number;
  expandedHeight?: number;
  expandedLineCount?: number;
  /** Collapsed body text before the styled “Show more” (full description if not truncated) */
  collapsedDisplayText: string;
  collapsedTruncated: boolean;
}

export function usePretextLayout(
  cards: DashboardCardDef[],
  collapsedInnerWidth: number,
  expandedInnerWidth: number,
  fontReady: boolean,
): Map<string, CardMetrics> {
  const prepared = useMemo(() => {
    const map = new Map<string, CardPrepared>();
    if (!fontReady) return map;
    for (const c of cards) {
      map.set(c.id, {
        desc: prepareWithSegments(c.description, DESC_FONT),
        expanded: c.expandedText ? prepareWithSegments(c.expandedText, DESC_FONT) : undefined,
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

      const narrowLines = layoutWithLines(prep.desc, wNarrow, DESC_LINE_HEIGHT);
      const descWide = measureHeight(prep.desc, wWide);

      let descriptionHeight: number;
      let descriptionLineCount: number;
      let collapsedDisplayText: string;
      let collapsedTruncated: boolean;

      if (narrowLines.lineCount === 0) {
        descriptionHeight = 0;
        descriptionLineCount = 0;
        collapsedDisplayText = '';
        collapsedTruncated = false;
      } else if (narrowLines.lineCount <= 2) {
        collapsedDisplayText = c.description;
        collapsedTruncated = false;
        descriptionHeight = narrowLines.height;
        descriptionLineCount = narrowLines.lineCount;
      } else {
        const l1 = narrowLines.lines[0]!.text;
        const l2 = narrowLines.lines[1]!.text;
        collapsedDisplayText = `${l1}\n${l2}`;
        collapsedTruncated = true;
        const previewMeasured = measureHeight(
          prepareWithSegments(`${l1}\n${l2}${DESCRIPTION_SHOW_MORE_SUFFIX}`, DESC_FONT),
          wNarrow,
        );
        descriptionHeight = previewMeasured.height;
        descriptionLineCount = previewMeasured.lineCount;
      }

      const entry: CardMetrics = {
        descriptionHeight,
        descriptionLineCount,
        descriptionHeightWide: descWide.height,
        descriptionLineCountWide: descWide.lineCount,
        collapsedDisplayText,
        collapsedTruncated,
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
