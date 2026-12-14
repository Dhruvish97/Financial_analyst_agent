// ── Candidate Screening Watchlist ───────────────────────────────────────────
//
// The structured, current-cycle counterpart to the "NEW CANDIDATE SCREENING" prose
// blocks in constants/portfolio-stocks.ts and constants/india-stocks.ts' header
// comments. Those comments remain the source of truth for the full research
// narrative and history; this file holds only the LATEST cycle's entries in a
// machine-readable shape so the /watchlist page has something to render.
//
// Every weekly research refresh (see CLAUDE.md → Weekly Research Refresh) that
// screens new candidates must update this file, not just the header comment,
// or the Watchlist page will silently go stale.

export type ScreeningLabel = "ON RADAR" | "WATCH" | "STRONG WATCH";
export type ScreeningMarket = "us" | "india";

export interface CandidateScreening {
  ticker: string;
  name: string;
  market: ScreeningMarket;
  label: ScreeningLabel;
  date: string; // ISO date this entry was last confirmed/updated
  rationale: string;
}

export const CANDIDATE_SCREENING: CandidateScreening[] = [
  // ── Dec 14, 2026 weekly refresh: US names researched but not held.
  {
    ticker: "VRT",
    name: "Vertiv Holdings",
    market: "us",
    label: "STRONG WATCH",
    date: "2026-12-14",
    rationale:
      "~55% off its high at ~19x forward with net cash and strong Q3 orders. Passes the four tests at starter size, but " +
      "is far more concentrated in data centers than ETN, which matters while AI financing is tightening. Would move up " +
      "if project pauses and state moratoriums stop spreading.",
  },
  {
    ticker: "ASML",
    name: "ASML Holding",
    market: "us",
    label: "STRONG WATCH",
    date: "2026-12-14",
    rationale:
      "Up from WATCH. Monopoly in EUV lithography, ~34% off its high at ~21x forward. The open question is China: " +
      "proposed export curbs sit in a defense bill that failed a House procedural vote on Dec 10. Its balance sheet was " +
      "not re-checked this cycle.",
  },
  {
    ticker: "AMD",
    name: "Advanced Micro Devices",
    market: "us",
    label: "WATCH",
    date: "2026-12-14",
    rationale:
      "~36% off its high at ~28x forward, still about three times NVDA's multiple, with customer concentration in " +
      "OpenAI that is hard to size. Would qualify on a lower price.",
  },
  {
    ticker: "MU",
    name: "Micron Technology",
    market: "us",
    label: "WATCH",
    date: "2026-12-14",
    rationale:
      "~40% off its high at a very low forward multiple that looks like peak-cycle earnings. Earnings are due around " +
      "Dec 17 and Bernstein downgraded on Dec 7, expecting DRAM to peak within about a year. No buying before the " +
      "report.",
  },
  {
    ticker: "LLY",
    name: "Eli Lilly",
    market: "us",
    label: "WATCH",
    date: "2026-12-14",
    rationale:
      "High-quality growth and defensive, with strong retatrutide data and a $30B buyback in December, but only ~7% off " +
      "its high at ~29x forward. Fails only the price test.",
  },
  {
    ticker: "V",
    name: "Visa Inc.",
    market: "us",
    label: "WATCH",
    date: "2026-12-14",
    rationale:
      "Wide-moat payments network, only ~3% off its high at ~29x forward, with a large swipe-fee settlement still " +
      "awaiting a court ruling. Fails the price test.",
  },
  {
    ticker: "INTU",
    name: "Intuit",
    market: "us",
    label: "WATCH",
    date: "2026-12-14",
    rationale:
      "Up from ON RADAR. ~59% off its high at ~12x forward and it expanded an Anthropic partnership. AI disruption cut " +
      "its FY27 growth guide, and the balance sheet was not re-checked, so it is not yet a buy.",
  },
  {
    ticker: "ISRG",
    name: "Intuitive Surgical",
    market: "us",
    label: "WATCH",
    date: "2026-12-14",
    rationale:
      "New. Surgical robotics with switching costs, scale and process power, ~33% off its high at ~33x forward, below " +
      "its long-run average. Still pricey, with Medtronic a rising competitor.",
  },
  {
    ticker: "BKNG",
    name: "Booking Holdings",
    market: "us",
    label: "WATCH",
    date: "2026-12-14",
    rationale:
      "New. ~30% off its high at ~13x forward with network-effect and scale moats. Held back by AI-agent " +
      "disintermediation risk, an EU appeal and a soft room-night guide.",
  },
  {
    ticker: "CRWD",
    name: "CrowdStrike",
    market: "us",
    label: "ON RADAR",
    date: "2026-12-14",
    rationale:
      "Down from WATCH. Strong platform, but ~150x forward earnings while the Fed is hiking, with a pending all-stock " +
      "acquisition of Zscaler announced Nov 23.",
  },
  {
    ticker: "ZTS",
    name: "Zoetis",
    market: "us",
    label: "ON RADAR",
    date: "2026-12-14",
    rationale:
      "New. Animal-health leader ~39% off its high at ~13x forward, but demand and competition pressure run into 2027 " +
      "and it carries about $9B of debt.",
  },
  {
    ticker: "ITC",
    name: "ITC Limited",
    market: "india",
    label: "STRONG WATCH",
    date: "2026-08-10",
    rationale:
      "7 Powers 5/7: brand moat across Aashirvaad/Bingo/Sunfeast + distribution scale + cigarette licensing " +
      "cornered resource. Stock down ~26% over the trailing year — a valuation reset. Rural demand improving " +
      "post-GST rationalisation and income-tax relief; rural premium-product usage rose from 30% to 42%. " +
      "GAAP-profitable, dividend-paying — stronger risk/reward than ETERNAL on paper, but no earnings catalyst " +
      "has yet forced a swap decision.",
  },
  {
    ticker: "AZADENGG",
    name: "Azad Engineering",
    market: "india",
    label: "ON RADAR",
    date: "2026-08-10",
    rationale:
      "Goldman Sachs top private-defence pick; India's only titanium-aerofoil manufacturer and one of few " +
      "globally machining complex aerospace components — cornered-resource moat, but small-cap and overlaps " +
      "existing HAL/BEL defence exposure. Watching for scale and liquidity improvement.",
  },
  {
    ticker: "ICICIBANK",
    name: "ICICI Bank",
    market: "india",
    label: "ON RADAR",
    date: "2026-08-01",
    rationale:
      "7 Powers 4/7: strong CASA ratio, digital moat (iMobile Pay) — a recurring analyst credit-cycle-recovery " +
      "theme this cycle. Overlaps existing HDFCBANK exposure, limiting the diversification benefit of adding it.",
  },
];
