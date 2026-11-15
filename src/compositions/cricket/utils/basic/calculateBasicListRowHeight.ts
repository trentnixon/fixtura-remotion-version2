/** Estimated strong header / footer band height (Basic shell) */
const BAND_PX = 56;
const CONTENT_PADDING_PX = 16;
/** Matches Tailwind `gap-4` */
const ROW_GAP_PX = 16;

const DEFAULT_MAX_ROW_PX = 100;
const DEFAULT_MIN_ROW_PX = 72;

export type BasicListRowHeightOptions = {
  maxRowPx?: number;
  minRowPx?: number;
  /** Extra vertical reserve (e.g. studio chrome) */
  extraReservePx?: number;
};

/**
 * Row height for Basic list compositions (Top 5, performances) so the full
 * card (bands + gaps + rows) fits inside `assetHeight`.
 */
export const calculateBasicListRowHeight = (
  assetHeight: number,
  itemCount: number,
  options: BasicListRowHeightOptions = {},
): number => {
  const maxRow = options.maxRowPx ?? DEFAULT_MAX_ROW_PX;
  const minRow = options.minRowPx ?? DEFAULT_MIN_ROW_PX;
  const extraReserve = options.extraReservePx ?? 0;

  if (itemCount <= 0) {
    return maxRow;
  }

  const listHeight =
    assetHeight -
    BAND_PX * 2 -
    CONTENT_PADDING_PX -
    extraReserve -
    Math.max(0, itemCount - 1) * ROW_GAP_PX;

  const distributed = Math.floor(listHeight / itemCount);
  return Math.min(maxRow, Math.max(minRow, distributed));
};
