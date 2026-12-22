/**
 * Roth IRA Portfolio — Semi Short Term, Moderately Aggressive
 *
 * DECEMBER 22, 2026 — WEEKLY REFRESH (allocation changes approved by the user)
 *   NVDA 5 → 3, AMZN 8 → 6, VOO 19 → 23. UNH 2027 guidance beat. See
 *   constants/portfolio-stocks.ts for detail.
 *
 * DECEMBER 14, 2026 — WEEKLY REFRESH (allocation change approved by the user)
 *   NVDA 8 → 5 and VOO 16 → 19: material control weaknesses, federal inquiries and a board
 *   investigation make it an event that can't be sized from outside. Fed now at 4.00–4.25%.
 *
 * ═══════════════════════════════════════════════════════════════════════════════════════
 * NOVEMBER 25, 2026 — FROM-SCRATCH REBUILD (human-requested)
 * ═══════════════════════════════════════════════════════════════════════════════════════
 * Rebuilt alongside Aggressive Growth (see constants/portfolio-stocks.ts for the full market
 * backdrop, the "should we be cautious on AI chips and memory?" answer, and the list of
 * names that did not re-qualify). Normal refresh rules were waived for this rebuild.
 *
 * Roth-specific logic: tax-free compounding makes this the right account to buy
 * long-duration growth during a correction, but through a 30% index core (VOO 16 + QQQ 14)
 * rather than concentrated single names. Single names are the Aggressive Growth holdings
 * with the longest runway; META, JPM and CRM were left out here (META's equity-funded capex
 * and CRM's AI-disruption risk are better sized in a taxable account where losses can be
 * harvested; JPM's role as a rate-cycle diversifier is already covered by VOO's ~13%
 * financials weight, and this account is meant to lean toward growth).
 *
 * New lineup: VOO 16 · QQQ 14 · MSFT 12 · TSM 10 · GOOGL 10 · NVDA 8 · AMZN 8 · AVGO 6 ·
 *             ETN 6 · NFLX 5 · UNH 5
 * Removed vs. prior lineup: META, CRWD (~127x forward), PLTR (~64x forward), VGT
 * (redundant with QQQ). NVDA cut 18% → 8% on governance risk.
 * ═══════════════════════════════════════════════════════════════════════════════════════
 */

import { PortfolioDefinition } from "@/types/portfolio";

export const PORTFOLIO_ROTH_IRA: PortfolioDefinition = {
  id: "roth-ira",
  name: "Tax-Free Growth",
  accountType: "Tax-Advantaged Retirement",
  timeHorizon: "5–10 years",
  riskLevel: "Mod. Aggressive",
  riskColor: "text-green-400",
  accentColor: "border-green-500/40",
  cardGradient: "from-green-500/10 to-transparent",
  description:
    "Rebuilt on Nov 25, 2026 and refreshed Dec 22. A tax-free account is a good place to buy long-duration growth on " +
    "sale, so this portfolio leans into the correction through a broad-index core (VOO + QQQ, 37%) rather than " +
    "concentrated single names. NVIDIA and Amazon were trimmed, with the difference moved into the S&P 500 fund.",
  promptsUsed: [
    "Prompt #17 — Moat Destroyer / 7 Powers (every single-stock holding ≥ 3/7)",
    "Prompt #5  — BlackRock Portfolio Builder (index core vs. single-name satellite split)",
    "Prompt #18 — Behavioral Finance Bias Auditor (buying fear vs. catching falling knives)",
    "Prompt #13 — Forensic Accounting Auditor (free cash flow checks on every name)",
    "Prompt #11 — Peter Lynch GARP (forward P/E vs. growth at reset prices)",
  ],
  holdings: [
    {
      ticker: "VOO",
      name: "Vanguard S&P 500 ETF",
      type: "etf",
      sector: "ETF — S&P 500",
      allocation: 23,
      rationale:
        "The core. The S&P 500 fund is ~7% off its high and includes the healthcare, financial and defensive sectors " +
        "that have held up better than AI names. In a Roth, low-turnover index exposure bought during a correction " +
        "compounds untaxed. Raised from 19% to 23% with the money taken out of NVIDIA and Amazon.",
      color: "#22c55e",
      risk: "Low",
    },
    {
      ticker: "QQQ",
      name: "Invesco QQQ Trust",
      type: "etf",
      sector: "ETF — Nasdaq 100",
      allocation: 14,
      rationale:
        "Growth-tilted index exposure at ~12% off its high, a larger discount than the S&P 500 because the correction " +
        "was concentrated in tech. It overlaps the single names below on purpose: it spreads the AI bet across 100 " +
        "companies instead of relying on picking the right three.",
      color: "#8884d8",
      risk: "Medium",
    },
    {
      ticker: "MSFT",
      name: "Microsoft Corporation",
      type: "stock",
      sector: "Cloud & AI",
      allocation: 12,
      rationale:
        "7 Powers 7/7. Free cash flow was $18.6B last quarter and commercial backlog is $677B. ~18% off its high at " +
        "~19x forward after recovering part of its early-December drop. The quality anchor of the single names, with " +
        "OpenAI's share of the backlog the thing to watch.",
      color: "#00a4ef",
      risk: "Low",
    },
    {
      ticker: "TSM",
      name: "Taiwan Semiconductor (ADR)",
      type: "stock",
      sector: "Semiconductor Foundry",
      allocation: 10,
      rationale:
        "7 Powers 6/7. Makes the leading-edge chips for most AI designs, with November revenue up 63.5% year on year " +
        "and a net-cash balance sheet. ~29% off its high at ~15x forward. A 5–10 year horizon is the right place to " +
        "carry its main risk, Taiwan geopolitics.",
      color: "#9333ea",
      risk: "Medium",
    },
    {
      ticker: "GOOGL",
      name: "Alphabet Inc.",
      type: "stock",
      sector: "Internet & AI",
      allocation: 10,
      rationale:
        "7 Powers 6/7 at ~15x trailing earnings, ~29% off its high, with a fast-growing cloud business and TPUs " +
        "becoming a product line. The trade-off is real: Q3 free cash flow was −$9.1B and capex rises again in 2027.",
      color: "#4285f4",
      risk: "Medium",
    },
    {
      ticker: "NVDA",
      name: "NVIDIA Corporation",
      type: "stock",
      sector: "AI Semiconductors",
      allocation: 3,
      rationale:
        "7 Powers 6/7 at ~8x forward, ~44% off its high. S&P cut its credit rating to AA- on Dec 22 over " +
        "internal-control weaknesses, New York's attorney general opened a civil inquiry, and Congress passed a bill " +
        "limiting its China exports. Cut from 5% to 3%.",
      color: "#76b900",
      risk: "High",
    },
    {
      ticker: "AMZN",
      name: "Amazon.com Inc.",
      type: "stock",
      sector: "Cloud & E-Commerce",
      allocation: 6,
      rationale:
        "7 Powers 6/7. AWS grew ~39% in Q3 with a large contracted backlog, but the stock is back to only ~5% off its " +
        "high while free cash flow stays deeply negative. No dividend, so all of the return compounds inside the " +
        "Roth. Trimmed from 8% to 6%.",
      color: "#ff9900",
      risk: "Medium",
    },
    {
      ticker: "AVGO",
      name: "Broadcom Inc.",
      type: "stock",
      sector: "Semiconductors & Software",
      allocation: 6,
      rationale:
        "7 Powers 5/7. Fiscal Q4 revenue $35.4B (+97%) and the FY27 AI revenue outlook raised to $125B. ~22% off its " +
        "high at ~13x forward, with analysts debating how AI customers finance orders. Build in stages rather than " +
        "one buy.",
      color: "#cc0000",
      risk: "High",
    },
    {
      ticker: "ETN",
      name: "Eaton Corporation",
      type: "stock",
      sector: "Electrical & Power Infrastructure",
      allocation: 6,
      rationale:
        "7 Powers 4/7. The electricity bottleneck is a decade-long theme and Eaton is a diversified way to own it: " +
        "~31% off its high at ~20x forward, selling to utilities, aerospace and industry as well as data centers.",
      color: "#14b8a6",
      risk: "Medium",
    },
    {
      ticker: "NFLX",
      name: "Netflix Inc.",
      type: "stock",
      sector: "Streaming & Media",
      allocation: 5,
      rationale:
        "7 Powers 5/7 and outside AI capex. ~43% off its high at ~17x forward with a large buyback. A Dec 11 downgrade " +
        "flagged weaker engagement; a long holding period gives the ad business time to mature.",
      color: "#f43f5e",
      risk: "Medium",
    },
    {
      ticker: "UNH",
      name: "UnitedHealth Group",
      type: "stock",
      sector: "Managed Healthcare",
      allocation: 5,
      rationale:
        "7 Powers 4/7. ~25% off its high at ~15x forward. 2027 guidance (Dec 15) came in above $23.50 a share, " +
        "slightly ahead of estimates, removing one of its two big unknowns. The other, the proposed CRUSH Medicare " +
        "Advantage audit rule, is open for comment to Jan 19, 2027.",
      color: "#6366f1",
      risk: "High",
    },
  ],
};

export const TICKERS_ROTH_IRA = PORTFOLIO_ROTH_IRA.holdings.map((h) => h.ticker);
