/**
 * Aggressive Stocks Portfolio — Large Cap + Select Mid Cap
 *
 * DECEMBER 22, 2026 — WEEKLY REFRESH (allocation changes approved by the user)
 *   MACRO     S&P 500 ~7% and Nasdaq-100 ~12% off their highs after a strong Dec 17–21 rally. Congress
 *             passed the Export Controls Modernization Act (House 331-0, Dec 21), limiting advanced
 *             AI-chip exports to China; awaiting the President's signature.
 *   TRIMMED   NVDA 6 → 4 (S&P cut to AA-, NY attorney general inquiry, export bill); AMZN 9 → 7 and
 *             META 6 → 4 (~5–6% off highs, so neither passes the price-reset test now).
 *   ADDED TO  MSFT 12 → 14, JPM 9 → 11, UNH 7 → 8, CPRT 3 → 4. AI-chip/power suppliers 32% → 30%.
 *   UPDATED   UNH 2027 guidance above $23.50 a share (ahead of estimates); CRM cut to sell at KeyBanc.
 *   SCREEN    + UBER, VEEV to WATCH; + FICO to ON RADAR. NKE rejected (revenue shrinking, Morningstar
 *             cut its moat to narrow). MU stays WATCH after a post-earnings drop.
 *   PENDING   CRUSH comments close Jan 19 · NFLX earnings mid-Jan · META Delaware trial Apr 2027.
 *
 * DECEMBER 14, 2026 — WEEKLY REFRESH (two allocation changes approved by the user)
 *   MACRO     Fed hiked 25bp to 4.00–4.25% on Dec 9 (12-0); median 2027 dot 4.6% (was 4.1%).
 *             S&P 500 ~10% off its high, Nasdaq ~15%. AI financing is tighter: Nscale paused an
 *             Anthropic-linked West Virginia campus pending financing.
 *   CHANGES   NVDA 10 → 6, TSM 12 → 13, CPRT (Copart) added at 3. AI-chip/power suppliers 35% → 32%.
 *   NVDA      Delayed 10-Q (Dec 9) discloses material control weaknesses and SEC, DOJ and Commerce
 *             inquiries; no restatement. Board investigation names Huang and ex-sales chief Puri.
 *   HELD      AMZN (negative free cash flow) and META (only ~12% off its high) drew trim signals;
 *             both were already sized down on Nov 25. Revisit next cycle.
 *   PENDING   UNH 2027 guidance · NFLX earnings ~mid-Jan · CRUSH comments close Jan 19 ·
 *             META Delaware share-class trial Apr 2027.
 *
 * NEW CANDIDATE SCREENING — December 14, 2026
 *   ★ CPRT  ADDED         (7 Powers ~4/7; ~23% off high; no funded debt; DOJ AML probe closed)
 *   ★ VRT   STRONG WATCH  (~55% off high; high data-center exposure)
 *   ★ ASML  STRONG WATCH  (up from WATCH; ~34% off high; China export curbs unresolved)
 *   ~ WATCH AMD, MU (earnings Dec 17), LLY, V, INTU, ISRG (new), BKNG (new)
 *   ~ ON RADAR CRWD (~150x forward, Zscaler deal pending), ZTS (new)
 *   − DROPPED ORCL (debt and OpenAI concentration), ALAB
 *
 * ═══════════════════════════════════════════════════════════════════════════════════════
 * NOVEMBER 25, 2026 — FROM-SCRATCH REBUILD (human-requested)
 * ═══════════════════════════════════════════════════════════════════════════════════════
 * The user asked for the existing list to be set aside and the portfolio rebuilt from new
 * research after the AI-led pullback. Normal refresh rules ("never change tickers or
 * allocations") were explicitly waived for this one rebuild. Notes on earlier lineups are in
 * git history (before Dec 22, 2026) and summarised in constants/research-log.ts.
 *
 * Market backdrop (Nov 25, 2026):
 *   - Nasdaq ~18% below its Oct 6 peak at the Nov 20 low; S&P 500 in/near correction.
 *   - NVDA: Jensen Huang resigned in November over a personal relationship that raised national
 *     security questions, reinstated Nov 23; board probe still open; S&P CreditWatch
 *     Negative; House interview Dec 1. Stock ~39% off its high despite a record quarter.
 *   - Q3 earnings: GOOGL (−$9.1B), META (−$2.1B) and AMZN (TTM −$42B) all FCF-negative;
 *     only MSFT stayed FCF-positive. AI capex is now being funded with debt and equity.
 *   - Credit stress: AI-linked CDS at record spreads; ORCL at BBB- with 5y CDS ~316bp;
 *     Anthropic IPO'd Nov 19 at $83 and traded below it, with ~$901B of compute
 *     commitments and expected junk-rated debt.
 *   - Fed: held at 3.75–4.00% Oct 28 (two dissents for a hike); October core PCE 3.3%;
 *     a December 9 hike is ~95% priced.
 *   - Politics: Nov 3 midterms brought state data-center moratorium proposals; BIS
 *     proposed "Remote Access to Advanced Semiconductors" rules Nov 16.
 *   - Memory: Samsung/SK Hynix fell ~10–11% in one session; MU ~52% off its high.
 *
 * Answer to "should we be cautious on AI chips and memory?":
 *   Yes on memory, selectively on chips. Chip demand is still real (NVDA Q3 +103% and a
 *   $130B Q4 guide; AMD data center +97%; MU 2027 HBM largely sold out). The risk has moved
 *   to the BUYERS: the companies paying for chips are now burning cash and borrowing, so
 *   future orders depend on credit markets and rates, not just AI demand. Memory is the
 *   most cyclical link and MU's ~3x forward P/E is the classic sign of peak earnings — the
 *   market is pricing a 2027 oversupply (CXMT capacity, slowing DRAM contract increases).
 *   So: own the chip companies that get paid and have pricing power (TSM, NVDA, AVGO) at
 *   reduced size; leave memory and high-multiple AI small caps on the watchlist; cap
 *   AI-capex exposure; add non-AI diversifiers.
 *
 * Re-qualification tests (every holding had to pass all four):
 *   1. Moat ≥ 3/7 on Hamilton Helmer's 7 Powers.
 *   2. A real price reset — meaningfully off the 52-week high and/or a below-normal
 *      forward P/E. (MSFT, ~12% off, is the one quality-anchor exception.)
 *   3. Balance-sheet resilience in a hiking, credit-stressed tape.
 *   4. No unsized binary event (known catalysts are sized down, not ignored).
 *
 * New lineup: MSFT 12 · TSM 12 · GOOGL 11 · NVDA 10 · AMZN 9 · JPM 9 · AVGO 7 · UNH 7 ·
 *             META 6 · ETN 6 · NFLX 6 · CRM 5
 *   Direct AI-chip/power suppliers (TSM, NVDA, AVGO, ETN) = 35% (was 30% in NVDA+AVGO alone
 *   plus AI-heavy software). Non-AI-capex diversifiers (JPM, UNH, NFLX) = 22% (was ~0%).
 *
 * Did NOT re-qualify (from the old list or the screen), and why:
 *   PLTR  ~64x forward earnings — still priced for perfection in a rate-hiking tape.
 *   TSLA  ~176x forward, weakest moat (3/7); three straight soft catalysts.
 *   NET / CRWD  ~150x / ~127x forward — great businesses, wrong price for this regime.
 *   AAPL  ~1.5% off its high at ~34x forward — no reset to buy.
 *   MELI  Margin compression plus EM/FX risk with the dollar at a 19-month high.
 *   AMD   Executing well, but ~23x forward vs NVDA's ~9x, plus OpenAI/Meta warrants for up
 *         to ~320M shares. Watchlist.
 *   MU    Memory at a peak-cycle ~3x forward P/E; earnings ~Dec 17. Watchlist.
 *   ORCL  BBB-, record CDS, ~half its backlog tied to OpenAI. Watchlist only.
 *   ALAB / CRDO / ARM  High multiples; small AI names fall hardest in a risk-off tape.
 *   INTU / ADBE  Cheap (~10x / ~8.5x forward) but AI is visibly cutting their guidance.
 *   BKNG  AI-agent disintermediation risk plus a soft Q4 room-night guide.
 *   VRT / GEV / CEG  Strong results, but more exposed to data-center/power politics than ETN.
 *
 * Known dates: Dec 1 Huang House interview · Dec 9 FOMC + AVGO earnings · ~Dec 17 MU
 * earnings · UNH 2027 guidance before year-end · Jan 19, 2027 CRUSH comment deadline.
 * ═══════════════════════════════════════════════════════════════════════════════════════
 */

import { PortfolioDefinition } from "@/types/portfolio";

export const PORTFOLIO_STOCKS: PortfolioDefinition = {
  id: "stocks",
  name: "Aggressive Growth",
  accountType: "Taxable Brokerage",
  timeHorizon: "3–7 years",
  riskLevel: "Aggressive",
  riskColor: "text-red-400",
  accentColor: "border-red-500/40",
  cardGradient: "from-red-500/10 to-transparent",
  description:
    "Rebuilt from scratch on Nov 25, 2026 after the AI-led correction, and refreshed Dec 22. Every holding has to pass " +
    "four tests: a durable moat (≥3/7 on Hamilton Helmer's 7 Powers), a real price reset, a balance sheet that holds up " +
    "while rates rise, and no unsized binary event. NVIDIA was trimmed as its troubles grew, and Amazon and Meta after " +
    "rallying back near their highs; the money went to Microsoft, JPMorgan, UnitedHealth and Copart. Direct AI-chip and " +
    "power suppliers are 30% of the portfolio.",
  promptsUsed: [
    "Prompt #17 — Moat Destroyer / 7 Powers (every holding ≥ 3/7)",
    "Prompt #18 — Behavioral Finance Bias Auditor (which drops are fear vs. fundamentals)",
    "Prompt #13 — Forensic Accounting Auditor (free cash flow vs. reported earnings)",
    "Prompt #3  — Bridgewater Risk Assessment (AI-capex concentration cap, credit stress)",
    "Prompt #11 — Peter Lynch GARP (forward P/E vs. growth at reset prices)",
    "Prompt #10 — McKinsey Macro Report (Fed hiking cycle, data-center politics)",
  ],
  holdings: [
    {
      ticker: "MSFT",
      name: "Microsoft Corporation",
      type: "stock",
      sector: "Cloud & Enterprise AI",
      allocation: 14,
      rationale:
        "7 Powers 7/7. The quality anchor: fiscal Q1 free cash flow was $18.6B while the other big cloud builders " +
        "have been burning cash, and commercial backlog is $677B. At ~$458 it is ~18% off its high at ~19x forward " +
        "earnings, having recovered part of its early-December drop in last week's tech rally. Open question: reports " +
        "that OpenAI revenue is running below plan (not confirmed by OpenAI), which matters because OpenAI is a large " +
        "part of the backlog. Raised from 12% to 14% because it funds its own AI spending.",
      color: "#00a4ef",
      risk: "Low",
    },
    {
      ticker: "TSM",
      name: "Taiwan Semiconductor (ADR)",
      type: "stock",
      sector: "Semiconductor Foundry",
      allocation: 13,
      rationale:
        "7 Powers 6/7 (scale, process power, leading-edge cornered resource). The way to own AI chips without betting " +
        "on which designer wins. November revenue rose 63.5% year on year and it holds net cash. ~29% off its high at " +
        "~15x forward earnings. It fell with other chip stocks after Congress passed a chip export bill on Dec 21, " +
        "though no TSMC-specific provision has been reported. The main risk is Taiwan geopolitics, which position " +
        "size has to cover.",
      color: "#9333ea",
      risk: "Medium",
    },
    {
      ticker: "GOOGL",
      name: "Alphabet Inc.",
      type: "stock",
      sector: "Internet & AI",
      allocation: 11,
      rationale:
        "7 Powers 6/7. ~15x trailing earnings and ~29% off its high, with Google Cloud growing fast on a large " +
        "contracted backlog and TPUs becoming a product line. It rose more than 5% on Dec 17 and launched its Helium " +
        "AI model the next day. The honest risk is cash: Q3 free cash flow was −$9.1B and capex is guided to rise " +
        "again in 2027. Held below MSFT because of the cash burn.",
      color: "#4285f4",
      risk: "Medium",
    },
    {
      ticker: "NVDA",
      name: "NVIDIA Corporation",
      type: "stock",
      sector: "AI Semiconductors",
      allocation: 4,
      rationale:
        "7 Powers 6/7, ~44% off its high at ~8x forward earnings, and demand is still strong. But the list of " +
        "problems grew this week: S&P cut its credit rating from AA to AA- on Dec 22 with a negative outlook, citing " +
        "internal-control weaknesses; New York's attorney general has opened a civil inquiry; and Congress passed a " +
        "bill banning exports of its advanced chips to China (not yet signed). S&P still calls its finances strong. " +
        "Cut from 6% to 4% until the investigations produce answers.",
      color: "#76b900",
      risk: "High",
    },
    {
      ticker: "AMZN",
      name: "Amazon.com Inc.",
      type: "stock",
      sector: "Cloud & E-Commerce",
      allocation: 7,
      rationale:
        "7 Powers 6/7. AWS grew ~39% in Q3, accelerating, with a large contracted backlog. The stock has rallied to " +
        "only ~5% off its high at ~25x forward, so it no longer passes the price-reset test, while free cash flow is " +
        "still deeply negative and it raised $13B in convertible notes on Dec 1. Trimmed from 9% to 7%.",
      color: "#ff9900",
      risk: "Medium",
    },
    {
      ticker: "JPM",
      name: "JPMorgan Chase & Co.",
      type: "stock",
      sector: "Banking & Financials",
      allocation: 11,
      rationale:
        "7 Powers 4/7 (scale, switching cost, brand). The diversifier away from AI capex: ~16% off its high at ~12x " +
        "forward with a very strong balance sheet, and rates at 4.00–4.25% support net interest income. It guided " +
        "2027 expenses to $116–117B, above expectations. Risk: a longer hiking cycle weakens consumer credit, " +
        "especially with November payrolls slightly negative. Raised from 9% to 11% to add weight outside AI.",
      color: "#a67c52",
      risk: "Low",
    },
    {
      ticker: "AVGO",
      name: "Broadcom Inc.",
      type: "stock",
      sector: "Semiconductors & Software",
      allocation: 7,
      rationale:
        "7 Powers 5/7 (custom-chip switching costs plus VMware recurring software). Fiscal Q4 (Dec 9): revenue $35.4B " +
        "(+97%), AI revenue $22.3B, Q1 guided to $38.7B, and the FY27 AI revenue outlook raised to $125B, alongside a " +
        "$20B buyback. It has rebounded to ~22% off its high at ~13x forward. The worry is how its customers finance " +
        "AI spending. Held at 7%.",
      color: "#cc0000",
      risk: "High",
    },
    {
      ticker: "UNH",
      name: "UnitedHealth Group",
      type: "stock",
      sector: "Managed Healthcare",
      allocation: 8,
      rationale:
        "7 Powers 4/7 (scale, Optum data, provider network). The big open question was answered well: on Dec 15 it " +
        "guided 2027 adjusted earnings above $23.50 a share, slightly ahead of estimates, with operating cash flow " +
        "above $25B, and raised its 2026 outlook to about $20.75. Revenue guidance ($457B+) was below estimates. " +
        "Still ~25% off its high at ~15x forward because the proposed CRUSH Medicare Advantage audit rule is " +
        "unresolved; comments close Jan 19. Raised from 7% to 8% now that guidance is known.",
      color: "#6366f1",
      risk: "High",
    },
    {
      ticker: "META",
      name: "Meta Platforms Inc.",
      type: "stock",
      sector: "Social Media & AI",
      allocation: 4,
      rationale:
        "7 Powers 5/7, the strongest consumer network effect, with the Muse assistant a real product hit. The rally " +
        "has taken it to only ~6% off its high at ~21x forward, so it no longer passes the price-reset test. 2026 " +
        "capex is $135–145B, and the plan to issue non-voting shares is paused pending a Delaware trial set for April " +
        "2027. Trimmed from 6% to 4%.",
      color: "#0866ff",
      risk: "Medium",
    },
    {
      ticker: "ETN",
      name: "Eaton Corporation",
      type: "stock",
      sector: "Electrical & Power Infrastructure",
      allocation: 6,
      rationale:
        "7 Powers 4/7 (scale and switching costs in electrical gear). ~31% off its high at ~20x forward after the " +
        "midterm-driven sell-off, although Q3 beat and raised with strong orders and backlog. Sells to utilities, " +
        "aerospace and industry as well as data centers. No company news this week; it moves with AI-infrastructure " +
        "sentiment, and tighter AI financing is why it is held rather than added.",
      color: "#14b8a6",
      risk: "Medium",
    },
    {
      ticker: "NFLX",
      name: "Netflix Inc.",
      type: "stock",
      sector: "Streaming & Media",
      allocation: 6,
      rationale:
        "7 Powers 5/7 (content scale and a global subscriber base), outside the AI-spending trade. ~43% off its high at " +
        "~17x forward, with a large buyback in place. Piper Sandler downgraded it on Dec 11 citing weaker engagement, so " +
        "there is no adding before the mid-January earnings report.",
      color: "#f43f5e",
      risk: "Medium",
    },
    {
      ticker: "CRM",
      name: "Salesforce Inc.",
      type: "stock",
      sector: "Enterprise Software",
      allocation: 5,
      rationale:
        "7 Powers 4/7 (switching cost, CRM data lock-in). The contrarian software slot: ~43% off its high at ~10x " +
        "forward earnings with ~$17B of free cash flow. KeyBanc cut it to a sell-equivalent rating around Dec 17 with " +
        "a $145 target, the lowest on Wall Street, while the average target is ~$246. The debate is unchanged: AI " +
        "agents may erode per-seat software. Kept small on purpose.",
      color: "#38bdf8",
      risk: "High",
    },
    {
      ticker: "CPRT",
      name: "Copart Inc.",
      type: "stock",
      sector: "Auto Salvage Marketplaces",
      allocation: 4,
      rationale:
        "7 Powers ~4/7 (network effects between insurers and buyers, scale, and yard land that is hard to replicate). " +
        "New on Dec 14 as a diversifier unrelated to AI spending: ~23% off its high at about 20x forward earnings, " +
        "with no funded debt and the Justice Department's anti-money-laundering probe closed. The catch: fiscal Q1 " +
        "earnings missed and US insurance units fell 7.1% after a lost customer, and large buybacks are drawing down " +
        "cash. Raised from 3% to 4%, still small.",
      color: "#eab308",
      risk: "Medium",
    },
  ],
};

export const TICKERS_STOCKS = PORTFOLIO_STOCKS.holdings.map((h) => h.ticker);
