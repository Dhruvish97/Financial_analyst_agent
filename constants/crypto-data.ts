/**
 * Crypto Portfolio — 2029 Cycle Opportunity Set
 *
 * DECEMBER 22, 2026 — REBUILD + 2029 SELL TARGETS (user-requested; supersedes the lineups below)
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
 *
 * HISTORY — prior notes (superseded by the block above):
 *
 * Crypto Portfolio — 2-4 Year Long-Term Opportunity Set
 *
 * Unlike the equity portfolios, this file had never been through a dated research cycle —
 * the original lineup was generic, undated placeholder text. This header comment starts
 * that practice: every future refresh should append a dated block below, exactly like
 * constants/portfolio-stocks.ts, rather than silently rewriting rationale in place.
 *
 * Framework: same moat-style lens as the equity side (network effects, switching cost,
 * cornered resource) translated to crypto-native terms — validator/developer network
 * effects, institutional integration depth, and tokenomics/security risk — applied with a
 * 2-4 year holding horizon rather than a trading view.
 *
 * September 5, 2026 rebuild (research update — first dated cycle for this file):
 *   ~ BTC reduced 40→35%   (still the core anchor — US Strategic Bitcoin Reserve, $564B
 *                            cumulative spot-ETF inflows, growing corporate treasury
 *                            allocations — trimmed slightly to fund the LINK increase below)
 *   ~ ETH held at 25%      (2026 roadmap: Glamsterdam + Hegotá upgrades targeting higher
 *                            throughput and L1 hardening; staked-ETH ETF launched; >30% of
 *                            supply now staked; SEC/CFTC jointly classified ETH a digital
 *                            commodity, confirming staking isn't a securities offering)
 *   ~ SOL reduced 15→12%   (Firedancer validator client live on mainnet since Dec 2025, but
 *                            only ~20%+ of validators had adopted it by Q2 2026 — full
 *                            network adoption still 12-24 months out; Alpenglow finality
 *                            upgrade targeting ~150ms finality possible Q3 2026. Real
 *                            progress, but the thesis is still mid-rollout, not proven)
 *   + LINK increased 7→15% (the strongest concrete 2-4yr institutional moat found this
 *                            cycle: Circle's Arc network goes live Sep 16, 2026 with
 *                            Chainlink as its official oracle/connectivity partner; DTCC —
 *                            the world's largest securities clearinghouse — is slated to
 *                            begin tokenizing DTC-custodied assets on Chainlink
 *                            infrastructure in H2 2027; a SWIFT messaging bridge connects
 *                            CCIP to traditional banking rails; Charles Schwab added LINK
 *                            to its retail platform Aug 30. This is the "picks and shovels"
 *                            bet on the broader real-world-asset tokenization supercycle)
 *   ~ AVAX held at 8%      (subnets increasingly used by institutions for tokenized bonds,
 *                            equity, and private funds; Charles Schwab added AVAX trading
 *                            Aug 29; Helicon mainnet upgrade planned for validator/staking
 *                            economics — steady story, no change in conviction)
 *   − INJ removed (was 5%) (an Aug 31, 2026 exploit drained ~$4.9M via a market-ID collision
 *                            in binary-options settlement logic; the team halted block
 *                            production for ~4 hours and initially characterized it publicly
 *                            as a routine "upgrade" rather than an incident response, which
 *                            multiple outlets disputed once the exploit details surfaced. No
 *                            full postmortem has been published as of this refresh. Native
 *                            INJ and staked assets were not directly drained, but the
 *                            transparency question is itself a governance red flag — a poor
 *                            fit for a multi-year, high-conviction slot)
 *   + ONDO added 5%        (new — a pure-play on real-world-asset tokenization, the single
 *                            most explosive theme found this cycle: on-chain RWA value grew
 *                            from ~$5.5B in early 2025 to ~$30B by mid-2026, led by
 *                            BlackRock, JPMorgan, and Franklin Templeton. Ondo's TVL has
 *                            crossed $3B, its OUSG product holds BlackRock BUIDL shares
 *                            directly, and it has a $200M seed deal with State Street and
 *                            Galaxy Asset Management for a new tokenized fund (SWEEP).
 *                            Confirmed tradable as ONDO-USD (#45 crypto by market cap).
 *                            Sized small — a Jan 2026 token unlock added ~1.94B ONDO to
 *                            circulating supply, a real dilution risk — this fills INJ's
 *                            former satellite slot rather than adding net risk)
 *
 * NEW CANDIDATE SCREENING — September 5, 2026:
 *   ~ TAO (Bittensor)  ON RADAR  (AI x crypto compute-market thesis; mentioned alongside
 *                                 SOL/LINK in long-term-pick roundups this cycle, but no
 *                                 concrete institutional integration comparable to LINK's
 *                                 found yet — watching, not adding)
 *   ~ XRP              ON RADAR  (payments/settlement thesis persists but didn't surface a
 *                                 new 2-4yr catalyst this cycle beyond what's already priced)
 *
 * September 27, 2026 refresh (research update — no allocation changes; ONDO flagged for
 * human review):
 *   ~ Market backdrop  (Broad crypto rally this cycle: BTC broke back above $84,000 —
 *                        its highest since Jan 31 — on continued ETF/institutional buying;
 *                        ETH ~$2,692; SOL ~$122, +4.5% in a day. Unrelated to any portfolio
 *                        holding, a ~$350M hot-wallet hack hit exchange Bitget — a reminder
 *                        of exchange-custody risk generally, not a flag on any coin held here)
 *   ~ LINK confirmed   (Circle's Arc mainnet launched on schedule Sep 16 with Chainlink live
 *                        from day one — Data Streams went live Sep 15, CCIP Sep 16 — and
 *                        founding validators/participants include BlackRock, DTCC, Visa,
 *                        Mastercard, and ICE. The single biggest thesis point from last
 *                        cycle's increase has now actually happened, not just been
 *                        announced)
 *   ~ AVAX price note  (AVAX trading ~$11 as of late September — down materially from
 *                        multi-year highs; the institutional-subnet thesis is about 2-4yr
 *                        adoption, not near-term price, but flagging the move for the record)
 *   ! ONDO flagged for human review (hold at 5%) — a real governance problem has surfaced
 *     since this was added three weeks ago: founder Nathan Allman died in May 2026, and a
 *     corporate-control fight became public Sep 24 — his estate alleges CEO Ian De Bode
 *     improperly assumed control of the company. This is the same category of red flag
 *     that got INJ removed last cycle (a transparency/governance question on a small,
 *     high-conviction satellite position). Partially offsetting: Ondo and BlackRock jointly
 *     launched "Ondo Intelligent Portfolios" (three tokenized, BlackRock-model portfolios)
 *     on Sep 24 — a genuine positive catalyst landing the same week as the governance
 *     story. Not removed this cycle — the position is already small and the BlackRock
 *     product news is real — but this is now a live governance risk a human should weigh,
 *     not a settled thesis.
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
