import { describe, expect, it } from "vitest";
import type { DesignPalette } from "../../../../core/utils/designPalettes/types";
import { resolveNightSessionBandTokens } from "./resolveNightSessionOverlayTokens";

const darkPalette = {
  container: {
    background: "#080b0d",
    backgroundAlt: "#1a1a1a",
  },
  text: {
    onContainer: {
      title: "#ffffff",
      accent: "#c41e3a",
      copy: "#ffffff",
    },
  },
} as DesignPalette;

const lightPalette = {
  container: {
    background: "transparent",
    backgroundAlt: "#f3f0ea",
    accent: "#862f2f",
  },
  text: {
    onContainer: {
      title: "#080b0d",
      accent: "#862f2f",
      copy: "#080b0d",
      copyNoBg: "#080b0d",
    },
  },
} as DesignPalette;

describe("resolveNightSessionBandTokens", () => {
  it("uses light band score on dark container modes", () => {
    const tokens = resolveNightSessionBandTokens(darkPalette);
    expect(tokens["--ns-band-score"]).toBe("#ffffff");
    expect(tokens["--ns-performance-border"]).toContain("255");
    expect(tokens["--ns-leader-rank-bg"]).toBe("rgb(255 255 255 / 95%)");
    expect(tokens["--ns-leader-rank-text"]).toBe("#c41e3a");
    expect(tokens["--ns-roster-index-text"]).toBe("#FFFFFF");
  });

  it("uses light upcoming grade rail on transparent container modes", () => {
    const tokens = resolveNightSessionBandTokens(lightPalette);
    expect(tokens["--ns-performance-row-bg"]).toContain("243");
    expect(tokens["--ns-upcoming-grade-rail-bg"]).toContain("color-mix");
    expect(tokens["--ns-upcoming-grade-rail-bg"]).not.toContain("6 8 10");
  });
});
