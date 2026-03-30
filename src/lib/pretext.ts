import {
  prepare,
  prepareWithSegments,
  layout,
  layoutWithLines,
  type PreparedText,
  type PreparedTextWithSegments,
  type LayoutResult,
} from '@chenglou/pretext';

export { prepareWithSegments, layoutWithLines };
export type { PreparedTextWithSegments };

/**
 * Must match the CSS font declaration exactly for accurate measurement.
 * Geist Variable is loaded via @fontsource-variable/geist.
 */
export const FONT = '16px "Geist Variable"';
export const LINE_HEIGHT = 24;

export const DESC_FONT = '13px "Geist Variable"';
export const DESC_LINE_HEIGHT = 20;

export function prepareText(text: string, font = DESC_FONT): PreparedText {
  return prepare(text, font);
}

export function measureHeight(
  prepared: PreparedText,
  maxWidth: number,
  lineHeight = DESC_LINE_HEIGHT,
): LayoutResult {
  return layout(prepared, maxWidth, lineHeight);
}

export type { PreparedText, LayoutResult };
