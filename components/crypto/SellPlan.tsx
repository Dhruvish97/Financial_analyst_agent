import { CRYPTO_PORTFOLIO, CYCLE_TOP_WINDOW } from "@/constants/crypto-data";
import { PriceMap } from "@/types/portfolio";
import {
  formatMultiple,
  formatTargetPrice,
  portfolioMultiple,
  targetMultiple,
} from "@/lib/crypto-targets";

const LEVELS = [
  { key: "first",   label: "First third" },
  { key: "main",    label: "Main target" },
  { key: "stretch", label: "Stretch" },
] as const;

export function SellPlan({ prices }: { prices: PriceMap }) {
  const total = portfolioMultiple(
    CRYPTO_PORTFOLIO.map((c) => ({
      allocation: c.allocation,
      price: prices[c.ticker]?.price,
      target: c.sellTargets2029.main,
    }))
  );

  return (
    <section className="mt-10" aria-labelledby="sell-plan-heading">
      <h2 id="sell-plan-heading" className="text-xl font-bold text-white mb-2">
        2029 Sell Plan
      </h2>
      <p className="text-sm max-w-3xl mb-5" style={{ color: "rgba(255,255,255,0.5)" }}>
        Sell one third at each level, and sell whatever is left by the end of 2029 even if a target was never hit.
        The next halving is due around April 2028; past tops came about 17–18 months later, which points
        to {CYCLE_TOP_WINDOW}.
        {total !== null && (
          <>
            {" "}If every coin reached its main target, the portfolio would be worth{" "}
            <span className="font-mono font-bold text-white">{formatMultiple(total)}</span> today&apos;s value.
          </>
        )}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CRYPTO_PORTFOLIO.map((coin) => {
          const price = prices[coin.ticker]?.price;
          return (
            <article
              key={coin.ticker}
              className="rounded-2xl p-5"
              style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${coin.color}30` }}
            >
              <h3 className="font-bold text-white mb-3">
                <span className="font-mono mr-2" style={{ color: coin.color }}>{coin.displayTicker}</span>
                {coin.name}
              </h3>
              <dl className="grid grid-cols-3 gap-2 mb-4">
                {LEVELS.map(({ key, label }) => {
                  const target = coin.sellTargets2029[key];
                  return (
                    <div key={key} className="rounded-lg p-2.5" style={{ background: "rgba(255,255,255,0.03)" }}>
                      <dt className="text-[11px] mb-1" style={{ color: "rgba(255,255,255,0.45)" }}>{label}</dt>
                      <dd className="font-mono font-bold text-white text-sm">{formatTargetPrice(target)}</dd>
                      <dd className="font-mono text-[11px]" style={{ color: "#00e5a0" }}>
                        {formatMultiple(targetMultiple(price, target))}
                      </dd>
                    </div>
                  );
                })}
              </dl>
              <p className="text-xs leading-relaxed mb-2" style={{ color: "rgba(255,255,255,0.6)" }}>{coin.rationale}</p>
              <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>
                Target basis: {coin.targetBasis}.
              </p>
            </article>
          );
        })}
      </div>

      <p className="text-xs mt-4 max-w-3xl" style={{ color: "rgba(255,255,255,0.4)" }}>
        Targets are illustrative scenarios, not predictions or financial advice. They assume the four-year cycle repeats, which
        rests on only a few past cycles and is disputed. Prices could fall further first, and many altcoins never regain their highs.
      </p>
    </section>
  );
}
