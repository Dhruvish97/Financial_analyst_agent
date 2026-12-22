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
  // ── Dec 22, 2026 weekly refresh: US names researched but not held.
  {
    ticker: "VRT",
    name: "Vertiv Holdings",
    market: "us",
    label: "STRONG WATCH",
    date: "2026-12-22",
    rationale:
        "~52% off its high at ~18x forward with net cash and strong Q3 orders. It fell ~7% on Dec 22 with other AI-" +
        "infrastructure names. Passes the four tests at starter size, but is far more concentrated in data centers " +
        "than ETN. Would move up if project pauses and state moratoriums stop spreading.",
  },
  {
    ticker: "ASML",
    name: "ASML Holding",
    market: "us",
    label: "WATCH",
    date: "2026-12-22",
    rationale:
        "Down from STRONG WATCH. Monopoly in EUV lithography, ~33% off its high at ~21x forward with net cash. But " +
        "the export bill Congress passed Dec 21 includes the MATCH Act, which would limit what it can sell and " +
        "service in China. Wait until the size of that hit is known.",
  },
  {
    ticker: "AMD",
    name: "Advanced Micro Devices",
    market: "us",
    label: "WATCH",
    date: "2026-12-22",
    rationale:
        "~28% off its high at ~27x forward, still over three times NVDA's multiple, with customer concentration in " +
        "OpenAI that is hard to size and new China export limits on the way. Would qualify on a lower price.",
  },
  {
    ticker: "MU",
    name: "Micron Technology",
    market: "us",
    label: "WATCH",
    date: "2026-12-22",
    rationale:
        "Fiscal Q1 (Dec 17) beat with $63.6B of revenue and a ~$68B guide, yet the stock fell ~6–8% the next day: " +
        "gross margin was flat and pricing may have peaked. ~38% off its high at ~4x forward, still the look of peak-" +
        "cycle earnings. Not a buy until DRAM pricing direction is clear.",
  },
  {
    ticker: "LLY",
    name: "Eli Lilly",
    market: "us",
    label: "WATCH",
    date: "2026-12-22",
    rationale:
        "High-quality growth and defensive, with strong retatrutide data and a $30B buyback. Now ~11% off its high at " +
        "~26x forward, getting closer to passing the price test.",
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
    ticker: "UBER",
    name: "Uber Technologies",
    market: "us",
    label: "WATCH",
    date: "2026-12-22",
    rationale:
      "New. Q3 bookings grew 20% and trips 16%, and it trades at ~14x forward earnings, ~31% off its high, with " +
      "roughly $10B of trailing free cash flow reported. Two-sided network effects are a real moat, but Waymo and " +
      "Tesla robotaxis are a genuine threat to it. A candidate if its robotaxi partnerships show it keeps the " +
      "customer.",
  },
  {
    ticker: "VEEV",
    name: "Veeva Systems",
    market: "us",
    label: "WATCH",
    date: "2026-12-22",
    rationale:
      "New. Software for drug makers with high switching costs, $7.7B of cash and almost no debt. Fiscal Q3 revenue " +
      "grew 18% and 14 of the top 20 drug companies have chosen its new CRM. Only ~17% off its high at ~26x " +
      "forward, so it needs a better price.",
  },
  {
    ticker: "FICO",
    name: "Fair Isaac",
    market: "us",
    label: "ON RADAR",
    date: "2026-12-22",
    rationale:
      "New. Credit-score leader ~65% off its high at ~12x forward even though annual revenue grew 27%. The moat " +
      "itself is in question: regulators told Fannie Mae and Freddie Mac to accept the rival VantageScore from all " +
      "lenders, and Rocket Mortgage now prefers it. It also carries ~$5B of debt.",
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
