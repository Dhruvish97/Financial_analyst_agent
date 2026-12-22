import {
  formatMultiple,
  formatTargetPrice,
  portfolioMultiple,
  targetMultiple,
} from "@/lib/crypto-targets";
import { CRYPTO_PORTFOLIO } from "@/constants/crypto-data";

describe("targetMultiple", () => {
  it("divides the target by the live price", () => {
    expect(targetMultiple(50, 200)).toBe(4);
  });

  it("returns null for missing or non-positive prices", () => {
    expect(targetMultiple(null, 200)).toBeNull();
    expect(targetMultiple(undefined, 200)).toBeNull();
    expect(targetMultiple(0, 200)).toBeNull();
  });
});

describe("formatting", () => {
  it("formats multiples and target prices", () => {
    expect(formatMultiple(3.756)).toBe("3.8x");
    expect(formatMultiple(null)).toBe("—");
    expect(formatTargetPrice(170000)).toBe("$170,000");
  });
});

describe("portfolioMultiple", () => {
  it("weights each multiple by allocation", () => {
    expect(
      portfolioMultiple([
        { allocation: 75, price: 10, target: 20 },
        { allocation: 25, price: 10, target: 60 },
      ])
    ).toBe(3);
  });

  it("returns null when any price is missing or there are no holdings", () => {
    expect(portfolioMultiple([{ allocation: 100, price: null, target: 20 }])).toBeNull();
    expect(portfolioMultiple([])).toBeNull();
  });
});

describe("CRYPTO_PORTFOLIO sell targets", () => {
  it.each(CRYPTO_PORTFOLIO.map((c) => [c.displayTicker, c] as const))(
    "%s targets rise from first to main to stretch",
    (_ticker, coin) => {
      const { first, main, stretch } = coin.sellTargets2029;
      expect(first).toBeGreaterThan(0);
      expect(main).toBeGreaterThan(first);
      expect(stretch).toBeGreaterThan(main);
    }
  );
});
