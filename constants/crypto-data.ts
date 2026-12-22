/**
 * Crypto Portfolio — 2029 Cycle Opportunity Set
 *
 * DECEMBER 22, 2026 — REBUILD + 2029 SELL TARGETS (user-requested)
 *   MARKET    BTC ~$45K, ~64% below its $126.2K peak (Oct 6, 2025); bear-market low so far $40,864
 *             (Dec 5). ETH ~70% and SOL ~80% below their peaks. Drivers: Fed hikes (now
 *             4.00–4.25%), ~$7.7B of 2026 spot-BTC ETF outflows, and a Dec 2 NSA advisory urging a
 *             faster move to post-quantum cryptography. The CLARITY Act failed in the Senate.
 *             The low is NOT confirmed; build positions in stages.
 *   CHANGES   BTC 35 → 45, ETH 25 → 20, SOL 12 → 10, LINK 15 → 10, HYPE added at 10, AAVE added at 5.
 *   − ONDO    Removed. The governance flag raised Sept 27 got worse: a Delaware court ruled on
 *             control Dec 18, trial continues into 2027, and the founder's estate holds ONDO with a
 *             tax bill reported due in February.
 *   − AVAX    Removed. ~63% off its 52-week high with weak demand and ongoing issuance; network
 *             activity has not turned into demand for the token.
 *
 * 2029 TARGET METHOD
 *   Timing    The next halving is ~April 2028. The last three tops came ~17–18 months after a
 *             halving (Dec 2017, Nov 2021, Oct 2025), which points to ~Sep–Nov 2029.
 *   BTC       Low-to-top multiples keep shrinking: ~117x (2015–17), ~22x (2018–21), ~8x (2022–25).
 *             Main target assumes ~4.2x from the $40,864 low = $170K, or 1.35x the last peak
 *             (prior peak-to-peak: 3.4x, then 1.8x). Bernstein's 2029 base case is ~$300K.
 *   Altcoins  Anchored to each coin's own prior peaks, then checked against implied market cap.
 *   Selling   One third at each level; whatever is left is sold by the end of 2029 regardless.
 *   CAVEATS   Three cycles is a tiny sample, ETF-era analysts dispute that the cycle still holds,
 *             and many altcoins never regain their highs. If the low is broken, redo the targets.
 *
 * SCREENED, NOT ADDED
 *   ~ ZEC     WATCH     (~$600, up from ~$23 in 2023; already had its run, peaked $1,684 in Sept)
 *   ~ BNB     WATCH     (resilient, but tied to one exchange)
 *   ~ XRP     ON RADAR  (high valuation relative to network activity; ETF outflows)
 *   ~ TAO     ON RADAR  (AI-compute theme; no fundamentals verified this cycle)
 */

import { CryptoHolding } from "@/types/portfolio";

/** When past cycles suggest the next top could fall. */
export const CYCLE_TOP_WINDOW = "Sep–Nov 2029";

export const CRYPTO_PORTFOLIO: CryptoHolding[] = [
  {
    ticker: "BTC-USD",
    displayTicker: "BTC",
    name: "Bitcoin",
    allocation: 45,
    rationale:
      "The anchor, raised from 35%. At ~64% below its peak this is already the longest bear market on record but the " +
      "shallowest, and it is the only coin here that has made a clear new high in every cycle. Two risks to respect: spot ETFs " +
      "have lost ~$7.7B this year, and post-quantum upgrades (BIP-360/361) are still only drafts, with developer " +
      "proposals due in late January. No attack on Bitcoin has been demonstrated.",
    color: "#f7931a",
    risk: "Medium",
    sellTargets2029: { first: 110_000, main: 170_000, stretch: 300_000 },
    targetBasis: "~4.2x from the Dec 2026 low, continuing the shrinking-returns pattern; stretch is Bernstein's 2029 base case",
  },
  {
    ticker: "ETH-USD",
    displayTicker: "ETH",
    name: "Ethereum",
    allocation: 20,
    rationale:
      "Still the main base for DeFi and tokenized assets, and ahead of Bitcoin on quantum planning: the Hegotá upgrade is " +
      "now focused almost entirely on it. Glamsterdam is provisionally set for Jan 26, 2027. Cut from 25% because its 2025 peak " +
      "($4,954) barely beat 2021's ($4,892), so it has been lagging Bitcoin for a full cycle, and ~1.5M ETH is " +
      "queued to leave staking.",
    color: "#627eea",
    risk: "High",
    sellTargets2029: { first: 3_300, main: 5_000, stretch: 8_000 },
    targetBasis: "A return to the ~$4,900 level where both of the last two cycles peaked",
  },
  {
    ticker: "SOL-USD",
    displayTicker: "SOL",
    name: "Solana",
    allocation: 10,
    rationale:
      "The leading high-speed chain at ~80% below its peak, with spot ETFs, a second validator client (Firedancer) live, " +
      "a quantum-safe upgrade planned for February and a DTCC connection planned for 2027. Trimmed from 12%: revenue fell sharply as memecoin trading " +
      "faded, and the Alpenglow speed upgrade is still not confirmed live. New supply is also why its target sits below " +
      "the old high.",
    color: "#9945ff",
    risk: "High",
    sellTargets2029: { first: 140, main: 240, stretch: 400 },
    targetBasis: "~80% of the $294 peak, discounted for token inflation",
  },
  {
    ticker: "HYPE32196-USD",
    displayTicker: "HYPE",
    name: "Hyperliquid",
    allocation: 10,
    rationale:
      "New. The strongest large coin in this bear market (~34% off its high while most are down 55–75%) because it earns " +
      "real money: ~51% of on-chain perpetuals volume, with ~$89M in 30-day revenue going to buybacks. Real risks: no full " +
      "cycle of history, a large share of supply not yet circulating, few validators, rising competition, and US " +
      "regulators saying perpetuals platforms need approval to serve US retail.",
    color: "#50d2c1",
    risk: "High",
    sellTargets2029: { first: 98, main: 150, stretch: 250 },
    targetBasis: "~1.5x the Sept 2026 high of $98; kept modest because supply will grow",
  },
  {
    ticker: "LINK-USD",
    displayTicker: "LINK",
    name: "Chainlink",
    allocation: 10,
    rationale:
      "The best institutional story in crypto: DTCC's tokenization service went live in October using Chainlink, and Circle's Arc " +
      "launched on it in September. Cut from 15% because that success has not reached the token. LINK fell anyway, and " +
      "none of the partners disclose how much LINK they use. Its 2024 peak was also well below 2021's.",
    color: "#375bd2",
    risk: "High",
    sellTargets2029: { first: 17, main: 30, stretch: 52 },
    targetBasis: "A return to the Dec 2024 peak of ~$31; stretch is the 2021 all-time high",
  },
  {
    ticker: "AAVE-USD",
    displayTicker: "AAVE",
    name: "Aave",
    allocation: 5,
    rationale:
      "New, small. The best-known DeFi lender, with record DAO revenue in December. Read that carefully: about four-fifths came " +
      "from liquidations during the crash, not steady lending. Reports also conflict on whether token buybacks are running. " +
      "Included as a small bet that lending with real revenue outlasts this bear market.",
    color: "#b6509e",
    risk: "High",
    sellTargets2029: { first: 180, main: 330, stretch: 600 },
    targetBasis: "~80% of the Dec 2024 peak of $399; stretch is ~90% of the 2021 high",
  },
];

export const CRYPTO_TICKERS = CRYPTO_PORTFOLIO.map((c) => c.ticker);
