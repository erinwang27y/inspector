import { describe, expect, it } from "vitest";
import { summarizeAnalysis } from "../journeys-demo-data";

describe("summarizeAnalysis", () => {
  it("keeps every column on the same session total for each source", () => {
    for (const source of ["all", "simulated", "human"] as const) {
      const summary = summarizeAnalysis(source);
      const sum = (rows: { count: number }[]) => rows.reduce((total, row) => total + row.count, 0);
      expect(sum(summary.goals)).toBe(summary.total);
      expect(sum(summary.behaviors)).toBe(summary.total);
      expect(sum(summary.outcomes)).toBe(summary.total);
    }
  });

  it("adds the simulated and human counts for all sources", () => {
    const all = summarizeAnalysis("all");
    expect(all.total).toBe(summarizeAnalysis("simulated").total + summarizeAnalysis("human").total);
  });

  it("names the most common failure, never the success path", () => {
    expect(summarizeAnalysis("all").topFailure).toBe("Sent a name instead of an email");
  });
});
