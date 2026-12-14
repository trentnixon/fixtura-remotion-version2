import { describe, expect, it } from "vitest";
import {
  formatClassicResultGradeHeader,
  formatResultHeadline,
  isMeaningfulResultText,
  resolvePrimaryResultText,
  shouldShowStandaloneAbandonedLabel,
  withAbandonedInResultLine,
} from "./matchResultCopy";

describe("withAbandonedInResultLine", () => {
  it("appends Abandoned to partial outcomes", () => {
    expect(
      withAbandonedInResultLine(
        "GCC - First Grade won by 5 wickets",
        "Abandoned",
      ),
    ).toBe("GCC - First Grade won by 5 wickets | Abandoned");
  });

  it("does not duplicate when copy already mentions abandoned", () => {
    expect(
      withAbandonedInResultLine("Match Abandoned", "Abandoned"),
    ).toBe("Match Abandoned");
  });

  it("returns Abandoned for placeholders", () => {
    expect(withAbandonedInResultLine("- v -", "Abandoned")).toBe("Abandoned");
  });

  it("leaves completed matches unchanged", () => {
    expect(
      withAbandonedInResultLine("Team won by 2 runs", "Final"),
    ).toBe("Team won by 2 runs");
  });
});

describe("formatClassicResultGradeHeader", () => {
  it("includes grade and abandoned outcome", () => {
    expect(
      formatClassicResultGradeHeader({
        result: "GCC won by 5 wickets",
        gradeName: "1st Grade",
        status: "Abandoned",
      }),
    ).toBe("GCC won by 5 wickets | Abandoned | 1st Grade");
  });
});

describe("resolvePrimaryResultText", () => {
  it("prefers meaningful full result over short", () => {
    expect(
      resolvePrimaryResultText("Full line", "Short"),
    ).toBe("Full line");
  });
});

describe("shouldShowStandaloneAbandonedLabel", () => {
  it("shows tag only when there is no meaningful outcome", () => {
    expect(
      shouldShowStandaloneAbandonedLabel({
        status: "Abandoned",
        result: "- v -",
      }),
    ).toBe(true);
    expect(
      shouldShowStandaloneAbandonedLabel({
        status: "Abandoned",
        result: "GCC won by 5 wickets",
      }),
    ).toBe(false);
  });
});

describe("isMeaningfulResultText", () => {
  it("treats - v - as placeholder", () => {
    expect(isMeaningfulResultText("- v -")).toBe(false);
  });
});

describe("formatResultHeadline", () => {
  it("uses resultShort when result is placeholder", () => {
    expect(
      formatResultHeadline({
        result: "- v -",
        resultShort: "Club won by 1 run",
        status: "Abandoned",
      }),
    ).toBe("Club won by 1 run | Abandoned");
  });
});