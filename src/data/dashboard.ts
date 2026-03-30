export type CardCategory = 'Overview' | 'Markets' | 'Portfolio' | 'Activity' | 'Research';

export const CATEGORIES: CardCategory[] = [
  'Overview',
  'Markets',
  'Portfolio',
  'Activity',
  'Research',
];

export interface DashboardCardDef {
  id: string;
  title: string;
  category: CardCategory;
  description: string;
  expandedText?: string;
  kpi?: { label: string; value: string; change: string; positive: boolean };
  chartType?: 'sparkline' | 'bar' | 'donut' | 'area';
  chartData?: number[];
  donutData?: { name: string; value: number; color: string }[];
  tableData?: { label: string; value: string; highlight?: boolean }[];
}

export const cards: DashboardCardDef[] = [
  {
    id: 'portfolio-value',
    title: 'Portfolio Value',
    category: 'Overview',
    description:
      'Total portfolio valuation across all asset classes including equities, fixed income, and alternatives.',
    expandedText:
      'Your portfolio has appreciated 12.4% year-to-date, outperforming the S&P 500 benchmark by 3.1 percentage points. The primary driver has been overweight allocation to technology and healthcare sectors, which returned 18.7% and 14.2% respectively. Fixed income holdings provided stability during the March correction, declining only 1.8% versus the broader market pullback of 5.4%. Consider rebalancing the alternatives sleeve — current allocation of 8.2% is below target of 10%.',
    kpi: { label: 'Total Value', value: '$2.47M', change: '+12.4%', positive: true },
    chartType: 'area',
    chartData: [1.82, 1.91, 1.87, 2.04, 2.12, 2.08, 2.19, 2.31, 2.28, 2.35, 2.41, 2.47],
  },
  {
    id: 'asset-allocation',
    title: 'Asset Allocation',
    category: 'Portfolio',
    description:
      'Current allocation breakdown by asset class. Equities dominate at 62%, with fixed income providing downside protection.',
    expandedText:
      'Allocation drift has been minimal this quarter. Equities have grown from 60% to 62% due to price appreciation, pushing the portfolio slightly above the strategic target of 60%. Fixed income at 22% remains within the 20-25% band. The alternatives bucket (real estate, commodities, crypto) sits at 8.2%, below the 10% target — consider deploying the $45K cash reserve here. International exposure is 18% of equities, below the recommended 25% for diversification.',
    donutData: [
      { name: 'US Equities', value: 44, color: '#6c8cff' },
      { name: 'Intl Equities', value: 18, color: '#94a3b8' },
      { name: 'Fixed Income', value: 22, color: '#475569' },
      { name: 'Alternatives', value: 8, color: '#a78bfa' },
      { name: 'Cash', value: 8, color: '#334155' },
    ],
    chartType: 'donut',
  },
  {
    id: 'top-movers',
    title: 'Top Movers Today',
    category: 'Markets',
    description:
      'Biggest gainers and losers in your portfolio by absolute dollar impact this trading session.',
    tableData: [
      { label: 'NVDA', value: '+$4,280 (+3.2%)', highlight: true },
      { label: 'MSFT', value: '+$1,840 (+1.1%)' },
      { label: 'AAPL', value: '+$920 (+0.8%)' },
      { label: 'TSLA', value: '-$2,150 (-2.4%)' },
      { label: 'AMZN', value: '-$680 (-0.5%)' },
    ],
    expandedText:
      'NVDA surged on strong data center revenue guidance, beating estimates by 14%. The position is now 8.3% of your portfolio — approaching the 10% concentration limit. TSLA declined on delivery number concerns; the position remains small at 2.1%. Consider trimming NVDA and redeploying into the underweight semiconductor basket for diversified sector exposure.',
  },
  {
    id: 'sector-performance',
    title: 'Sector Performance',
    category: 'Markets',
    description:
      'Year-to-date returns by sector. Technology leads at +19.2%, while energy lags at -4.8%.',
    chartType: 'bar',
    chartData: [19.2, 14.1, 11.8, 9.4, 6.2, 3.1, -1.5, -4.8],
    expandedText:
      'Technology continues to lead driven by AI infrastructure spending. Healthcare has accelerated since Q2 on GLP-1 drug demand. Energy underperformance reflects lower crude prices and OPEC+ supply uncertainty. Your portfolio is overweight tech (+5% vs benchmark) and underweight energy (-3%). The sector rotation model suggests maintaining the tech overweight but adding to industrials, which are showing late-cycle momentum.',
  },
  {
    id: 'risk-metrics',
    title: 'Risk Metrics',
    category: 'Overview',
    description:
      'Key risk indicators for portfolio health. Current Sharpe ratio of 1.42 indicates strong risk-adjusted returns.',
    kpi: { label: 'Sharpe Ratio', value: '1.42', change: '+0.18', positive: true },
    expandedText:
      'Portfolio volatility stands at 14.2% annualized, well below the benchmark 18.6%. Value-at-Risk (95% confidence) is $62,400 over a 30-day horizon — meaning there is only a 5% chance of losing more than this amount in a month. Maximum drawdown year-to-date was 5.8% during the March selloff, versus 8.2% for the S&P 500. Beta to market is 0.82, confirming defensive positioning. The Sortino ratio of 2.14 indicates the portfolio captures more upside than downside volatility.',
    tableData: [
      { label: 'Volatility (ann.)', value: '14.2%' },
      { label: 'VaR (95%, 30d)', value: '$62,400' },
      { label: 'Max Drawdown YTD', value: '-5.8%' },
      { label: 'Beta', value: '0.82' },
      { label: 'Sortino Ratio', value: '2.14' },
    ],
  },
  {
    id: 'watchlist',
    title: 'Watchlist',
    category: 'Markets',
    description:
      'Stocks you are monitoring for potential entry points. Several are approaching buy-zone technical levels.',
    tableData: [
      { label: 'AMD', value: '$164.20 (target: $155)' },
      { label: 'COST', value: '$912.80 (target: $880)' },
      { label: 'LLY', value: '$782.40 (target: $750)', highlight: true },
      { label: 'V', value: '$298.60 (target: $285)' },
      { label: 'CRM', value: '$312.90 (target: $295)' },
    ],
    expandedText:
      'LLY is the closest to its buy target at just 4.1% above. The stock pulled back on profit-taking after a strong Q3 earnings beat. GLP-1 drug Mounjaro continues to see rising scripts — the thesis remains intact. AMD is trading 5.9% above target; wait for the next earnings cycle for a potential entry if data center GPU competition narrative weighs on sentiment.',
  },
  {
    id: 'transactions',
    title: 'Recent Transactions',
    category: 'Activity',
    description:
      'Latest portfolio activity including buys, sells, and dividend reinvestments from the past 7 days.',
    tableData: [
      { label: 'BUY GOOGL x45', value: '$7,425', highlight: true },
      { label: 'SELL JNJ x100', value: '$16,240' },
      { label: 'DIV MSFT', value: '$186.40' },
      { label: 'DIV AAPL', value: '$124.00' },
      { label: 'BUY VTI x20', value: '$5,680' },
    ],
    expandedText:
      'The GOOGL purchase adds to the AI/cloud computing theme at a P/E of 22x, below the 5-year average of 26x. JNJ was sold to fund the rotation — the position had underperformed healthcare peers by 8% over 6 months. Dividend reinvestments from MSFT and AAPL were automatically deployed into additional shares. Total transaction costs for the week: $12.40 in commissions.',
  },
  {
    id: 'earnings-calendar',
    title: 'Earnings Calendar',
    category: 'Activity',
    description:
      'Upcoming earnings dates for your holdings. Three positions report this week with potentially market-moving results.',
    tableData: [
      { label: 'NVDA — Mar 31', value: 'EPS est: $0.84', highlight: true },
      { label: 'CRM — Apr 1', value: 'EPS est: $2.36' },
      { label: 'COST — Apr 3', value: 'EPS est: $4.12' },
      { label: 'MSFT — Apr 8', value: 'EPS est: $3.22' },
    ],
    expandedText:
      'NVDA is the highest-impact report this week — options imply a ±8% move. The street expects data center revenue of $28.5B, up 55% YoY. A beat here could push the stock toward $1,000, which would add roughly $12K to your portfolio. CRM reports on Tuesday; watch for AI agent adoption metrics in the commentary. Consider tightening stop-losses on positions reporting this week if you want to manage event risk.',
  },
  {
    id: 'market-sentiment',
    title: 'Market Sentiment',
    category: 'Markets',
    description:
      'Aggregate sentiment indicators including Fear & Greed index, put/call ratio, and VIX levels.',
    kpi: { label: 'Fear & Greed', value: '68', change: '+5', positive: true },
    chartType: 'sparkline',
    chartData: [42, 45, 51, 48, 55, 58, 52, 60, 63, 65, 62, 68],
    expandedText:
      'Sentiment has shifted to "Greed" territory after three consecutive weeks of positive returns. The VIX at 14.2 suggests low implied volatility — historically, extended periods below 15 precede volatility spikes. The put/call ratio of 0.72 shows bullish positioning. Fund flows data shows $8.4B of inflows to equity ETFs last week versus $1.2B to bond funds. While momentum is positive, elevated sentiment often marks short-term tops — consider adding portfolio hedges or reducing position sizes on new entries.',
  },
  {
    id: 'dividend-tracker',
    title: 'Dividend Tracker',
    category: 'Portfolio',
    description:
      'Projected annual dividend income and upcoming payouts. Current yield of 1.8% on the equity portfolio.',
    kpi: { label: 'Annual Income', value: '$18,420', change: '+$1,240', positive: true },
    expandedText:
      'Dividend income is on track to exceed last year by 7.2%, driven by MSFT (+10% dividend hike in September), AAPL (+4%), and new positions in AVGO. Next payout: MSFT ex-dividend date is April 10 — ensure you hold through this date to capture the $0.83/share quarterly dividend. The portfolio yield-on-cost is 2.4%, indicating your entry prices provide above-market income. Consider adding to JNJ replacement candidates (ABT, MDT) which offer 2.5-3% yields with growth.',
    chartType: 'bar',
    chartData: [1200, 1350, 1480, 1520, 1580, 1610, 1420, 1550, 1680, 1590, 1640, 1700],
  },
  {
    id: 'currency-exposure',
    title: 'Currency Exposure',
    category: 'Portfolio',
    description:
      'Foreign currency exposure from international holdings. USD strength has created a 1.2% headwind to returns.',
    donutData: [
      { name: 'USD', value: 78, color: '#6c8cff' },
      { name: 'EUR', value: 8, color: '#94a3b8' },
      { name: 'GBP', value: 5, color: '#475569' },
      { name: 'JPY', value: 4, color: '#a78bfa' },
      { name: 'Other', value: 5, color: '#334155' },
    ],
    chartType: 'donut',
    expandedText:
      'The strong dollar (DXY at 104.8) has been a drag on international returns. Your EUR-denominated holdings lost 2.1% on currency alone despite positive local-currency performance. JPY exposure is minimal but may benefit if the Bank of Japan continues rate normalization. Consider currency-hedged ETFs for the European allocation to reduce FX volatility. Emerging market currencies (3.2% of exposure) carry additional risk but current valuations are historically cheap.',
  },
  {
    id: 'performance-attribution',
    title: 'Performance Attribution',
    category: 'Research',
    description:
      'Breakdown of what drove portfolio returns this quarter. Stock selection contributed +2.8%, while allocation added +1.1%.',
    chartType: 'bar',
    chartData: [2.8, 1.1, -0.4, 0.3, -0.2],
    expandedText:
      'Stock selection in Technology (+2.1% contribution) and Healthcare (+0.7%) were the primary alpha generators. The overweight to Technology sector allocation added +0.8%, while the underweight to Energy allocation contributed +0.3% as the sector declined. Currency effects detracted -0.4% from total return. The interaction effect (combined allocation and selection) was marginally negative at -0.2%, suggesting the overweight sectors also had slightly lower selection alpha. Total active return: +3.6% versus benchmark.',
    tableData: [
      { label: 'Selection Effect', value: '+2.8%', highlight: true },
      { label: 'Allocation Effect', value: '+1.1%' },
      { label: 'Currency Effect', value: '-0.4%' },
      { label: 'Interaction', value: '-0.2%' },
      { label: 'Total Active Return', value: '+3.6%', highlight: true },
    ],
  },
  {
    id: 'research-notes',
    title: 'Research Notes',
    category: 'Research',
    description:
      'Latest analyst coverage and internal research memos relevant to your holdings and watchlist.',
    expandedText:
      'Morgan Stanley upgrades semiconductor sector to Overweight, citing accelerating AI capex cycle into 2027. Price target on NVDA raised to $1,100 from $950. Goldman initiates coverage on Palantir (PLTR) at Neutral, noting government contract concentration risk. Internal model flags COST as undervalued at 32x forward P/E given 15% EPS growth trajectory — consistent with your watchlist target of $880. JPMorgan cuts energy sector to Underweight on OPEC+ compliance concerns, supporting our existing underweight.',
    tableData: [
      { label: 'MS: Semis → OW', value: 'NVDA PT $1,100' },
      { label: 'GS: PLTR initiate', value: 'Neutral' },
      { label: 'Internal: COST', value: 'Undervalued' },
      { label: 'JPM: Energy → UW', value: 'OPEC+ risk' },
    ],
  },
  {
    id: 'monthly-pnl',
    title: 'Monthly P&L',
    category: 'Overview',
    description:
      'Profit and loss summary for the current month. Realized gains of $8,420 with unrealized appreciation of $14,200.',
    kpi: { label: 'Month P&L', value: '+$22,620', change: '+2.1%', positive: true },
    chartType: 'area',
    chartData: [0, 2400, 5100, 3800, 7200, 9400, 8100, 11600, 14200, 16800, 19100, 22620],
    expandedText:
      'The month started strong with a $5,100 gain in the first week driven by broad market rally. A mid-month pullback reduced gains to $3,800 before recovering. The NVDA position contributed $6,200 of the total gain. Realized gains from the JNJ sale lock in $2,840 in long-term capital gains. Tax-loss harvesting opportunity: the small TSLA loss of $680 can offset gains if sold before month-end. Effective tax rate on realized gains this month: estimated 18.4% blended.',
  },
  {
    id: 'cash-runway',
    title: 'Cash & Runway',
    category: 'Overview',
    description:
      'Operating cash, sweep yield, and days of expense coverage. Liquidity remains ample for tactical deployments.',
    kpi: { label: 'Cash Yield', value: '4.62%', change: '+12 bps', positive: true },
    chartType: 'sparkline',
    chartData: [3.1, 3.2, 3.35, 3.48, 3.55, 3.7, 3.88, 4.05, 4.22, 4.35, 4.5, 4.62],
    expandedText:
      'Money-market sweep rates moved higher with front-end yields. You hold 6.4 months of baseline expenses in cash equivalents — above the 5-month policy minimum. Consider laddering $120K into 3–6 month T-bills to capture an extra ~18 bps while keeping weekly liquidity for rebalancing.',
  },
  {
    id: 'esg-scores',
    title: 'ESG Lens',
    category: 'Portfolio',
    description:
      'Portfolio-level ESG scores versus benchmark. Environmental pillar leads; governance slightly below peers.',
    chartType: 'bar',
    chartData: [72, 68, 64, 71],
    expandedText:
      'Scores are vendor-normalized to 0–100. The environmental tilt is driven by utilities modernization names and lower carbon intensity in mega-cap tech. Governance lags due to dual-class share structures in two holdings — monitor proxy season for recap proposals. Social scores are in line; healthcare exposure helps patient-access metrics.',
    tableData: [
      { label: 'Environmental', value: '72', highlight: true },
      { label: 'Social', value: '64' },
      { label: 'Governance', value: '68' },
      { label: 'Benchmark', value: '66' },
    ],
  },
  {
    id: 'tax-lots',
    title: 'Tax Lots',
    category: 'Activity',
    description:
      'Open lots with largest unrealized gains and losses. Useful for harvesting and concentration checks.',
    tableData: [
      { label: 'NVDA (2023)', value: '+$184K unrealized', highlight: true },
      { label: 'MSFT (2019)', value: '+$92K unrealized' },
      { label: 'AAPL (2021)', value: '+$41K unrealized' },
      { label: 'TSLA (2022)', value: '-$6.8K unrealized' },
      { label: 'GOOGL (2024)', value: '+$12.4K unrealized' },
    ],
    expandedText:
      'NVDA remains the dominant embedded gain; partial sales can be staged across quarters to manage brackets. MSFT lots are long-hold with favorable QSBS treatment on a small tranche — verify with your CPA before year-end. TSLA loss is modest but usable against realized gains from the JNJ exit.',
  },
  {
    id: 'duration-risk',
    title: 'Duration Risk',
    category: 'Portfolio',
    description:
      'Effective duration of the fixed income sleeve versus policy target. Rates exposure is modestly below benchmark.',
    kpi: { label: 'Eff. Duration', value: '5.8 yr', change: '-0.3', positive: true },
    chartType: 'area',
    chartData: [6.6, 6.5, 6.45, 6.3, 6.2, 6.1, 6.0, 5.95, 5.9, 5.85, 5.82, 5.8],
    expandedText:
      'The bond book is barbelled: short T-bills for liquidity and a 10–15y IG sleeve for carry. If the curve bull-steepens, expect +0.9% price tailwind on the long bucket versus -0.1% on bills — net portfolio impact ~+35 bps. Consider trimming 2–3y corporates where spreads look tight vs history.',
  },
  {
    id: 'fee-budget',
    title: 'Fees & Drag',
    category: 'Overview',
    description:
      'All-in fee load including fund expenses, advisory, and trading. Drag sits 11 bps below last year.',
    kpi: { label: 'All-in (ann.)', value: '38 bps', change: '-11 bps', positive: true },
    chartType: 'bar',
    chartData: [52, 48, 45, 42, 40, 39, 38],
    expandedText:
      'The improvement came from switching two active funds to equivalent ETFs and negotiating advisory breakpoints. Transaction costs are negligible on a turnover-adjusted basis. Watch the new thematic sleeve — if kept small, marginal expense ratio impact stays under 3 bps portfolio-wide.',
  },
  {
    id: 'options-exposure',
    title: 'Options Exposure',
    category: 'Markets',
    description:
      'Notional and delta-adjusted exposure from covered calls and protective puts. Net delta slightly reduced.',
    tableData: [
      { label: 'Covered calls (QQQ)', value: 'Δ -0.06', highlight: true },
      { label: 'Protective puts (SPY)', value: 'Δ +0.03' },
      { label: 'Collar (AAPL)', value: 'Δ ~0' },
    ],
    expandedText:
      'Covered calls monetized elevated implied vol without capping upside beyond strikes 8% OTM. Protective puts roll in two weeks — evaluate skew before paying rich downside premium. Collar on AAPL neutralizes near-term gap risk into earnings.',
  },
  {
    id: 'insider-flows',
    title: 'Insider Activity',
    category: 'Activity',
    description:
      'Notable insider buys and sells across watchlist and holdings over the last 90 days.',
    tableData: [
      { label: 'COST — CEO buy', value: '$420K', highlight: true },
      { label: 'NVDA — director sell', value: '$1.8M' },
      { label: 'CRM — CFO buy', value: '$250K' },
    ],
    expandedText:
      'COST insider buy aligns with your accumulation thesis near the watchlist band. NVDA sales are scheduled 10b5-1 and broad-based across directors — interpret as diversification, not signal. CRM CFO purchase is modest but timed ahead of guidance refresh — keep on radar for confirmation next print.',
  },
  {
    id: 'rates-curve',
    title: 'Rates & Curve',
    category: 'Markets',
    description:
      'Policy path implied by futures versus realized front-end. Market prices roughly two cuts over 12 months.',
    chartType: 'sparkline',
    chartData: [5.33, 5.28, 5.22, 5.18, 5.12, 5.08, 5.02, 4.95, 4.88, 4.82, 4.78, 4.74],
    expandedText:
      'The belly of the curve richened after the inflation surprise cooled. If cuts materialize slower than priced, long duration sleeves could give back recent gains — your underweight vs benchmark mitigates that tail. Watch real yields; sustained sub-1.5% on 5y TIPS could justify adding inflation-linked exposure.',
  },
];

