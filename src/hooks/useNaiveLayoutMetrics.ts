import { useMemo } from 'react';
import type { DashboardCardDef } from '../data/dashboard';
import type { CardMetrics } from './usePretextLayout';

const LINE_HEIGHT = 20;

/**
 * Pretend more characters fit per line than really do → too few lines → masonry
 * underestimates collapsed height (overlap / clipping). For "wide", reuse narrow
 * line counts so expanded cards don't get the reflow discount (wrong tall header).
 */
function naiveDescriptionMetrics(text: string, narrowCharsPerLine: number): {
  height: number;
  lineCount: number;
} {
  const lineCount = Math.max(1, Math.ceil(text.length / narrowCharsPerLine));
  return { height: lineCount * LINE_HEIGHT, lineCount };
}

function naiveExpandedMetrics(text: string, charsPerLine: number): {
  height: number;
  lineCount: number;
} {
  const lineCount = Math.max(1, Math.ceil(text.length / charsPerLine));
  return { height: lineCount * LINE_HEIGHT, lineCount };
}

/** Width args mirror `usePretextLayout` for call-site symmetry; naive heights ignore them on purpose. */
export function useNaiveLayoutMetrics(cards: DashboardCardDef[]): Map<string, CardMetrics> {
  return useMemo(() => {
    const map = new Map<string, CardMetrics>();
    // Deliberately high CPL vs real ~40–55 at card width → underestimated height
    const narrowCpl = 88;
    const expandedTextCpl = 82;

    for (const c of cards) {
      const narrow = naiveDescriptionMetrics(c.description, narrowCpl);
      const entry: CardMetrics = {
        descriptionHeight: narrow.height,
        descriptionLineCount: narrow.lineCount,
        // Bug: act as if description doesn't reflow when the card spans two columns
        descriptionHeightWide: narrow.height,
        descriptionLineCountWide: narrow.lineCount,
      };

      if (c.expandedText) {
        const exp = naiveExpandedMetrics(c.expandedText, expandedTextCpl);
        entry.expandedHeight = exp.height;
        entry.expandedLineCount = exp.lineCount;
      }

      map.set(c.id, entry);
    }
    return map;
  }, [cards]);
}
