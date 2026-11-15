/**
 * Broadcast Pro glass surfaces: alphas applied on top of the mode surface color (`#fff` / `#000`).
 * Semantic roles: panel (cards), muted (supporting), strong (decisive values), dataCell/dataCellStrong (dense tables).
 */

/** Broadcast Pro: sm / md / lg glass alpha presets (see resolveBroadcastProRoundedTransparentLayers). */
export type BroadcastProRoundedGlassOpacityPreset = "sm" | "md" | "lg";

export interface BroadcastProRoundedTransparentLayers {
  glass: {
    /** Primary card/row glass — Results, Top 5, Performances, Upcoming body */
    panelAlpha: number;
    borderAlpha: number;
    /** Supporting surfaces — non-featured rank badges, placeholders, 12th-man de-emphasis */
    mutedAlpha: number;
    /** Decisive values — score badges, featured emphasis */
    strongAlpha: number;
    /** Dense tabular standard cells — ladder rank, team, P/W/L */
    dataCellAlpha: number;
    /** Dense tabular emphasis — ladder points column */
    dataCellStrongAlpha: number;
  };
  logoWell: {
    /** Crest isolation wells — upcoming, roster, player ranking */
    alpha: number;
  };
  fixtureHeader: {
    /** Metadata strip gradient — upcoming fixture header, results meta strip */
    gradientStartAlpha: number;
    gradientEndAlpha: number;
  };
}

/**
 * sm: original stitch-style subtle glass. md/lg: higher panel alpha for better copy contrast.
 * dataCell/dataCellStrong target ladder parity with legacy backgroundTransparent tiers (~0.55 / ~0.85 on md).
 */
export const BROADCAST_PRO_TRANSPARENT_BY_PRESET: Record<
  BroadcastProRoundedGlassOpacityPreset,
  BroadcastProRoundedTransparentLayers
> = {
  sm: {
    glass: {
      panelAlpha: 0.28,
      borderAlpha: 0.3,
      mutedAlpha: 0.25,
      strongAlpha: 0.32,
      dataCellAlpha: 0.6,
      dataCellStrongAlpha: 0.9,
    },
    logoWell: { alpha: 0.3 },
    fixtureHeader: { gradientStartAlpha: 0.35, gradientEndAlpha: 0.25 },
  },
  md: {
    glass: {
      panelAlpha: 0.38,
      borderAlpha: 0.42,
      mutedAlpha: 0.3,
      strongAlpha: 0.48,
      dataCellAlpha: 0.75,
      dataCellStrongAlpha: 1,
    },
    logoWell: { alpha: 0.36 },
    fixtureHeader: { gradientStartAlpha: 0.44, gradientEndAlpha: 0.3 },
  },
  lg: {
    glass: {
      panelAlpha: 0.5,
      borderAlpha: 0.58,
      mutedAlpha: 0.36,
      strongAlpha: 0.62,
      dataCellAlpha: 0.85,
      dataCellStrongAlpha: 1,
    },
    logoWell: { alpha: 0.44 },
    fixtureHeader: { gradientStartAlpha: 0.55, gradientEndAlpha: 0.38 },
  },
};

/** Alias for the `sm` preset (stitch-aligned). */
export const DEFAULT_BROADCAST_PRO_TRANSPARENT_LAYERS: BroadcastProRoundedTransparentLayers =
  BROADCAST_PRO_TRANSPARENT_BY_PRESET.sm;

export function resolveBroadcastProRoundedTransparentLayers(opts: {
  broadcastProRoundedGlassOpacity?: BroadcastProRoundedGlassOpacityPreset;
  broadcastProRoundedTransparentLayers?: BroadcastProRoundedTransparentLayers;
}): BroadcastProRoundedTransparentLayers {
  if (opts.broadcastProRoundedTransparentLayers) {
    return opts.broadcastProRoundedTransparentLayers;
  }
  const preset = opts.broadcastProRoundedGlassOpacity ?? "md";
  return BROADCAST_PRO_TRANSPARENT_BY_PRESET[preset];
}
