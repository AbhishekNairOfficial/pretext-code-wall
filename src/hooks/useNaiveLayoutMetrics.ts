import { useMemo } from 'react';
import type { DashboardCardDef } from '../data/dashboard';
import type { CardMetrics } from './usePretextLayout';

const LINE_HEIGHT = 20;
/** Rough average glyph width at 13px for naive CPL from content width (px). */
const NAIVE_AVG_CHAR_PX = 7;
const NAIVE_CPL_MIN = 28;

function naiveCharsPerLine(collapsedInner: number): number {
  const w = Math.max(40, collapsedInner);
  return Math.max(NAIVE_CPL_MIN, Math.floor(w / NAIVE_AVG_CHAR_PX));
}

function naiveDescriptionMetrics(text: string, charsPerLine: number): {
  height: number;
  lineCount: number;
} {
  if (!text.length) return { height: 0, lineCount: 0 };
  const lineCount = Math.max(1, Math.ceil(text.length / charsPerLine));
  return { height: lineCount * LINE_HEIGHT, lineCount };
}

function naiveExpandedMetrics(text: string, charsPerLine: number): {
  height: number;
  lineCount: number;
} {
  if (!text.length) return { height: 0, lineCount: 0 };
  const lineCount = Math.max(1, Math.ceil(text.length / charsPerLine));
  return { height: lineCount * LINE_HEIGHT, lineCount };
}

/**
 * Same UI as Pretext (2-line preview + Show more), but character-sliced “lines” and
 * fixed 2× line-height for truncated previews — masonry often disagrees with the DOM.
 */
export function useNaiveLayoutMetrics(
  cards: DashboardCardDef[],
  collapsedInner: number,
): Map<string, CardMetrics> {
  return useMemo(() => {
    const map = new Map<string, CardMetrics>();
    const cpl = naiveCharsPerLine(collapsedInner);
    const wideCpl = 100;
    const expandedTextCpl = 82;

    for (const c of cards) {
      const desc = c.description;
      const naiveLineCount = desc.length ? Math.ceil(desc.length / cpl) : 0;

      let descriptionHeight: number;
      let descriptionLineCount: number;
      let collapsedDisplayText: string;
      let collapsedTruncated: boolean;

      if (!desc.length) {
        descriptionHeight = 0;
        descriptionLineCount = 0;
        collapsedDisplayText = '';
        collapsedTruncated = false;
      } else if (naiveLineCount <= 2) {
        collapsedDisplayText = desc;
        collapsedTruncated = false;
        const m = naiveDescriptionMetrics(desc, cpl);
        descriptionHeight = m.height;
        descriptionLineCount = m.lineCount;
      } else {
        const l1 = desc.slice(0, cpl);
        const l2 = desc.slice(cpl, cpl * 2);
        collapsedDisplayText = `${l1}\n${l2}`;
        collapsedTruncated = true;
        descriptionHeight = 2 * LINE_HEIGHT;
        descriptionLineCount = 2;
      }

      const wideFull = naiveDescriptionMetrics(desc, wideCpl);
      const entry: CardMetrics = {
        descriptionHeight,
        descriptionLineCount,
        descriptionHeightWide: wideFull.height,
        descriptionLineCountWide: wideFull.lineCount,
        collapsedDisplayText,
        collapsedTruncated,
      };

      if (c.expandedText) {
        const exp = naiveExpandedMetrics(c.expandedText, expandedTextCpl);
        entry.expandedHeight = exp.height;
        entry.expandedLineCount = exp.lineCount;
      }

      map.set(c.id, entry);
    }
    return map;
  }, [cards, collapsedInner]);
}
