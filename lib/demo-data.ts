export interface DailyLevelSetup {
  instrument: string;
  sessionDate: string;
  lastUpdated: string;
  status: "ACTIVE" | "PENDING_OPEN" | "CLOSED";
  spotPrice: string;
  spotChange: string;
  spotChangePercent: string;
  marketBias: "STRONGLY BULLISH" | "BULLISH" | "NEUTRAL" | "BEARISH" | "STRONGLY BEARISH";
  biasCondition: string;
  supportLevels: { label: string; value: string; note: string }[];
  resistanceLevels: { label: string; value: string; note: string }[];
  entryZones: { title: string; range: string; rationale: string; bias: "LONG" | "SHORT" }[];
  targetLevels: { label: string; value: string; hit: boolean }[];
  stopLoss: { level: string; rule: string };
  marketOutlook: string;
  keyPivots: { label: string; value: string }[];
}

export const DEMO_DAILY_LEVELS: DailyLevelSetup = {
  instrument: "NIFTY 50 INDEX",
  sessionDate: "TODAY'S ACTIVE SESSION (DEMO)",
  lastUpdated: "08:45 AM IST • Pre-Market Lock",
  status: "ACTIVE",
  spotPrice: "24,420.50",
  spotChange: "+142.30",
  spotChangePercent: "+0.58%",
  marketBias: "STRONGLY BULLISH",
  biasCondition: "Valid as long as index sustains above 24,380 opening pivot",
  supportLevels: [
    { label: "S1 (Primary Pivot)", value: "24,380", note: "Immediate institutional reclaim zone" },
    { label: "S2 (High Demand)", value: "24,290", note: "Heavy call unwinding / VWAP confluence" },
    { label: "S3 (Structural Base)", value: "24,180", note: "Weekly swing anchor & gap support" },
  ],
  resistanceLevels: [
    { label: "R1 (First Target)", value: "24,510", note: "Immediate supply & intraday profit milestone" },
    { label: "R2 (Expansion Level)", value: "24,620", note: "Short covering trigger above round number" },
    { label: "R3 (Extended Target)", value: "24,750", note: "Upper trend channel boundary" },
  ],
  entryZones: [
    {
      title: "Primary Long Re-test",
      range: "24,390 – 24,410",
      rationale: "Pullback into VWAP + 15m order block with bullish volume absorption",
      bias: "LONG",
    },
    {
      title: "Breakout Acceleration",
      range: "24,515 – 24,530",
      rationale: "Aggressive entry upon decisive 5-minute candle close above R1",
      bias: "LONG",
    },
  ],
  targetLevels: [
    { label: "Target 1", value: "24,510", hit: true },
    { label: "Target 2", value: "24,620", hit: false },
    { label: "Target 3 (Runner)", value: "24,750", hit: false },
  ],
  stopLoss: {
    level: "24,340",
    rule: "15-minute close below 24,340 invalidates the bullish structure immediately.",
  },
  marketOutlook:
    "Institutional order flow reflects aggressive accumulation between 24,360 and 24,400. Open Interest shifts indicate aggressive writing at 24,300 Put strikes while call resistance at 24,500 is showing capitulation signs. Maintain a disciplined 'Buy-on-Dip' stance toward R1/R2 targets while strictly honouring the 24,340 invalidation anchor.",
  keyPivots: [
    { label: "CPR Range", value: "24,375 - 24,395" },
    { label: "Max Pain", value: "24,400" },
    { label: "PCR (Nifty)", value: "1.28 (Bullish)" },
    { label: "India VIX", value: "12.45 (-3.2%)" },
  ],
};

export const DEMO_INTRADAY_CHART = [
  { time: "09:15", price: 24395, s1: 24380, r1: 24510, volume: 1840 },
  { time: "09:30", price: 24385, s1: 24380, r1: 24510, volume: 2450 },
  { time: "09:45", price: 24410, s1: 24380, r1: 24510, volume: 2980 },
  { time: "10:00", price: 24430, s1: 24380, r1: 24510, volume: 2100 },
  { time: "10:30", price: 24455, s1: 24380, r1: 24510, volume: 1950 },
  { time: "11:00", price: 24440, s1: 24380, r1: 24510, volume: 1420 },
  { time: "11:30", price: 24465, s1: 24380, r1: 24510, volume: 1680 },
  { time: "12:00", price: 24480, s1: 24380, r1: 24510, volume: 1530 },
  { time: "12:30", price: 24475, s1: 24380, r1: 24510, volume: 1390 },
  { time: "13:00", price: 24495, s1: 24380, r1: 24510, volume: 2210 },
  { time: "13:30", price: 24515, s1: 24380, r1: 24510, volume: 3450 },
  { time: "14:00", price: 24540, s1: 24380, r1: 24510, volume: 3820 },
  { time: "14:30", price: 24580, s1: 24380, r1: 24510, volume: 4120 },
  { time: "15:00", price: 24610, s1: 24380, r1: 24510, volume: 4950 },
  { time: "15:30", price: 24625, s1: 24380, r1: 24510, volume: 3900 },
];

export interface HistoricalPerformanceRecord {
  id: string;
  date: string;
  instrument: string;
  predictedDirection: "BULLISH" | "BEARISH";
  entryZone: string;
  actualOutcome: string;
  resultPoints: string;
  riskReward: string;
  status: "SUCCESS" | "UNSUCCESSFUL";
}

export const DEMO_PERFORMANCE_RECORDS: HistoricalPerformanceRecord[] = [
  {
    id: "REC-038",
    date: "06 Nov 2026",
    instrument: "NIFTY 50",
    predictedDirection: "BULLISH",
    entryZone: "24,390 - 24,410",
    actualOutcome: "Target 2 Reached (24,620)",
    resultPoints: "+210 Pts",
    riskReward: "1:3.5",
    status: "SUCCESS",
  },
  {
    id: "REC-037",
    date: "05 Nov 2026",
    instrument: "BANK NIFTY",
    predictedDirection: "BEARISH",
    entryZone: "52,400 - 52,480",
    actualOutcome: "Target 2 Reached (51,850)",
    resultPoints: "+550 Pts",
    riskReward: "1:3.2",
    status: "SUCCESS",
  },
  {
    id: "REC-036",
    date: "04 Nov 2026",
    instrument: "NIFTY 50",
    predictedDirection: "BULLISH",
    entryZone: "24,250 - 24,280",
    actualOutcome: "Target 1 Reached (24,390)",
    resultPoints: "+130 Pts",
    riskReward: "1:2.4",
    status: "SUCCESS",
  },
  {
    id: "REC-035",
    date: "03 Nov 2026",
    instrument: "FIN NIFTY",
    predictedDirection: "BEARISH",
    entryZone: "23,800 - 23,840",
    actualOutcome: "Stop Loss Hit (Reversal)",
    resultPoints: "-45 Pts",
    riskReward: "-1.0R",
    status: "UNSUCCESSFUL",
  },
  {
    id: "REC-034",
    date: "31 Oct 2026",
    instrument: "NIFTY 50",
    predictedDirection: "BULLISH",
    entryZone: "24,150 - 24,180",
    actualOutcome: "Target 3 Runner Hit (24,420)",
    resultPoints: "+250 Pts",
    riskReward: "1:4.1",
    status: "SUCCESS",
  },
  {
    id: "REC-033",
    date: "30 Oct 2026",
    instrument: "BANK NIFTY",
    predictedDirection: "BULLISH",
    entryZone: "51,600 - 51,700",
    actualOutcome: "Target 2 Reached (52,350)",
    resultPoints: "+680 Pts",
    riskReward: "1:3.8",
    status: "SUCCESS",
  },
  {
    id: "REC-032",
    date: "29 Oct 2026",
    instrument: "NIFTY 50",
    predictedDirection: "BEARISH",
    entryZone: "24,450 - 24,480",
    actualOutcome: "Target 1 Reached (24,310)",
    resultPoints: "+140 Pts",
    riskReward: "1:2.6",
    status: "SUCCESS",
  },
  {
    id: "REC-031",
    date: "28 Oct 2026",
    instrument: "NIFTY 50",
    predictedDirection: "BULLISH",
    entryZone: "24,080 - 24,110",
    actualOutcome: "Target 2 Reached (24,290)",
    resultPoints: "+195 Pts",
    riskReward: "1:3.1",
    status: "SUCCESS",
  },
  {
    id: "REC-030",
    date: "25 Oct 2026",
    instrument: "BANK NIFTY",
    predictedDirection: "BEARISH",
    entryZone: "52,100 - 52,200",
    actualOutcome: "Stop Loss Hit",
    resultPoints: "-120 Pts",
    riskReward: "-1.0R",
    status: "UNSUCCESSFUL",
  },
  {
    id: "REC-029",
    date: "24 Oct 2026",
    instrument: "NIFTY 50",
    predictedDirection: "BULLISH",
    entryZone: "23,980 - 24,020",
    actualOutcome: "Target 2 Reached (24,210)",
    resultPoints: "+205 Pts",
    riskReward: "1:3.4",
    status: "SUCCESS",
  },
];

export const DEMO_MONTHLY_PERFORMANCE = [
  { month: "Jan", returnPct: 18.4, accuracyPct: 91 },
  { month: "Feb", returnPct: 14.2, accuracyPct: 88 },
  { month: "Mar", returnPct: 22.1, accuracyPct: 94 },
  { month: "Apr", returnPct: 19.6, accuracyPct: 90 },
  { month: "May", returnPct: 25.4, accuracyPct: 95 },
  { month: "Jun", returnPct: 21.8, accuracyPct: 92 },
  { month: "Jul", returnPct: 27.3, accuracyPct: 96 },
  { month: "Aug", returnPct: 19.2, accuracyPct: 89 },
  { month: "Sep", returnPct: 23.5, accuracyPct: 93 },
  { month: "Oct", returnPct: 26.1, accuracyPct: 94 },
];

export interface TradeMappingItem {
  id: string;
  title: string;
  instrument: string;
  date: string;
  setupType: string;
  direction: "BULLISH" | "BEARISH";
  riskReward: string;
  outcome: string;
  commentary: string;
  imagePlaceholderGradient: string;
  chartPattern: string;
}

export const DEMO_TRADE_MAPPINGS: TradeMappingItem[] = [
  {
    id: "MAP-01",
    title: "Nifty 50 Structural Breakout Mapping",
    instrument: "NIFTY 50",
    date: "06 Nov 2026",
    setupType: "Trend Lock Liquidity Reclaim",
    direction: "BULLISH",
    riskReward: "1:3.5",
    outcome: "+210 Points Captured",
    commentary:
      "Pre-market identification of 24,380 institutional absorption. 15-minute candle pinned the level, generating clean expansion through R1 and R2 targets.",
    imagePlaceholderGradient: "from-amber-950/40 via-neutral-900 to-black",
    chartPattern: "Ascending Triangle Breakout with Volume Surge",
  },
  {
    id: "MAP-02",
    title: "Bank Nifty Reversal & Supply Exhaustion",
    instrument: "BANK NIFTY",
    date: "05 Nov 2026",
    setupType: "Supply Zone Exhaustion",
    direction: "BEARISH",
    riskReward: "1:3.2",
    outcome: "+550 Points Captured",
    commentary:
      "52,450 overhead resistance aligned with multi-day distribution. Rejection candle triggered high-conviction short execution down to 51,850 liquidity shelf.",
    imagePlaceholderGradient: "from-red-950/40 via-neutral-900 to-black",
    chartPattern: "Double Top with Institutional Volume Divergence",
  },
  {
    id: "MAP-03",
    title: "Morning VWAP Expansion & Order Block Re-test",
    instrument: "NIFTY 50",
    date: "04 Nov 2026",
    setupType: "Institutional Order Block Retest",
    direction: "BULLISH",
    riskReward: "1:2.4",
    outcome: "+130 Points Captured",
    commentary:
      "Precise pullback to the 24,260 mapped demand block during morning volatility. Tight 22-point invalidation yielding smooth risk-controlled payout.",
    imagePlaceholderGradient: "from-emerald-950/40 via-neutral-900 to-black",
    chartPattern: "Bullish Flag with VWAP Confluence",
  },
  {
    id: "MAP-04",
    title: "Expiry Day Gamma Squeeze Projection",
    instrument: "NIFTY 50",
    date: "31 Oct 2026",
    setupType: "Gamma Reversal & Short Covering",
    direction: "BULLISH",
    riskReward: "1:4.1",
    outcome: "+250 Points Captured",
    commentary:
      "Option chain skew highlighted extreme 24,200 Call open interest vulnerability. Trigger mapped at 24,230 led to explosive late-day trend extension.",
    imagePlaceholderGradient: "from-yellow-950/40 via-neutral-900 to-black",
    chartPattern: "Parabolic Reversal with Aggressive Unwinding",
  },
  {
    id: "MAP-05",
    title: "FinNifty Key Fibonacci Confluence",
    instrument: "FIN NIFTY",
    date: "28 Oct 2026",
    setupType: "Fibonacci 0.618 Golden Pocket",
    direction: "BULLISH",
    riskReward: "1:3.0",
    outcome: "+175 Points Captured",
    commentary:
      "Mapped golden pocket retest during mid-session consolidation. Execution followed strict Trend Lock confirmation parameters.",
    imagePlaceholderGradient: "from-zinc-900 via-neutral-900 to-black",
    chartPattern: "Falling Wedge Breakout Retest",
  },
  {
    id: "MAP-06",
    title: "Bank Nifty Morning Gap Fill Strategy",
    instrument: "BANK NIFTY",
    date: "24 Oct 2026",
    setupType: "Gap Fill & Demand Absorption",
    direction: "BULLISH",
    riskReward: "1:3.8",
    outcome: "+620 Points Captured",
    commentary:
      "Disciplined patience awaiting institutional reclaim of yesterday's high value node. Seamless multi-target progression.",
    imagePlaceholderGradient: "from-amber-950/30 via-neutral-900 to-black",
    chartPattern: "Range Contraction to Expansion Cycle",
  },
];

export const DEMO_FAQS = [
  {
    question: "What is InfoVibex Trader?",
    answer:
      "InfoVibex Trader is a premier financial trading and market intelligence brand founded on the principles of disciplined market participation, structured technical observation, and institutional risk management. Operating under the official motto 'We trade, we build worth', InfoVibex provides proprietary analytical frameworks, daily market levels, and a community for dedicated market participants.",
  },
  {
    question: "What is the proprietary Nifty Trend Lock methodology?",
    answer:
      "The Nifty Trend Lock is an advanced analytical framework combining multi-timeframe price structure, institutional order-flow clustering, open-interest shift analytics, and key supply-demand pivots. It is designed to identify high-probability trading zones while defining tight, unequivocal invalidation points before market opens.",
  },
  {
    question: "How frequently are the daily market levels published?",
    answer:
      "Daily market levels are published every trading morning prior to the opening bell (typically by 08:45 AM IST). Intraday structural updates and critical market observations are shared during active trading hours whenever key volatility thresholds or trend shifts develop.",
  },
  {
    question: "How can I join the Free InfoVibex Community?",
    answer:
      "You can join the Free Community through our official channels. Free members receive regular morning market outlines, educational technical breakdowns, and broad market perspective discussions. Access links are activated as soon as public enrollment windows open.",
  },
  {
    question: "How can I enquire about VIP Membership access?",
    answer:
      "VIP Membership is curated for serious market participants seeking comprehensive real-time analytical coverage, advanced trade mappings, granular risk parameters, and direct strategic discussions. You can register your interest via the VIP Enquiry form in the contact section of this website.",
  },
  {
    question: "Does InfoVibex Trader guarantee trading profits?",
    answer:
      "NO. InfoVibex Trader strictly and unequivocally DOES NOT guarantee trading profits, fixed returns, or infallibility in financial markets. Trading equities, futures, and options carries substantial financial risk, and market participants can lose their invested capital. All insights, levels, and mappings provided are strictly educational and analytical perspectives. Discipline and sound risk management are the sole foundations of sustainable market engagement.",
  },
];

export const VIP_BENEFITS = [
  {
    title: "Institutional Daily Level Mappings",
    description: "Granular pre-market Nifty & Bank Nifty levels with exact entry zones, profit milestones, and tight invalidation stops.",
    icon: "Crosshair",
  },
  {
    title: "Real-Time Volatility Updates",
    description: "Live mid-market alerts during high-impact economic releases, sudden open interest unwinding, and structural breakouts.",
    icon: "Zap",
  },
  {
    title: "Proprietary Trend Lock Setups",
    description: "High-probability swing and intraday setups with detailed risk-to-reward ratios (typically 1:2.5 to 1:4+).",
    icon: "ShieldAlert",
  },
  {
    title: "Exclusive Weekly Strategy Webinars",
    description: "Deep-dive weekend sessions analyzing upcoming weekly order flow, sectoral rotations, and macroeconomic triggers.",
    icon: "Video",
  },
  {
    title: "Disciplined Risk Advisory Matrix",
    description: "Professional capital allocation frameworks, position sizing guidelines, and psychological discipline protocols.",
    icon: "Sliders",
  },
  {
    title: "Direct Strategic Desk Channel",
    description: "Priority access to senior market strategists for analytical clarifications and technical trade structure reviews.",
    icon: "Headphones",
  },
];
