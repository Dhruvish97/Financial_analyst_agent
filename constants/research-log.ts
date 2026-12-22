// ── Research Changelog ───────────────────────────────────────────────────────
//
// A structured, browsable timeline of the dated header-comment blocks that already
// live inside constants/portfolio-stocks.ts, constants/india-stocks.ts, and
// constants/portfolio-roth-ira.ts. Those comments remain the source of truth for
// full research detail; this file distills each cycle into a short entry for the
// /research-log page.
//
// Every weekly research refresh (see CLAUDE.md → Weekly Research Refresh) that
// stamps a new dated header block must append one entry here too, or this page
// will silently fall behind the actual research history.

export type ResearchLogScope = "us-stocks" | "india" | "roth-ira" | "multi";

export interface ResearchLogEntry {
  date: string; // ISO date, or "YYYY-MM" when only month-level precision is documented
  scope: ResearchLogScope;
  title: string;
  summary: string;
  highlights: string[];
}

// Newest first.
export const RESEARCH_LOG: ResearchLogEntry[] = [
  {
    date: "2026-12-22",
    scope: "multi",
    title: "Crypto rebuilt for the bear market, with 2029 sell targets",
    summary:
      "Crypto was the focus this week. With Bitcoin ~64% below its peak, the portfolio was rebuilt around Bitcoin and coins " +
      "with real usage or revenue, and every coin now has a three-step sell plan for the expected 2029 cycle top. In " +
      "stocks, NVIDIA, Amazon and Meta were trimmed.",
    highlights: [
      "Crypto: BTC 35 → 45, ETH 25 → 20, SOL 12 → 10, LINK 15 → 10; Hyperliquid (10) and Aave (5) added",
      "ONDO removed as its leadership court fight deepened; AVAX removed on weak demand for the token",
      "2029 main sell targets: BTC $170K, ETH $5,000, SOL $240, HYPE $150, LINK $30, AAVE $330",
      "NVDA trimmed (6 → 4, and 5 → 3 in Tax-Free Growth): credit rating cut to AA-, New York inquiry, new chip export limits",
      "AMZN (9 → 7) and META (6 → 4) trimmed after rallying to within ~6% of their highs; AMZN 8 → 6 in Tax-Free Growth",
      "Raised: MSFT 12 → 14, JPM 9 → 11, UNH 7 → 8, CPRT 3 → 4; VOO 19 → 23 in Tax-Free Growth",
      "UNH guided 2027 earnings above $23.50 a share, slightly ahead of estimates",
      "Watchlist: UBER, VEEV and FICO added; ASML down to WATCH on China export limits",
    ],
  },
  {
    date: "2026-12-14",
    scope: "multi",
    title: "Fed hikes again; NVIDIA trimmed and Copart added",
    summary:
      "The Fed raised rates and signalled more in 2027, and AI financing tightened further. NVIDIA was cut in both " +
      "growth portfolios while its investigations are open, Copart was added as a diversifier outside AI spending, and " +
      "the two defensive portfolios were left unchanged.",
    highlights: [
      "Fed hiked 25bp to 4.00–4.25% (12-0); median 2027 projection rose from 4.1% to 4.6%",
      "Aggressive Growth: NVDA 10 → 6, TSM 12 → 13, Copart (CPRT) added at 3; AI-chip and power suppliers 35% → 32%",
      "Tax-Free Growth: NVDA 8 → 5, VOO 16 → 19",
      "NVIDIA's delayed 10-Q discloses material control weaknesses and SEC, Justice and Commerce inquiries; no restatement",
      "Broadcom raised its FY27 AI revenue outlook to $125B; TSMC November revenue rose 63.5%",
      "AMZN and META drew trim signals but are held for now",
      "Watchlist: ASML up to STRONG WATCH, ISRG, BKNG and ZTS added, ORCL and ALAB dropped",
    ],
  },
  {
    date: "2026-11-25",
    scope: "multi",
    title: "From-scratch rebuild after the AI correction",
    summary:
      "At the user's request, the existing lists were set aside and all four US portfolios were rebuilt from new research. " +
      "The AI sell-off is being driven by the buyers of AI chips — three of the four biggest spenders are now free-cash-flow " +
      "negative and funding capex with debt and equity, AI credit spreads are at records, and a December Fed hike is ~95% " +
      "priced — plus Nvidia's CEO resignation and reinstatement. Chip demand itself is still strong. Verdict: be cautious on " +
      "memory, selective on chips, and diversify away from AI capex.",
    highlights: [
      "Aggressive Growth: MSFT 12 · TSM 12 · GOOGL 11 · NVDA 10 · AMZN 9 · JPM 9 · AVGO 7 · UNH 7 · META 6 · ETN 6 · NFLX 6 · CRM 5",
      "Tax-Free Growth: 30% index core (VOO 16, QQQ 14) plus MSFT, TSM, GOOGL, NVDA, AMZN, AVGO, ETN, NFLX, UNH",
      "Did not re-qualify: PLTR, TSLA, NET, CRWD (valuation), AAPL (no pullback), MELI (margins/FX), MU (peak-cycle memory), ORCL (credit)",
      "NVDA cut from 20% to 10% on governance risk despite a ~9x forward P/E and a record $115.8B quarter",
      "New diversifiers: JPM, UNH, NFLX, ETN; TSM added as the 'picks and shovels' way to own AI chips",
      "Retirement Core adds TIPS (SCHP) and short Treasuries, trims gold (−36% from its high) and REITs for a hiking cycle",
      "Medium-Term Savings moves to 50% Treasuries (new SGOV T-bills); swaps near-high PG/KO for pulled-back PEP",
      "Watchlist rebuilt: VRT (STRONG WATCH), AMD, MU, ASML, LLY, V, CRWD; INTU, ORCL, ALAB on radar",
    ],
  },
  {
    date: "2026-09-27",
    scope: "multi",
    title: "Fed hikes for first time since 2023; AMD crosses $1T on OpenAI/Meta warrant deals; NET's strongest cycle yet",
    summary:
      "The Fed raised rates 25bp to 3.75–4.00% on Sep 16, its first hike since 2023. AMD crossed $1 trillion " +
      "market cap after OpenAI and Meta each struck 6GW GPU deals with equity warrants tied to AMD's stock " +
      "price — added to the watchlist as the strongest new candidate screened to date, and a plausible " +
      "swap-in for the portfolio's flagged TSLA slot. NET had its best cycle yet (OpenAI-security launch, " +
      "fresh all-time high), meaningfully reducing the case for swapping into ANET/PANW. Oracle (ORCL) was " +
      "also added to the watchlist — a strong cloud-growth story now paired with a real credit-rating " +
      "downgrade. Meta's Muse AI assistant became a viral hit (+36% in September) alongside a fresh legal " +
      "matter (a New Mexico jury verdict) distinct from August's settlement. Apple CEO John Ternus's debut " +
      "product event drew a record stock high. TSLA and PLTR's human-review flags from last cycle both stand " +
      "unchanged; MELI picked up a new valuation flag.",
    highlights: [
      "Fed hikes 25bp to 3.75–4.00% (12-0 vote) — first hike since 2023; dot plot points to at least one more",
      "AMD crosses $1T market cap on OpenAI (6GW + 160M-share warrant) and Meta (parallel 6GW + warrant) deals, plus a 50,000-chip Oracle order — added to watchlist as STRONG WATCH",
      "NET: OpenAI-powered security launch, fresh all-time high $333.94, analyst targets up 38% in ten weeks — the ANET/PANW swap case is materially weaker now",
      "Oracle (ORCL) added to watchlist: record cloud growth and a $664B backlog, but a force-majeure notice and an S&P credit downgrade to BBB- emerged the same cycle",
      "Meta's Muse AI assistant goes viral (+36% in September, nearing $2T market cap); separately, a New Mexico jury found Meta misled users on data-safety rules",
      "Apple: CEO John Ternus's debut event (iPhone Duo foldable, Pro-only iPhone 18 lineup) coincided with a record stock high",
      "Anthropic CEO Dario Amodei's AI-slowdown essay briefly hit AI-infrastructure sentiment (CoreWeave -8.4%), though JPMorgan upgraded CoreWeave the same week — a genuine market split, not consensus",
      "TSLA and PLTR human-review flags carried forward unresolved; MELI added as a new valuation/momentum flag (Zacks Sell rank, -7.75% monthly pullback)",
    ],
  },
  {
    date: "2026-09-05",
    scope: "multi",
    title: "AI-earnings sweep confirms the core thesis; TSLA and PLTR flagged for human review",
    summary:
      "NVDA, AVGO, and CRWD all beat and raised guidance this cycle. META resolved a $18B legal overhang " +
      "via settlement; GOOGL won an antitrust ruling and is recovering from its worst monthly stretch in a " +
      "decade. TSLA's Cybercab launch underwhelmed investors and drew an NHTSA safety inquiry — a third " +
      "straight soft catalyst. PLTR's fundamentals are the strongest in the portfolio, but its ~150x " +
      "earnings multiple is now the dominant risk. No allocation changes; both flagged for a human decision. " +
      "Apple's John Ternus became CEO Sep 1 — the company's first leadership transition since 2011. Credo " +
      "Technology (CRDO) added to the US watchlist as an AI-interconnect name alongside Astera Labs.",
    highlights: [
      "NVDA Q2 FY27: $96.2B revenue +106% YoY beat; AWS committed to buy 2M NVDA GPUs plus a new 'Vera' CPU",
      "AVGO Q3 FY26: $29.6B revenue +86% YoY beat; AI semi revenue +221% YoY; FY27/28 AI semi guided ~$115B/$230B",
      "CRWD Q2 FY27: best quarter in company history per CEO Kurtz; stock +11% after hours",
      "META: ~$18B settlement (29 states, youth-safety claims) — Morgan Stanley calls it a net positive; capex still climbing on new CoreWeave/Google Cloud deals",
      "GOOGL: won antitrust ruling on its ad exchange; launched Gemini 3.8 Flash; recovering from its longest monthly losing streak in over a decade",
      "TSLA: Cybercab launch event 'underwhelms' (Wells Fargo); NHTSA opened a safety audit query — third consecutive soft catalyst, flagged for human review",
      "PLTR: PwC deal and Army TITAN contract extend growth, but stock touched ~150x earnings — flagged for a valuation-driven sizing review",
      "AAPL: CEO transition (John Ternus succeeds Tim Cook, Sep 1); Sep 9 event unveiled the iPhone 18 Pro/Pro Max and Apple's first foldable, the iPhone Ultra",
      "New candidate: Credo Technology (CRDO) — AI-interconnect AECs, FY26 revenue +206% YoY",
      "PANW's fiscal Q4 FY26 closed out the year with a beat, but didn't shift the NET/ANET/PANW swap decision — still no NET-side catalyst",
    ],
  },
  {
    date: "2026-08-10",
    scope: "multi",
    title: "Q2 earnings resolve last cycle's pending decisions",
    summary:
      "NET, ANET, PLTR, and MELI all reported Q2 2026 earnings this cycle, resolving the swap-vs-hold " +
      "question flagged Aug 1 for NET. RBI held rates. Astera Labs (ALAB) added to the US watchlist.",
    highlights: [
      "NET beat its own guidance and jumped +14.9% — the bear case for swapping to ANET/PANW did not materialize",
      "PLTR delivered the strongest print of the cycle: +93% revenue growth, guidance raised to $8.15B, stock +29.5%",
      "MELI beat on revenue (+50%) but margin compression pressured the stock -4.6%",
      "RBI's Aug 3–5 MPC held repo unchanged at 5.25%, neutral stance",
      "New candidate: Astera Labs (ALAB) — AI-fabric interconnect chips, +104% revenue YoY",
      "HAL's Q1 FY27 results remain pending (board meeting Aug 12)",
    ],
  },
  {
    date: "2026-08-01",
    scope: "multi",
    title: "Weekly refresh + ANET/PANW candidate screen",
    summary:
      "Arista Networks (ANET) and Palo Alto Networks (PANW) both screened stronger than NET on the 7 Powers " +
      "framework, but with Q2 earnings for both still unreported, the swap decision was deferred to next cycle.",
    highlights: [
      "ANET (5/7 powers) and PANW (5/7 powers) flagged as top swap candidates for NET (4/7 powers)",
      "TSLA held at 3% after a 2nd consecutive EPS miss — confirmed as the portfolio's weakest-moat holding",
      "India: ITC and Data Patterns both promoted to STRONG WATCH",
      "Eternal (formerly Zomato) delivered its first GAAP-profitable quarter",
    ],
  },
  {
    date: "2026-04-22",
    scope: "us-stocks",
    title: "AAPL/MELI swap into Aggressive Growth",
    summary:
      "First allocation change since the March rebuild: AAPL added at 3% (replacing COIN), MELI added at 2%, " +
      "TSLA trimmed from 5% to 3%.",
    highlights: [
      "AAPL added 3% — 6/7 powers vs COIN's 3/7; Services flywheel judged stronger than crypto regulatory moat",
      "MELI added 2% — new position on the LatAm fintech + e-commerce flywheel, funded by the TSLA trim",
      "COIN removed — S&P 500 inclusion and regulatory upside judged already priced in",
      "MU and PANW flagged on radar for future cycles",
    ],
  },
  {
    date: "2026-04-22",
    scope: "india",
    title: "BEL added, DIXON removed",
    summary:
      "Bharat Electronics added at 8%, replacing Dixon Technologies — a stronger 7 Powers score and a " +
      "government-contract moat versus commodity electronics manufacturing.",
    highlights: [
      "BEL added 8% — 5/7 powers, order book 3.1x FY25 revenue, top analyst defence pick",
      "DIXON removed — 3/7 powers, no durable switching-cost moat in contract electronics",
      "ITC and ICICIBANK flagged on radar for future cycles",
    ],
  },
  {
    date: "2026-03",
    scope: "us-stocks",
    title: "March 2026 rebuild",
    summary: "Structural rebuild of the Aggressive Growth portfolio ahead of the weekly-refresh workflow's launch.",
    highlights: [
      "AVGO increased 8% → 10% — custom ASIC moat accelerating for Google/Meta",
      "COIN added at 3% — S&P 500 member, GAAP profitable, BTC ETF volume",
      "TSLA reduced 7% → 5% — weakest 7 Powers score in the portfolio",
      "NET reduced 6% → 4%, PLTR reduced 5% → 4%",
    ],
  },
  {
    date: "2026-03",
    scope: "us-stocks",
    title: "March 2026 market refresh",
    summary: "First research-driven refresh following the March rebuild.",
    highlights: [
      "PLTR increased 4% → 5% on US commercial +137% YoY and raised FY26 guidance",
      "NET reduced 4% → 3% to fund the PLTR increase",
      "NVDA, META, GOOGL, TSLA rationale updated with current-quarter numbers",
    ],
  },
  {
    date: "2026-03",
    scope: "india",
    title: "March 2026 portfolio changes",
    summary: "HCLTECH added replacing Tata Motors; HDFCBANK and Bajaj Finance increased on contrarian theses.",
    highlights: [
      "HDFCBANK increased 12% → 14% — NIM pessimism read as anchoring bias, GARP at multi-year lows",
      "BAJFINANCE increased 8% → 10% — NPA cycle concerns judged overextrapolated",
      "HCLTECH.NS added at 10%, replacing Tata Motors — stronger 7 Powers score",
      "RELIANCE reduced 14% → 12%; ZOMATO (later Eternal) reduced 8% → 6%",
    ],
  },
  {
    date: "2026-03",
    scope: "roth-ira",
    title: "March 2026 rebuild",
    summary: "Tax-Free Growth portfolio concentrated further into individual moat names, trimming broad ETF exposure.",
    highlights: [
      "AVGO added at 7% — custom ASIC + VMware moat, previously missing from the portfolio",
      "CRWD increased 8% → 10% — top cybersecurity 7 Powers score",
      "QQQ trimmed 15% → 12%, VGT trimmed 10% → 8% — funded the AVGO/CRWD conviction increase",
      "PLTR reduced 6% → 2% — retained exposure to the government moat at lower speculative sizing",
    ],
  },
  {
    date: "2026-03",
    scope: "roth-ira",
    title: "March 2026 market refresh",
    summary: "First research-driven refresh following the roth-ira rebuild.",
    highlights: [
      "PLTR increased 2% → 3% — AIP execution resolved the prior revenue-growth concern",
      "VGT reduced 8% → 7% to fund the PLTR increase",
      "NVDA, META, GOOGL rationale updated with current-quarter numbers",
    ],
  },
];
