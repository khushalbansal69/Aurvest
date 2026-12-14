import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  ArrowUpRight,
  ChevronRight,
  Cpu,
  ShieldCheck,
  Sparkles,
  Send,
  X,
  CheckCircle2,
  Menu,
  Activity,
  Layers,
  Terminal,
  Scale,
  Landmark,
  SlidersHorizontal,
  Clock,
  Lock,
  TrendingUp,
  Briefcase,
  RefreshCw,
  Info,
  Radio
} from 'lucide-react';

// ============================================================================
// VERIFIED BASELINE DATA (MONDAY, 14 DECEMBER 2026 NSE/BSE/MCX CLOSE)
// ============================================================================

const BASELINE_MARKETS = {
  'NIFTY 50': {
    id: 'NIFTY 50',
    yahooSymbol: '^NSEI',
    name: 'NIFTY 50 Index',
    exchange: 'NSE',
    price: 25931.50,
    change: 9.70,
    changePct: 0.04,
    open: 25989.15,
    high: 26046.40,
    low: 25798.10,
    prevClose: 25921.80,
    volume: null,
    decimals: 2,
    source: '14 Dec 2026 NSE Close',
    isLive: false,
    intraday: [
      25985.5, 25944.0, 25927.3, 25894.2, 25918.1, 25912.0, 25940.05, 25906.25,
      25923.5, 25887.55, 25875.05, 25897.95, 25882.9, 25893.25, 25874.55, 25905.15,
      25856.45, 25806.25, 25839.45, 25892.7, 25865.35, 25856.95, 25859.2, 25885.85,
      25869.75, 25865.55, 25824.55, 25837.2, 25866.9, 25860.85, 25855.0, 25864.9, 25931.5
    ]
  },
  'SENSEX': {
    id: 'SENSEX',
    yahooSymbol: '^BSESN',
    name: 'BSE SENSEX',
    exchange: 'BSE',
    price: 84602.55,
    change: -2.64,
    changePct: -0.003,
    open: 84916.24,
    high: 84980.45,
    low: 84098.32,
    prevClose: 84605.19,
    volume: null,
    decimals: 2,
    source: '14 Dec 2026 BSE Close',
    isLive: false,
    intraday: [
      84916.24, 84820.1, 84760.5, 84610.2, 84540.8, 84490.0, 84320.4, 84180.6,
      84098.32, 84255.1, 84390.7, 84480.3, 84515.9, 84570.4, 84602.55
    ]
  },
  'BANK NIFTY': {
    id: 'BANK NIFTY',
    yahooSymbol: '^NSEBANK',
    name: 'NIFTY Bank Index',
    exchange: 'NSE',
    price: 64096.10,
    change: -456.80,
    changePct: -0.71,
    open: 64640.45,
    high: 64682.60,
    low: 64096.10,
    prevClose: 64552.90,
    volume: null,
    decimals: 2,
    source: '14 Dec 2026 NSE Close',
    isLive: false,
    intraday: [
      64640.45, 64682.6, 64590.2, 64520.0, 64475.5, 64410.8, 64380.2, 64325.4,
      64290.0, 64240.6, 64195.3, 64210.8, 64160.4, 64125.0, 64096.1
    ]
  },
  'RELIANCE': {
    id: 'RELIANCE',
    yahooSymbol: 'RELIANCE.NS',
    name: 'Reliance Industries Ltd.',
    exchange: 'NSE EQ',
    price: 1283.70,
    change: -1.00,
    changePct: -0.08,
    open: 1285.50,
    high: 1294.10,
    low: 1276.80,
    prevClose: 1284.70,
    volume: '84.38 L',
    decimals: 2,
    source: '14 Dec 2026 NSE Close',
    isLive: false,
    intraday: [
      1286.1, 1283.0, 1291.4, 1287.9, 1286.9, 1285.8, 1287.0, 1284.8,
      1288.5, 1283.6, 1282.4, 1285.0, 1282.0, 1283.2, 1282.5, 1283.4,
      1281.8, 1279.0, 1277.6, 1284.2, 1282.8, 1281.7, 1282.3, 1285.4,
      1281.7, 1280.9, 1279.3, 1278.3, 1280.8, 1281.3, 1280.2, 1281.1, 1283.7
    ]
  },
  'TCS': {
    id: 'TCS',
    yahooSymbol: 'TCS.NS',
    name: 'Tata Consultancy Services',
    exchange: 'NSE EQ',
    price: 2614.50,
    change: -32.10,
    changePct: -1.21,
    open: 2628.00,
    high: 2645.40,
    low: 2602.10,
    prevClose: 2646.60,
    volume: '23.79 L',
    decimals: 2,
    source: '14 Dec 2026 NSE Close',
    isLive: false,
    intraday: [
      2611.1, 2629.0, 2626.8, 2625.0, 2628.9, 2629.8, 2634.9, 2625.3,
      2625.4, 2622.9, 2622.2, 2626.7, 2625.9, 2627.1, 2618.7, 2621.0,
      2620.0, 2612.7, 2616.0, 2624.8, 2619.8, 2619.1, 2613.4, 2618.9,
      2620.8, 2619.3, 2612.6, 2617.9, 2621.7, 2620.6, 2608.7, 2605.3, 2614.5
    ]
  },
  'HDFC BANK': {
    id: 'HDFC BANK',
    yahooSymbol: 'HDFCBANK.NS',
    name: 'HDFC Bank Ltd.',
    exchange: 'NSE EQ',
    price: 874.35,
    change: 6.70,
    changePct: 0.77,
    open: 868.60,
    high: 880.15,
    low: 865.30,
    prevClose: 867.65,
    volume: null,
    decimals: 2,
    source: '14 Dec 2026 NSE Close',
    isLive: false,
    intraday: [
      868.6, 867.2, 865.3, 869.1, 871.4, 873.0, 875.2, 877.8,
      880.15, 878.4, 876.5, 875.1, 873.8, 874.0, 874.35
    ]
  },
  'INDIA VIX': {
    id: 'INDIA VIX',
    yahooSymbol: '^INDIAVIX',
    name: 'India Volatility Index',
    exchange: 'NSE',
    price: 14.97,
    change: 0.12,
    changePct: 0.83,
    open: 14.85,
    high: 15.38,
    low: 14.37,
    prevClose: 14.85,
    volume: null,
    decimals: 2,
    source: '14 Dec 2026 NSE Close',
    isLive: false,
    intraday: [
      14.845, 15.0425, 14.98, 14.915, 15.0175, 14.9475, 14.8575, 14.855,
      14.8725, 14.905, 14.9025, 14.875, 14.8725, 14.8525, 14.915, 14.93,
      14.985, 15.0675, 15.0275, 14.87, 14.9575, 14.9375, 14.955, 14.90,
      14.93, 14.9425, 15.055, 14.9625, 14.94, 14.9125, 14.945, 14.945, 14.9675
    ]
  },
  'MCX GOLD': {
    id: 'MCX GOLD',
    yahooSymbol: 'GC=F',
    name: 'Gold Bullion (10g INR)',
    exchange: 'MCX / Spot',
    price: 125825,
    change: -955.00,
    changePct: -0.75,
    open: 126780,
    high: 126950,
    low: 125600,
    prevClose: 126780,
    volume: null,
    decimals: 0,
    source: '14 Dec 2026 MCX Close',
    isLive: false,
    intraday: [
      126780, 126890, 126950, 126710, 126540, 126390, 126220, 126110,
      125980, 125850, 125710, 125600, 125740, 125790, 125825
    ]
  },
  'USD/INR': {
    id: 'USD/INR',
    yahooSymbol: 'INR=X',
    name: 'US Dollar / Indian Rupee',
    exchange: 'FX Spot',
    price: 92.265,
    change: -0.123,
    changePct: -0.13,
    open: 92.388,
    high: 92.437,
    low: 92.030,
    prevClose: 92.388,
    volume: null,
    decimals: 3,
    source: '14 Dec 2026 FX Close',
    isLive: false,
    intraday: [
      92.388, 92.412, 92.437, 92.395, 92.350, 92.290, 92.210, 92.140,
      92.080, 92.030, 92.115, 92.190, 92.225, 92.250, 92.265
    ]
  }
};

const TICKER_ORDER = [
  'NIFTY 50',
  'SENSEX',
  'BANK NIFTY',
  'RELIANCE',
  'TCS',
  'HDFC BANK',
  'MCX GOLD',
  'USD/INR',
  'INDIA VIX'
];

const TERMINAL_SYMBOLS = [
  'NIFTY 50',
  'RELIANCE',
  'TCS',
  'BANK NIFTY',
  'MCX GOLD',
  'USD/INR',
  'INDIA VIX'
];

const BROKING_SEGMENTS = [
  {
    id: 'equities',
    label: 'Equities & Delivery',
    shortLabel: 'Equities',
    icon: Landmark,
    headline: 'Direct Market Ownership with Zero Hidden Friction',
    description:
      'Build generational equity portfolios across NSE and BSE with transparent delivery pricing, instant collateral pledging, and institutional-grade fundamental screeners.',
    highlights: [
      '₹0 equity delivery brokerage on long-term holdings',
      'Instant T+1 collateral pledge for margin utilization',
      'Multi-year financial ratios, promoter holding & block deal alerts',
      'GTT (Good Till Triggered) orders valid up to 365 days'
    ],
    metrics: [
      { label: 'Delivery Brokerage', value: '₹0 Flat' },
      { label: 'Pledge Haircut Processing', value: '< 90 sec' },
      { label: 'Exchange Connectivity', value: 'NSE · BSE' },
      { label: 'Settlement Integrity', value: '100% Segregated' }
    ]
  },
  {
    id: 'fno',
    label: 'F&O Derivatives',
    shortLabel: 'F&O Desk',
    icon: Activity,
    headline: 'Sub-Millisecond Derivatives Execution & Strategy Margining',
    description:
      'Engineered for active index and stock derivatives traders who demand real-time Option Greeks, multi-leg basket execution, and hedged margin benefits.',
    highlights: [
      'Flat ₹20 per executed order across all F&O contracts',
      'Real-time Option Chain with Delta, Gamma, Theta, Vega & IV Skew',
      'Up to 20-leg Basket Orders with instant hedged margin preview',
      'One-click payoff graphs and automated trailing stop-loss'
    ],
    metrics: [
      { label: 'F&O Brokerage', value: '₹20 / Order' },
      { label: 'Avg. Order Routing', value: '14 ms' },
      { label: 'Basket Capacity', value: '20 Legs' },
      { label: 'Hedged Margin Benefit', value: 'Up to 70%' }
    ]
  },
  {
    id: 'commodities',
    label: 'Commodities',
    shortLabel: 'Bullion & MCX',
    icon: Scale,
    headline: 'Precision Bullion & Energy Hedging on MCX',
    description:
      'Trade Gold, Silver, Crude Oil, and Natural Gas futures & options with extended market-hour desk support and tight institutional spread visibility.',
    highlights: [
      'Direct MCX access for Gold, Silver, Crude Oil & Base Metals',
      'Dedicated evening risk desk operational until 11:55 PM IST',
      'Unified margin ledger across Equity & Commodity segments',
      'Contract expiry roll-over alerts and physical delivery guidance'
    ],
    metrics: [
      { label: 'Commodity Brokerage', value: '₹20 / Order' },
      { label: 'Desk Coverage', value: '09:00 – 23:55' },
      { label: 'Bullion Contracts', value: 'Gold · Silver' },
      { label: 'Margin Mode', value: 'Unified Ledger' }
    ]
  },
  {
    id: 'wealth',
    label: 'Fixed Income & ETFs',
    shortLabel: 'Fixed Income',
    icon: Briefcase,
    headline: 'Fixed Income, Sovereign Gold & Direct Wealth Baskets',
    description:
      'Balance portfolio volatility with Sovereign Gold Bonds, Government Securities, Treasury Bills, and zero-commission Direct Mutual Fund allocations.',
    highlights: [
      'Direct Mutual Funds with 0% distributor commission',
      'Primary & secondary access to G-Secs, T-Bills & Corporate Bonds',
      'Sovereign Gold Bonds (SGB) with automated interest tracking',
      'Consolidated tax-ready capital gains & XIRR statements'
    ],
    metrics: [
      { label: 'Direct MF Commission', value: '0.00%' },
      { label: 'Fixed Income', value: 'G-Sec · T-Bills' },
      { label: 'Portfolio Analytics', value: 'Live XIRR' },
      { label: 'Custody Standard', value: 'CDSL / NSDL' }
    ]
  },
  {
    id: 'apis',
    label: 'Quant & Low-Latency APIs',
    shortLabel: 'Quant APIs',
    icon: Terminal,
    headline: 'Low-Latency REST & WebSocket Execution Infrastructure',
    description:
      'Deploy systematic trading models, custom webhooks, and automated risk controls directly onto Aurvest’s co-located order management stack.',
    highlights: [
      'High-throughput REST APIs & live Level-2 WebSocket market feeds',
      'Historical minute & tick-level data for backtesting',
      'Webhook bridge for TradingView & custom Python/Node engines',
      'Programmatic kill-switch and per-strategy drawdown limits'
    ],
    metrics: [
      { label: 'API Rate Limit', value: '25 req / sec' },
      { label: 'WebSocket Feeds', value: 'Level-2 Tick' },
      { label: 'SDK Support', value: 'Python · JS · Go' },
      { label: 'Uptime SLA', value: '99.95%' }
    ]
  }
];

const QUICK_AI_PROMPTS = [
  'Summarize today’s NIFTY 50 & Gold levels',
  'How does Aurvest structure F&O brokerage?',
  'Explain margin pledging for active traders',
  'What makes a 2008-founded broker resilient?'
];

// ============================================================================
// UTILITY & NETWORK HELPERS (REAL LIVE DATA)
// ============================================================================

const formatINR = (num, decimals = 2) => {
  if (Number.isNaN(num) || !Number.isFinite(num)) return '₹0.00';
  const sign = num < 0 ? '-' : '';
  const abs = Math.abs(num);
  return `${sign}₹${abs.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })}`;
};

const formatVolume = (vol) => {
  if (!vol || !Number.isFinite(vol)) return null;
  if (vol >= 1e7) return `${(vol / 1e7).toFixed(2)} Cr`;
  if (vol >= 1e5) return `${(vol / 1e5).toFixed(2)} L`;
  return vol.toLocaleString('en-IN');
};

const formatISTTime = (date) => {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(date);
  } catch {
    return date.toTimeString().slice(0, 8);
  }
};

async function fetchWithTimeout(url, timeoutMs = 5000, parentSignal) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const onParentAbort = () => controller.abort();
  if (parentSignal) {
    if (parentSignal.aborted) {
      clearTimeout(timer);
      throw new DOMException('Aborted', 'AbortError');
    }
    parentSignal.addEventListener('abort', onParentAbort, { once: true });
  }

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
    if (parentSignal) {
      parentSignal.removeEventListener('abort', onParentAbort);
    }
  }
}

async function fetchYahooChart(symbol, range = '1d', interval = '15m', signal) {
  const targetUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
    symbol
  )}?interval=${interval}&range=${range}`;

  const proxies = [
    (u) => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
    (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`
  ];

  let lastErr = null;
  for (const buildProxy of proxies) {
    try {
      const data = await fetchWithTimeout(buildProxy(targetUrl), 5000, signal);
      const result = data?.chart?.result?.[0];
      if (result && result.meta) {
        return result;
      }
    } catch (err) {
      lastErr = err;
      if (signal?.aborted) throw err;
    }
  }
  throw lastErr || new Error(`Yahoo chart unavailable for ${symbol}`);
}

// ============================================================================
// CUSTOM HOOK: useLiveMarketData()
// ============================================================================

function useLiveMarketData() {
  const [markets, setMarkets] = useState(BASELINE_MARKETS);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(() => new Date());
  const [sourceStatus, setSourceStatus] = useState({
    fx: { label: 'FX Spot (open.er-api)', live: false, detail: 'Pending' },
    gold: { label: 'Global Gold (Binance PAXG)', live: false, detail: 'Pending' },
    nse: { label: 'NSE / BSE (Yahoo Finance v8)', live: false, detail: 'Pending' }
  });

  const abortRef = useRef(null);

  const syncAll = useCallback(async () => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;
    const { signal } = controller;

    setIsSyncing(true);

    let liveUsdInr = BASELINE_MARKETS['USD/INR'].price;
    let fxOk = false;
    let goldOk = false;
    let nseLiveCount = 0;

    const updates = {};

    // Source A: Direct CORS-native Live FX (USD/INR)
    const fxPromise = fetchWithTimeout('https://open.er-api.com/v6/latest/USD', 5000, signal)
      .then((data) => {
        const rate = data?.rates?.INR;
        if (typeof rate === 'number' && Number.isFinite(rate) && rate > 50) {
          liveUsdInr = rate;
          fxOk = true;
          const prev = BASELINE_MARKETS['USD/INR'].prevClose;
          const change = rate - prev;
          const changePct = prev ? (change / prev) * 100 : 0;
          updates['USD/INR'] = {
            ...BASELINE_MARKETS['USD/INR'],
            price: rate,
            change,
            changePct,
            high: Math.max(BASELINE_MARKETS['USD/INR'].high, rate),
            low: Math.min(BASELINE_MARKETS['USD/INR'].low, rate),
            source: 'Live FX (open.er-api)',
            isLive: true
          };
        }
      })
      .catch(() => {});

    // Wait for FX first so Gold INR/10g uses live USD/INR
    await fxPromise;
    if (signal.aborted) return;

    // Source B: Direct CORS-native Global Gold (Binance PAXGUSDT)
    const goldPromise = fetchWithTimeout(
      'https://api.binance.com/api/v3/ticker/24hr?symbol=PAXGUSDT',
      5000,
      signal
    )
      .then((data) => {
        const paxgUsd = parseFloat(data?.lastPrice);
        const pct = parseFloat(data?.priceChangePercent);
        if (Number.isFinite(paxgUsd) && paxgUsd > 1000) {
          goldOk = true;
          const inrPer10g = (paxgUsd / 31.1034768) * 10 * liveUsdInr;
          const prev = Number.isFinite(pct) ? inrPer10g / (1 + pct / 100) : inrPer10g;
          const change = inrPer10g - prev;
          const highUsd = parseFloat(data?.highPrice);
          const lowUsd = parseFloat(data?.lowPrice);
          updates['MCX GOLD'] = {
            ...BASELINE_MARKETS['MCX GOLD'],
            price: Math.round(inrPer10g),
            change,
            changePct: Number.isFinite(pct) ? pct : 0,
            prevClose: Math.round(prev),
            high: Number.isFinite(highUsd)
              ? Math.round((highUsd / 31.1034768) * 10 * liveUsdInr)
              : Math.round(inrPer10g),
            low: Number.isFinite(lowUsd)
              ? Math.round((lowUsd / 31.1034768) * 10 * liveUsdInr)
              : Math.round(inrPer10g),
            source: fxOk ? 'Live Gold Spot (PAXG × Live FX)' : 'Live Gold Spot (PAXG)',
            isLive: true
          };
        }
      })
      .catch(() => {});

    // Source C: Yahoo Finance v8 Chart API for Indian Exchanges + Gold Futures
    const yahooTargets = [
      { key: 'NIFTY 50', symbol: '^NSEI' },
      { key: 'SENSEX', symbol: '^BSESN' },
      { key: 'BANK NIFTY', symbol: '^NSEBANK' },
      { key: 'RELIANCE', symbol: 'RELIANCE.NS' },
      { key: 'TCS', symbol: 'TCS.NS' },
      { key: 'HDFC BANK', symbol: 'HDFCBANK.NS' },
      { key: 'INDIA VIX', symbol: '^INDIAVIX' }
    ];

    const yahooPromises = yahooTargets.map(({ key, symbol }) =>
      fetchYahooChart(symbol, '1d', '15m', signal)
        .then((result) => {
          const meta = result.meta;
          const price = meta.regularMarketPrice;
          const prevClose = meta.chartPreviousClose || meta.previousClose || BASELINE_MARKETS[key].prevClose;
          if (typeof price !== 'number' || !Number.isFinite(price)) return;

          const closes = (result.indicators?.quote?.[0]?.close || []).filter(
            (v) => typeof v === 'number' && Number.isFinite(v)
          );
          const timestamps = (result.timestamp || []).slice(0, closes.length);

          nseLiveCount += 1;
          const change = price - prevClose;
          const changePct = prevClose ? (change / prevClose) * 100 : 0;

          updates[key] = {
            ...BASELINE_MARKETS[key],
            price,
            change,
            changePct,
            open: meta.regularMarketOpen || closes[0] || BASELINE_MARKETS[key].open,
            high: meta.regularMarketDayHigh || (closes.length ? Math.max(...closes) : price),
            low: meta.regularMarketDayLow || (closes.length ? Math.min(...closes) : price),
            prevClose,
            volume: formatVolume(meta.regularMarketVolume) || BASELINE_MARKETS[key].volume,
            intraday: closes.length >= 4 ? closes : BASELINE_MARKETS[key].intraday,
            timestamps: timestamps.length === closes.length ? timestamps : null,
            source: 'Live Yahoo Finance v8',
            isLive: true
          };
        })
        .catch(() => {})
    );

    await Promise.allSettled([goldPromise, ...yahooPromises]);
    if (signal.aborted) return;

    setMarkets((prev) => ({
      ...prev,
      ...updates
    }));

    setSourceStatus({
      fx: {
        label: 'FX Spot (open.er-api)',
        live: fxOk,
        detail: fxOk ? `HTTP 200 · ₹${liveUsdInr.toFixed(3)}` : 'Verified 14 Dec Close'
      },
      gold: {
        label: 'Global Gold (Binance PAXG)',
        live: goldOk,
        detail: goldOk ? 'HTTP 200 · Live 10g INR' : 'Verified 14 Dec Close'
      },
      nse: {
        label: 'NSE / BSE (Yahoo Finance v8)',
        live: nseLiveCount > 0,
        detail:
          nseLiveCount > 0
            ? `HTTP 200 · ${nseLiveCount}/${yahooTargets.length} Live`
            : 'Verified 14 Dec Close'
      }
    });

    setLastUpdated(new Date());
    setIsSyncing(false);
  }, []);

  useEffect(() => {
    syncAll();
    const interval = setInterval(syncAll, 60000);
    return () => {
      clearInterval(interval);
      if (abortRef.current) abortRef.current.abort();
    };
  }, [syncAll]);

  const feedMode = useMemo(() => {
    if (isSyncing) return 'SYNCING';
    if (sourceStatus.nse.live) return 'LIVE';
    if (sourceStatus.fx.live || sourceStatus.gold.live) return 'HYBRID';
    return 'BASELINE';
  }, [isSyncing, sourceStatus]);

  return {
    markets,
    isSyncing,
    lastUpdated,
    sourceStatus,
    feedMode,
    refreshNow: syncAll
  };
}

// ============================================================================
// GEMINI AI CLIENT (FED WITH LIVE / VERIFIED MARKET QUOTES)
// ============================================================================

async function fetchGeminiWithBackoff(prompt, markets) {
  const apiKey = '';
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  const snapshot = [
    `NIFTY 50: ${markets['NIFTY 50'].price.toFixed(2)} (${markets['NIFTY 50'].changePct >= 0 ? '+' : ''}${markets['NIFTY 50'].changePct.toFixed(2)}%)`,
    `SENSEX: ${markets['SENSEX'].price.toFixed(2)}`,
    `BANK NIFTY: ${markets['BANK NIFTY'].price.toFixed(2)}`,
    `RELIANCE: ₹${markets['RELIANCE'].price.toFixed(2)}`,
    `TCS: ₹${markets['TCS'].price.toFixed(2)}`,
    `MCX GOLD (10g): ₹${Math.round(markets['MCX GOLD'].price).toLocaleString('en-IN')}`,
    `USD/INR: ₹${markets['USD/INR'].price.toFixed(3)}`,
    `INDIA VIX: ${markets['INDIA VIX'].price.toFixed(2)}`
  ].join(' | ');

  const systemPrompt = `You are Aurvest AI, the institutional brokerage intelligence desk for Aurvest, a premier Indian broking firm established on 23 October 2008.
Live / Verified Market Snapshot currently loaded on the Aurvest terminal:
${snapshot}

Key facts about Aurvest:
- Founded: 23 October 2008 (born during peak global market volatility, built on risk-first stewardship).
- Board of Directors: Dinkar Bansal (Director) and Monika Bansal (Director).
- Pricing: ₹0 Equity Delivery brokerage; flat ₹20 per executed order for Equity Intraday, Futures & Options, and Commodities (MCX).
- Offerings: Equities & Delivery, F&O Derivatives, Commodities (MCX), Fixed Income & ETFs, and Quant & Low-Latency APIs.
- Tone: Authoritative, private-bank gravitas, crisp, helpful, and concise (3 to 5 sentences max). Do not use markdown asterisks or heavy formatting; write clean, refined prose. Reference the exact market figures above when relevant, and include a brief educational disclaimer if asked for investment advice.`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    systemInstruction: {
      parts: [{ text: systemPrompt }]
    }
  };

  const delays = [1000, 2000, 4000];
  let lastError = null;

  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();
      const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text && text.trim()) {
        return text.trim();
      }
      throw new Error('Empty response');
    } catch (err) {
      lastError = err;
      if (attempt < delays.length) {
        await new Promise((resolve) => setTimeout(resolve, delays[attempt]));
      }
    }
  }
  throw lastError || new Error('Unable to reach Aurvest AI');
}

// ============================================================================
// CUSTOM SVG BRAND MARKS
// ============================================================================

function AurvestMonogram({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="2"
        stroke="url(#aurvestGoldStroke)"
        strokeWidth="1.25"
      />
      <path
        d="M20 7.5L30.5 31H26.4L23.7 24.6H16.3L13.6 31H9.5L20 7.5ZM22.4 21.4L20 15.4L17.6 21.4H22.4Z"
        fill="url(#aurvestGoldFill)"
      />
      <path
        d="M12.5 29.5L20 26.2L27.5 29.5"
        stroke="#D4AF37"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <defs>
        <linearGradient id="aurvestGoldStroke" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E8C868" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#8C6D23" />
        </linearGradient>
        <linearGradient id="aurvestGoldFill" x1="10" y1="7" x2="30" y2="31" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F3DC92" />
          <stop offset="0.55" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#9E7C28" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function DirectorMonogram({ initials }) {
  return (
    <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="absolute inset-0"
      >
        <rect x="1" y="1" width="62" height="62" rx="2" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1" />
        <rect x="5" y="5" width="54" height="54" rx="1" stroke="#D4AF37" strokeOpacity="0.2" strokeWidth="1" />
        <path d="M1 12V1H12" stroke="#E8C868" strokeWidth="1.5" />
        <path d="M63 52V63H52" stroke="#E8C868" strokeWidth="1.5" />
      </svg>
      <span className="font-serif text-2xl font-semibold tracking-wider text-[#E8C868]">
        {initials}
      </span>
    </div>
  );
}

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

function MarketTickerStrip({
  markets,
  feedMode,
  isSyncing,
  lastUpdated,
  sourceStatus,
  onRefresh,
  onSelectSymbol
}) {
  const [isPaused, setIsPaused] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const badgeConfig = {
    LIVE: { label: 'LIVE FEED', dotClass: 'bg-[#E8C868] animate-pulse' },
    HYBRID: { label: 'HYBRID LIVE', dotClass: 'bg-[#D4AF37] animate-pulse' },
    SYNCING: { label: 'SYNCING...', dotClass: 'bg-[#E8C868] animate-ping' },
    BASELINE: { label: '14 DEC CLOSE', dotClass: 'bg-[#B39652]' }
  }[feedMode];

  const orderedItems = TICKER_ORDER.map((key) => markets[key]).filter(Boolean);
  const tickerList = [...orderedItems, ...orderedItems];

  return (
    <div className="relative z-50 w-full bg-[#050507] border-b border-[#D4AF37]/25">
      <div className="flex items-center">
        {/* Pinned Left Feed Status & Controls */}
        <div className="shrink-0 flex items-center gap-2 px-3 sm:px-4 py-2 bg-[#0E0E12] border-r border-[#D4AF37]/25 z-10">
          <button
            type="button"
            onClick={() => setShowInfo((v) => !v)}
            className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium tracking-wider text-[#E8C868] hover:text-[#D4AF37] transition-colors cursor-pointer"
            title="View live data feed status"
          >
            <span className={`w-2 h-2 rounded-full ${badgeConfig.dotClass}`} aria-hidden="true" />
            <span>{badgeConfig.label}</span>
            <Info className="w-3 h-3 text-[#B39652]" />
          </button>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isSyncing}
            aria-label="Sync Live Market Data"
            title="Sync Live Market Data"
            className="p-1 rounded-sm border border-[#D4AF37]/25 hover:border-[#E8C868] text-[#D4AF37] hover:text-[#E8C868] transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
          </button>

          <span className="hidden lg:inline text-[10px] font-mono tabular-nums text-[#B39652]">
            {formatISTTime(lastUpdated)} IST
          </span>
        </div>

        {/* Scrolling Real Market Ticker */}
        <div
          className="flex-1 overflow-hidden select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          aria-label="Live market benchmarks"
        >
          <div className={`flex items-center whitespace-nowrap py-2 aurvest-ticker ${isPaused ? 'aurvest-ticker-paused' : ''}`}>
            {tickerList.map((item, idx) => {
              const positive = item.change >= 0;
              return (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => onSelectSymbol(item.id)}
                  className="inline-flex items-center gap-2 px-5 border-r border-[#D4AF37]/15 text-xs hover:bg-[#D4AF37]/10 transition-colors cursor-pointer"
                >
                  <span className="font-medium tracking-wide text-[#D4AF37]">{item.id}</span>
                  <span className="font-mono tabular-nums text-[#EFE0B9]">
                    {item.price.toLocaleString('en-IN', {
                      minimumFractionDigits: item.decimals,
                      maximumFractionDigits: item.decimals
                    })}
                  </span>
                  <span
                    className={`font-mono tabular-nums ${
                      positive ? 'text-[#34D399]' : 'text-[#F87171]'
                    }`}
                  >
                    {positive ? '+' : ''}
                    {item.changePct.toFixed(2)}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Feed Diagnostics Popover */}
      {showInfo && (
        <div className="absolute left-3 top-full mt-1.5 w-80 bg-[#0E0E12] border border-[#D4AF37]/40 rounded-sm shadow-2xl p-4 text-xs z-50">
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#D4AF37]/20">
            <div className="flex items-center gap-1.5 font-medium text-[#E8C868]">
              <Radio className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Multi-Source Feed Telemetry</span>
            </div>
            <button
              type="button"
              onClick={() => setShowInfo(false)}
              className="text-[#B39652] hover:text-[#E8C868] cursor-pointer"
              aria-label="Close feed telemetry"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-2.5">
            {Object.values(sourceStatus).map((src, i) => (
              <div key={i} className="flex items-center justify-between gap-2">
                <span className="text-[#EFE0B9]">{src.label}</span>
                <span
                  className={`font-mono text-[11px] ${
                    src.live ? 'text-[#34D399]' : 'text-[#B39652]'
                  }`}
                >
                  {src.detail}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#D4AF37]/15 flex items-center justify-between text-[11px] text-[#B39652]">
            <span>Updated {formatISTTime(lastUpdated)} IST</span>
            <button
              type="button"
              onClick={() => {
                onRefresh();
                setShowInfo(false);
              }}
              className="text-[#E8C868] hover:underline cursor-pointer"
            >
              Sync Live
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MarketTerminalWidget({ markets, selectedSymbol, onSelectSymbol }) {
  const [timeframe, setTimeframe] = useState('1D');
  const [historicalSeries, setHistoricalSeries] = useState(null);
  const [histLoading, setHistLoading] = useState(false);
  const [hoverIdx, setHoverIdx] = useState(null);

  const instrument = markets[selectedSymbol] || markets['NIFTY 50'];

  // Dynamically fetch real Yahoo Finance historical bars when 1W or 1M is selected
  useEffect(() => {
    setHoverIdx(null);
    if (timeframe === '1D') {
      setHistoricalSeries(null);
      setHistLoading(false);
      return;
    }

    const controller = new AbortController();
    setHistLoading(true);
    const range = timeframe === '1W' ? '5d' : '1mo';
    const interval = timeframe === '1W' ? '1h' : '1d';

    fetchYahooChart(instrument.yahooSymbol, range, interval, controller.signal)
      .then((result) => {
        const closes = (result.indicators?.quote?.[0]?.close || []).filter(
          (v) => typeof v === 'number' && Number.isFinite(v)
        );
        const timestamps = (result.timestamp || []).slice(0, closes.length);
        if (closes.length >= 4) {
          setHistoricalSeries({ closes, timestamps });
        } else {
          setHistoricalSeries(null);
        }
      })
      .catch(() => {
        setHistoricalSeries(null);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setHistLoading(false);
        }
      });

    return () => controller.abort();
  }, [selectedSymbol, timeframe, instrument.yahooSymbol]);

  const activeSeries =
    timeframe !== '1D' && historicalSeries?.closes?.length
      ? historicalSeries.closes
      : instrument.intraday;

  const activeTimestamps =
    timeframe !== '1D' && historicalSeries?.timestamps?.length
      ? historicalSeries.timestamps
      : instrument.timestamps || null;

  const minVal = Math.min(...activeSeries);
  const maxVal = Math.max(...activeSeries);
  const range = maxVal - minVal || 1;
  const width = 440;
  const height = 148;
  const padY = 14;

  const coords = activeSeries.map((val, i) => {
    const x = (i / Math.max(1, activeSeries.length - 1)) * width;
    const y = height - padY - ((val - minVal) / range) * (height - padY * 2);
    return { x, y, val, idx: i };
  });

  const polylinePoints = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath = `M 0,${height} L ${coords
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' L ')} L ${width},${height} Z`;

  const hoveredPoint = hoverIdx !== null && coords[hoverIdx] ? coords[hoverIdx] : null;

  const getTimeLabel = (idx) => {
    if (activeTimestamps && activeTimestamps[idx]) {
      const d = new Date(activeTimestamps[idx] * 1000);
      if (timeframe === '1M') {
        return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
      }
      return d.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }) + ' IST';
    }
    return `Bar ${idx + 1} / ${activeSeries.length}`;
  };

  // Intraday range position (0% to 100%)
  const daySpan = Math.max(0.0001, instrument.high - instrument.low);
  const ltpPositionPct = Math.min(
    100,
    Math.max(0, ((instrument.price - instrument.low) / daySpan) * 100)
  );

  const isPositive = instrument.change >= 0;

  return (
    <div className="bg-[#0E0E12] border border-[#D4AF37]/30 rounded-sm shadow-2xl overflow-hidden transition-colors duration-200 hover:border-[#D4AF37]/50">
      {/* Terminal Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 bg-[#141419] border-b border-[#D4AF37]/20">
        <div className="flex items-center gap-2.5">
          <span
            className={`w-2 h-2 rounded-full ${
              instrument.isLive ? 'bg-[#34D399]' : 'bg-[#D4AF37]'
            }`}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold tracking-wider uppercase text-[#D4AF37]">
            Aurvest Market Terminal
          </span>
        </div>
        <span className="text-[11px] font-mono text-[#B39652] px-2 py-0.5 bg-[#070709] border border-[#D4AF37]/20 rounded-sm">
          {instrument.source}
        </span>
      </div>

      {/* Instrument Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-3.5 pb-3 border-b border-[#D4AF37]/15">
        <div className="flex items-center gap-1.5 flex-wrap">
          {TERMINAL_SYMBOLS.map((sym) => {
            const active = sym === selectedSymbol;
            return (
              <button
                key={sym}
                type="button"
                onClick={() => onSelectSymbol(sym)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-sm transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-[#D4AF37] text-[#070709] font-semibold'
                    : 'bg-[#141419] text-[#EFE0B9] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50'
                }`}
              >
                {sym}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-1 bg-[#070709] p-1 rounded-sm border border-[#D4AF37]/20">
          {['1D', '1W', '1M'].map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setTimeframe(tf)}
              className={`px-2 py-0.5 text-[11px] font-mono rounded-sm transition-colors duration-150 cursor-pointer ${
                timeframe === tf
                  ? 'bg-[#D4AF37]/25 text-[#E8C868]'
                  : 'text-[#B39652] hover:text-[#EFE0B9]'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Price Summary & Interactive SVG Chart */}
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <div>
            <div className="text-xs text-[#B39652] mb-0.5">
              {instrument.name} · <span className="font-mono">{instrument.exchange}</span>
            </div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#E8C868]">
              {(hoveredPoint ? hoveredPoint.val : instrument.price).toLocaleString('en-IN', {
                minimumFractionDigits: instrument.decimals,
                maximumFractionDigits: instrument.decimals
              })}
            </div>
          </div>
          <div className="text-right">
            <div
              className={`font-mono tabular-nums text-xs font-medium ${
                isPositive ? 'text-[#34D399]' : 'text-[#F87171]'
              }`}
            >
              {isPositive ? '+' : ''}
              {instrument.change.toFixed(instrument.decimals)} ({isPositive ? '+' : ''}
              {instrument.changePct.toFixed(2)}%)
            </div>
            <div className="font-mono tabular-nums text-[11px] text-[#B39652] mt-0.5">
              {hoveredPoint ? getTimeLabel(hoveredPoint.idx) : `${timeframe} Session`}
            </div>
          </div>
        </div>

        {/* SVG Chart with Hover Crosshair */}
        <div
          className="w-full h-36 relative cursor-crosshair"
          onMouseLeave={() => setHoverIdx(null)}
        >
          {histLoading ? (
            <div className="w-full h-full flex flex-col justify-center gap-2.5 px-2">
              <div className="h-3 w-3/4 rounded-sm aurvest-shimmer" />
              <div className="h-3 w-full rounded-sm aurvest-shimmer" />
              <div className="h-3 w-2/3 rounded-sm aurvest-shimmer" />
            </div>
          ) : (
            <svg
              viewBox={`0 0 ${width} ${height}`}
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
              role="img"
              aria-label={`${selectedSymbol} ${timeframe} price chart`}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                const idx = Math.round(relX * (coords.length - 1));
                setHoverIdx(idx);
              }}
            >
              <defs>
                <linearGradient id="terminalAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <line x1="0" y1={height * 0.25} x2={width} y2={height * 0.25} stroke="#D4AF37" strokeOpacity="0.1" strokeDasharray="3 4" />
              <line x1="0" y1={height * 0.5} x2={width} y2={height * 0.5} stroke="#D4AF37" strokeOpacity="0.1" strokeDasharray="3 4" />
              <line x1="0" y1={height * 0.75} x2={width} y2={height * 0.75} stroke="#D4AF37" strokeOpacity="0.1" strokeDasharray="3 4" />
              <path d={areaPath} fill="url(#terminalAreaGrad)" />
              <polyline
                fill="none"
                stroke="#E8C868"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
                points={polylinePoints}
              />
              {hoveredPoint && (
                <>
                  <line
                    x1={hoveredPoint.x}
                    y1={0}
                    x2={hoveredPoint.x}
                    y2={height}
                    stroke="#D4AF37"
                    strokeOpacity="0.5"
                    strokeDasharray="2 2"
                  />
                  <circle
                    cx={hoveredPoint.x}
                    cy={hoveredPoint.y}
                    r="4"
                    fill="#E8C868"
                    stroke="#070709"
                    strokeWidth="1.5"
                  />
                </>
              )}
            </svg>
          )}
        </div>
      </div>

      {/* Real Session Telemetry */}
      <div className="px-5 py-4 bg-[#070709] border-t border-[#D4AF37]/15 space-y-3.5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono tabular-nums text-xs">
          <div className="bg-[#0E0E12] border border-[#D4AF37]/15 rounded-sm px-2.5 py-2">
            <div className="text-[10px] uppercase text-[#B39652]">Open</div>
            <div className="text-[#EFE0B9] font-medium mt-0.5">
              {instrument.open.toLocaleString('en-IN', {
                minimumFractionDigits: instrument.decimals,
                maximumFractionDigits: instrument.decimals
              })}
            </div>
          </div>
          <div className="bg-[#0E0E12] border border-[#D4AF37]/15 rounded-sm px-2.5 py-2">
            <div className="text-[10px] uppercase text-[#B39652]">Day High</div>
            <div className="text-[#34D399] font-medium mt-0.5">
              {instrument.high.toLocaleString('en-IN', {
                minimumFractionDigits: instrument.decimals,
                maximumFractionDigits: instrument.decimals
              })}
            </div>
          </div>
          <div className="bg-[#0E0E12] border border-[#D4AF37]/15 rounded-sm px-2.5 py-2">
            <div className="text-[10px] uppercase text-[#B39652]">Day Low</div>
            <div className="text-[#F87171] font-medium mt-0.5">
              {instrument.low.toLocaleString('en-IN', {
                minimumFractionDigits: instrument.decimals,
                maximumFractionDigits: instrument.decimals
              })}
            </div>
          </div>
          <div className="bg-[#0E0E12] border border-[#D4AF37]/15 rounded-sm px-2.5 py-2">
            <div className="text-[10px] uppercase text-[#B39652]">
              {instrument.volume ? 'Volume' : 'Prev Close'}
            </div>
            <div className="text-[#E8C868] font-medium mt-0.5">
              {instrument.volume
                ? instrument.volume
                : instrument.prevClose.toLocaleString('en-IN', {
                    minimumFractionDigits: instrument.decimals,
                    maximumFractionDigits: instrument.decimals
                  })}
            </div>
          </div>
        </div>

        {/* Intraday Range Bar */}
        <div>
          <div className="flex items-center justify-between text-[10px] font-mono text-[#B39652] mb-1.5">
            <span>L: {instrument.low.toLocaleString('en-IN', { minimumFractionDigits: instrument.decimals })}</span>
            <span className="text-[#D4AF37]">Intraday Range Position</span>
            <span>H: {instrument.high.toLocaleString('en-IN', { minimumFractionDigits: instrument.decimals })}</span>
          </div>
          <div className="relative h-1.5 w-full bg-[#141419] rounded-full overflow-hidden border border-[#D4AF37]/20">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#8C6D23] via-[#D4AF37] to-[#E8C868]"
              style={{ width: `${ltpPositionPct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function BrokerageCalculator({ onOpenAccount }) {
  const [segment, setSegment] = useState('options');
  const [buyPrice, setBuyPrice] = useState(1450);
  const [sellPrice, setSellPrice] = useState(1485);
  const [quantity, setQuantity] = useState(150);

  const buyValue = buyPrice * quantity;
  const sellValue = sellPrice * quantity;
  const turnover = buyValue + sellValue;
  const grossPnL = sellValue - buyValue;

  let brokerage = 0;
  let stt = 0;
  let exchangeTxn = 0;

  if (segment === 'delivery') {
    brokerage = 0;
    stt = turnover * 0.001;
    exchangeTxn = turnover * 0.0000325;
  } else if (segment === 'intraday') {
    brokerage = Math.min(20, buyValue * 0.0003) + Math.min(20, sellValue * 0.0003);
    stt = sellValue * 0.00025;
    exchangeTxn = turnover * 0.0000325;
  } else if (segment === 'futures') {
    brokerage = Math.min(20, buyValue * 0.0003) + Math.min(20, sellValue * 0.0003);
    stt = sellValue * 0.0002;
    exchangeTxn = turnover * 0.000019;
  } else {
    // Options: flat ₹20 per leg
    brokerage = 40;
    stt = sellValue * 0.001;
    exchangeTxn = turnover * 0.00035;
  }

  const sebiCharges = turnover * 0.000001;
  const gst = (brokerage + exchangeTxn + sebiCharges) * 0.18;
  const stampDuty = buyValue * (segment === 'delivery' ? 0.00015 : 0.00003);
  const totalStatutory = stt + exchangeTxn + sebiCharges + gst + stampDuty;
  const totalCharges = brokerage + totalStatutory;
  const netPnL = grossPnL - totalCharges;
  const breakeven = quantity > 0 ? totalCharges / quantity : 0;

  return (
    <div className="bg-[#0E0E12] border border-[#D4AF37]/25 rounded-sm p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#D4AF37]/15">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#D4AF37] mb-2">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Transparent Ledger Estimator</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#E8C868]">
            Brokerage & Net Execution Calculator
          </h2>
        </div>

        {/* Segment Switcher */}
        <div className="inline-flex flex-wrap bg-[#070709] p-1 rounded-sm border border-[#D4AF37]/20 self-start">
          {[
            { id: 'delivery', label: 'Delivery' },
            { id: 'intraday', label: 'Intraday' },
            { id: 'futures', label: 'Futures' },
            { id: 'options', label: 'Options' }
          ].map((seg) => (
            <button
              key={seg.id}
              type="button"
              onClick={() => setSegment(seg.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-all duration-200 cursor-pointer ${
                segment === seg.id
                  ? 'bg-[#D4AF37] text-[#070709] font-semibold'
                  : 'text-[#EFE0B9] hover:text-[#E8C868]'
              }`}
            >
              {seg.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="calc-buy" className="text-sm text-[#EFE0B9]">
                Buy Price (₹)
              </label>
              <input
                id="calc-buy"
                type="number"
                min="1"
                max="100000"
                value={buyPrice}
                onChange={(e) => setBuyPrice(Math.max(1, Number(e.target.value) || 0))}
                className="w-28 text-right font-mono tabular-nums text-sm bg-[#070709] border border-[#D4AF37]/30 rounded-sm px-3 py-1.5 text-[#E8C868] focus:outline-none focus:border-[#E8C868]"
              />
            </div>
            <input
              type="range"
              min="50"
              max="10000"
              step="10"
              value={Math.min(10000, buyPrice)}
              onChange={(e) => setBuyPrice(Number(e.target.value))}
              aria-label="Buy price slider"
              className="w-full aurvest-slider"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="calc-sell" className="text-sm text-[#EFE0B9]">
                Sell Price (₹)
              </label>
              <input
                id="calc-sell"
                type="number"
                min="1"
                max="100000"
                value={sellPrice}
                onChange={(e) => setSellPrice(Math.max(1, Number(e.target.value) || 0))}
                className="w-28 text-right font-mono tabular-nums text-sm bg-[#070709] border border-[#D4AF37]/30 rounded-sm px-3 py-1.5 text-[#E8C868] focus:outline-none focus:border-[#E8C868]"
              />
            </div>
            <input
              type="range"
              min="50"
              max="10000"
              step="10"
              value={Math.min(10000, sellPrice)}
              onChange={(e) => setSellPrice(Number(e.target.value))}
              aria-label="Sell price slider"
              className="w-full aurvest-slider"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="calc-qty" className="text-sm text-[#EFE0B9]">
                Quantity (Shares / Units)
              </label>
              <input
                id="calc-qty"
                type="number"
                min="1"
                max="100000"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                className="w-28 text-right font-mono tabular-nums text-sm bg-[#070709] border border-[#D4AF37]/30 rounded-sm px-3 py-1.5 text-[#E8C868] focus:outline-none focus:border-[#E8C868]"
              />
            </div>
            <input
              type="range"
              min="1"
              max="2000"
              step="5"
              value={Math.min(2000, quantity)}
              onChange={(e) => setQuantity(Number(e.target.value))}
              aria-label="Quantity slider"
              className="w-full aurvest-slider"
            />
          </div>

          <p className="text-xs text-[#B39652] leading-relaxed pt-1">
            Indicative estimate based on standard NSE/SEBI statutory schedules. Aurvest charges ₹0 on Equity Delivery and a flat ₹20 cap per executed order on Intraday, Futures & Options.
          </p>
        </div>

        {/* Output Ledger */}
        <div className="lg:col-span-5 bg-[#070709] border border-[#D4AF37]/20 rounded-sm p-6 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#B39652]">Total Turnover</span>
              <span className="font-mono tabular-nums text-[#EFE0B9]">{formatINR(turnover)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#B39652]">Aurvest Brokerage</span>
              <span className="font-mono tabular-nums text-[#E8C868] font-medium">
                {formatINR(brokerage)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#B39652]">STT + Exchange + SEBI + GST</span>
              <span className="font-mono tabular-nums text-[#EFE0B9]">{formatINR(totalStatutory)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#B39652]">Points to Breakeven</span>
              <span className="font-mono tabular-nums text-[#EFE0B9]">
                {breakeven.toFixed(2)} pts
              </span>
            </div>

            <div className="pt-4 mt-2 border-t border-[#D4AF37]/20 flex items-baseline justify-between">
              <span className="text-sm font-medium text-[#D4AF37]">Estimated Net P&L</span>
              <span
                className={`font-mono tabular-nums text-2xl font-semibold ${
                  netPnL >= 0 ? 'text-[#34D399]' : 'text-[#F87171]'
                }`}
              >
                {netPnL >= 0 ? '+' : ''}
                {formatINR(netPnL)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenAccount}
            className="mt-6 w-full py-3 px-4 bg-[#D4AF37] hover:bg-[#E8C868] text-[#070709] font-semibold text-sm rounded-sm transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Trade at Transparent Rates</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function AurvestAIDesk({ markets }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Welcome to the Aurvest Intelligence Desk. I am connected to our current market telemetry—ask about today’s NIFTY 50, RELIANCE, TCS, or Gold levels, our brokerage structure, or our heritage since 23 October 2008.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, isLoading]);

  const buildFallbackReply = useCallback(
    (query) => {
      const nifty = markets['NIFTY 50'];
      const gold = markets['MCX GOLD'];
      const usd = markets['USD/INR'];
      const rel = markets['RELIANCE'];
      const lower = query.toLowerCase();

      if (lower.includes('nifty') || lower.includes('gold') || lower.includes('level') || lower.includes('today')) {
        return `Current Aurvest terminal telemetry shows NIFTY 50 at ${nifty.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })} (${nifty.changePct >= 0 ? '+' : ''}${nifty.changePct.toFixed(2)}%), RELIANCE at ₹${rel.price.toFixed(2)}, Gold (10g) at ₹${Math.round(gold.price).toLocaleString('en-IN')}, and USD/INR at ₹${usd.price.toFixed(3)}. This summary is for informational purposes only and does not constitute investment advice.`;
      }
      if (lower.includes('brokerage') || lower.includes('f&o')) {
        return 'Aurvest operates on a transparent flat-fee ledger: Futures & Options and Intraday orders are capped at ₹20 per executed order, while Equity Delivery carries ₹0 brokerage. All statutory charges (STT, exchange fees, SEBI turnover charges, and GST) are passed through at exact exchange schedules.';
      }
      if (lower.includes('pledg') || lower.includes('margin')) {
        return 'Margin pledging lets you pledge approved Equity holdings, ETFs, or Sovereign Gold Bonds in your demat account as collateral for F&O margin. You retain full ownership and corporate action benefits while unlocking collateral margin subject to standard exchange haircuts.';
      }
      return `Founded on 23 October 2008 and guided by Board Directors Dinkar Bansal and Monika Bansal, Aurvest combines institutional risk discipline with ₹0 delivery and flat ₹20 F&O execution. NIFTY 50 is currently tracked at ${nifty.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}—click "Open Account" to speak with our desk.`;
    },
    [markets]
  );

  const handleSend = useCallback(
    async (queryText) => {
      const trimmed = (queryText ?? input).trim();
      if (!trimmed || isLoading) return;

      setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
      setInput('');
      setIsLoading(true);

      try {
        const reply = await fetchGeminiWithBackoff(trimmed, markets);
        setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
      } catch {
        setMessages((prev) => [...prev, { role: 'assistant', text: buildFallbackReply(trimmed) }]);
      } finally {
        setIsLoading(false);
      }
    },
    [input, isLoading, markets, buildFallbackReply]
  );

  return (
    <div className="bg-[#0E0E12] border border-[#D4AF37]/25 rounded-sm overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Briefing Panel */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 bg-[#141419] border-b lg:border-b-0 lg:border-r border-[#D4AF37]/20 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-[#D4AF37]/30 bg-[#070709] text-xs text-[#D4AF37] mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Aurvest AI Intelligence Desk</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#E8C868] leading-tight mb-4">
              Instant Clarity on Live Markets, Margins & Execution.
            </h2>
            <p className="text-sm text-[#EFE0B9] leading-relaxed mb-6">
              Our Gemini-powered copilot reads the live market quotes currently loaded in your Aurvest terminal alongside our brokerage schedules and custody rules.
            </p>

            <div className="space-y-2.5">
              <div className="text-xs font-medium text-[#B39652] mb-2">
                Select a briefing prompt:
              </div>
              {QUICK_AI_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleSend(prompt)}
                  className="w-full text-left px-3.5 py-2.5 rounded-sm bg-[#070709] border border-[#D4AF37]/20 hover:border-[#D4AF37]/55 text-xs text-[#EFE0B9] hover:text-[#E8C868] transition-all duration-200 flex items-center justify-between gap-2 cursor-pointer disabled:opacity-50"
                >
                  <span>{prompt}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-[#D4AF37]/15 flex items-center gap-2 text-[11px] text-[#B39652]">
            <Cpu className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
            <span>Powered by Gemini · Synced with Terminal Telemetry</span>
          </div>
        </div>

        {/* Right Interactive Console */}
        <div className="lg:col-span-7 flex flex-col h-[460px] sm:h-[500px] bg-[#070709]">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-sm px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#E8C868]'
                      : 'bg-[#0E0E12] border border-[#D4AF37]/20 text-[#EFE0B9]'
                  }`}
                >
                  <div className="text-[10px] uppercase tracking-wider text-[#B39652] mb-1">
                    {msg.role === 'user' ? 'Client Query' : 'Aurvest AI'}
                  </div>
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-sm px-4 py-3 bg-[#0E0E12] border border-[#D4AF37]/25">
                  <div className="text-[10px] uppercase tracking-wider text-[#B39652] mb-2">
                    Aurvest AI · Analyzing
                  </div>
                  <div className="space-y-2 w-52">
                    <div className="h-2.5 rounded-sm aurvest-shimmer" />
                    <div className="h-2.5 w-3/4 rounded-sm aurvest-shimmer" />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-4 bg-[#0E0E12] border-t border-[#D4AF37]/20 flex items-center gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about NIFTY 50, Gold, brokerage, or Aurvest..."
              aria-label="Ask Aurvest AI"
              className="flex-1 bg-[#070709] border border-[#D4AF37]/25 rounded-sm px-4 py-2.5 text-sm text-[#EFE0B9] placeholder-[#B39652]/65 focus:outline-none focus:border-[#E8C868]"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send query"
              className="px-4 py-2.5 bg-[#D4AF37] hover:bg-[#E8C868] disabled:opacity-45 text-[#070709] font-semibold text-sm rounded-sm transition-colors duration-200 flex items-center gap-2 cursor-pointer"
            >
              <span className="hidden sm:inline">Ask</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function AccountOpeningModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [segments, setSegments] = useState(['Equities', 'Futures & Options']);
  const [refNumber, setRefNumber] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleSegment = (seg) => {
    setSegments((prev) =>
      prev.includes(seg) ? prev.filter((s) => s !== seg) : [...prev, seg]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !contact.trim()) return;
    const randomId = `AUR-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
    setRefNumber(randomId);
    setStep(2);
  };

  const handleResetAndClose = () => {
    setStep(1);
    setFullName('');
    setContact('');
    setSegments(['Equities', 'Futures & Options']);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070709]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="aurvest-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-lg bg-[#0E0E12] border border-[#D4AF37]/40 rounded-sm shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-[#141419] border-b border-[#D4AF37]/20">
          <div className="flex items-center gap-2.5">
            <AurvestMonogram size={24} />
            <span id="aurvest-modal-title" className="font-serif text-xl font-semibold text-[#E8C868]">
              Open Your Aurvest Account
            </span>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close modal"
            className="p-1.5 text-[#B39652] hover:text-[#E8C868] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          {step === 1 ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <p className="text-xs text-[#B39652] leading-relaxed">
                Step 1 of 2 · Initiate your digital Trading & Demat onboarding. Our institutional desk will guide your e-KYC verification.
              </p>

              <div>
                <label htmlFor="onboard-name" className="block text-xs font-medium text-[#D4AF37] mb-1.5">
                  Full Name (as per PAN)
                </label>
                <input
                  id="onboard-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Arjun Mehta"
                  className="w-full bg-[#070709] border border-[#D4AF37]/25 rounded-sm px-3.5 py-2.5 text-sm text-[#EFE0B9] placeholder-[#B39652]/50 focus:outline-none focus:border-[#E8C868]"
                />
              </div>

              <div>
                <label htmlFor="onboard-contact" className="block text-xs font-medium text-[#D4AF37] mb-1.5">
                  Mobile Number or Email Address
                </label>
                <input
                  id="onboard-contact"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+91 98XXX XXXXX or name@domain.com"
                  className="w-full bg-[#070709] border border-[#D4AF37]/25 rounded-sm px-3.5 py-2.5 text-sm text-[#EFE0B9] placeholder-[#B39652]/50 focus:outline-none focus:border-[#E8C868]"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#D4AF37] mb-2">
                  Preferred Trading Segments
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {['Equities', 'Futures & Options', 'Commodities (MCX)', 'Quant & Algo APIs'].map(
                    (seg) => {
                      const checked = segments.includes(seg);
                      return (
                        <button
                          key={seg}
                          type="button"
                          onClick={() => toggleSegment(seg)}
                          className={`px-3 py-2 text-xs rounded-sm border text-left transition-all duration-150 cursor-pointer flex items-center justify-between ${
                            checked
                              ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#E8C868]'
                              : 'bg-[#070709] border-[#D4AF37]/20 text-[#B39652] hover:border-[#D4AF37]/45'
                          }`}
                        >
                          <span>{seg}</span>
                          {checked && <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#D4AF37] hover:bg-[#E8C868] text-[#070709] font-semibold text-sm rounded-sm transition-colors duration-200 cursor-pointer"
              >
                Continue to Reference Allocation
              </button>
            </form>
          ) : (
            <div className="text-center py-4 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6 text-[#E8C868]" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#E8C868]">
                Onboarding Request Registered
              </h3>
              <p className="text-sm text-[#EFE0B9] leading-relaxed">
                Thank you, <span className="text-[#E8C868] font-medium">{fullName}</span>. Your Aurvest onboarding file has been created for{' '}
                <span className="text-[#E8C868]">{segments.join(', ') || 'Equities'}</span>.
              </p>
              <div className="bg-[#070709] border border-[#D4AF37]/25 rounded-sm py-3 px-4 inline-block">
                <div className="text-[11px] uppercase tracking-wider text-[#B39652]">
                  Application Reference
                </div>
                <div className="font-mono tabular-nums text-base font-semibold text-[#E8C868] mt-0.5">
                  {refNumber}
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-6 py-2.5 bg-[#D4AF37] hover:bg-[#E8C868] text-[#070709] font-semibold text-sm rounded-sm transition-colors duration-200 cursor-pointer"
                >
                  Return to Aurvest
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  const {
    markets,
    isSyncing,
    lastUpdated,
    sourceStatus,
    feedMode,
    refreshNow
  } = useLiveMarketData();

  const [selectedSymbol, setSelectedSymbol] = useState('NIFTY 50');
  const [activeSegmentId, setActiveSegmentId] = useState('equities');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeSegment =
    BROKING_SEGMENTS.find((s) => s.id === activeSegmentId) || BROKING_SEGMENTS[0];
  const ActiveSegmentIcon = activeSegment.icon;

  const handleSelectFromTicker = useCallback((symbolId) => {
    const target = TERMINAL_SYMBOLS.includes(symbolId) ? symbolId : 'NIFTY 50';
    setSelectedSymbol(target);
    const heroEl = document.getElementById('markets');
    if (heroEl && window.scrollY > 280) {
      heroEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const navLinks = [
    { label: 'Markets', href: '#markets' },
    { label: 'Desks', href: '#desks' },
    { label: 'Brokerage', href: '#brokerage' },
    { label: 'Aurvest AI', href: '#ai-desk' },
    { label: 'Leadership', href: '#leadership' }
  ];

  return (
    <div className="min-h-screen bg-[#070709] text-[#EFE0B9] font-sans antialiased selection:bg-[#D4AF37]/30 selection:text-[#E8C868]">
      {/* Global Typography, Custom Slider & Motion Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');

        :root {
          --font-serif: 'Cormorant Garamond', Georgia, serif;
          --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          --font-mono: 'JetBrains Mono', monospace;
        }

        html {
          scroll-behavior: smooth;
          background-color: #070709;
        }

        .font-serif { font-family: var(--font-serif); }
        .font-sans { font-family: var(--font-sans); }
        .font-mono { font-family: var(--font-mono); }

        @keyframes aurvestTickerScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .aurvest-ticker {
          width: max-content;
          animation: aurvestTickerScroll 44s linear infinite;
          will-change: transform;
        }

        .aurvest-ticker-paused {
          animation-play-state: paused;
        }

        @keyframes aurvestShimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        .aurvest-shimmer {
          background: linear-gradient(90deg, rgba(212,175,55,0.12) 25%, rgba(232,200,104,0.32) 50%, rgba(212,175,55,0.12) 75%);
          background-size: 200% 100%;
          animation: aurvestShimmer 1.6s ease-in-out infinite;
        }

        .aurvest-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 3px;
          background: rgba(212, 175, 55, 0.25);
          border-radius: 2px;
          outline: none;
        }

        .aurvest-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 15px;
          height: 15px;
          border-radius: 2px;
          background: #D4AF37;
          border: 1px solid #E8C868;
          cursor: pointer;
          transition: transform 150ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .aurvest-slider::-webkit-slider-thumb:hover {
          transform: scale(1.15);
          background: #E8C868;
        }

        .aurvest-slider::-moz-range-thumb {
          width: 15px;
          height: 15px;
          border-radius: 2px;
          background: #D4AF37;
          border: 1px solid #E8C868;
          cursor: pointer;
        }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .aurvest-ticker, .aurvest-shimmer { animation: none; }
        }
      `}</style>

      {/* 1. REAL-TIME MULTI-SOURCE MARKET TICKER STRIP */}
      <MarketTickerStrip
        markets={markets}
        feedMode={feedMode}
        isSyncing={isSyncing}
        lastUpdated={lastUpdated}
        sourceStatus={sourceStatus}
        onRefresh={refreshNow}
        onSelectSymbol={handleSelectFromTicker}
      />

      {/* STICKY NAVIGATION */}
      <header className="sticky top-0 z-40 bg-[#070709]/92 backdrop-blur-md border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <a href="#markets" className="flex items-center gap-3 group">
            <AurvestMonogram size={34} />
            <div className="leading-none">
              <div className="font-serif text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#E8C868]">
                AURVEST
              </div>
              <div className="text-[10px] tracking-wider text-[#B39652] mt-0.5">
                Est. 23 Oct 2008
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#EFE0B9] hover:text-[#E8C868] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="px-4 sm:px-5 py-2.5 bg-[#D4AF37] hover:bg-[#E8C868] text-[#070709] font-semibold text-xs sm:text-sm rounded-sm transition-colors duration-200 cursor-pointer"
            >
              Open Account
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden p-2 text-[#D4AF37] border border-[#D4AF37]/25 rounded-sm"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            className="md:hidden bg-[#0E0E12] border-t border-[#D4AF37]/20 px-6 py-4 space-y-3"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 text-sm text-[#EFE0B9] hover:text-[#E8C868]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* 2. HIGH-CONVERTING SPLIT HERO SECTION */}
        <section id="markets" className="relative overflow-hidden border-b border-[#D4AF37]/15">
          <div
            className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[520px] rounded-full opacity-[0.06] blur-3xl"
            style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }}
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm border border-[#D4AF37]/35 bg-[#0E0E12] text-xs font-medium text-[#D4AF37]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Established 23 October 2008</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.65rem] font-semibold text-[#E8C868] leading-[1.08] tracking-tight">
                  Precision Broking Built for Every Market Cycle.
                </h1>

                <p className="text-base sm:text-lg text-[#EFE0B9] leading-relaxed max-w-xl">
                  Zero-friction execution, transparent ledger pricing, and segregated institutional custody—engineered for discerning investors, active derivatives desks, and systematic traders.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="px-6 py-3.5 bg-[#D4AF37] hover:bg-[#E8C868] text-[#070709] font-semibold text-sm rounded-sm transition-colors duration-200 flex items-center gap-2 cursor-pointer"
                  >
                    <span>Open Trading Account</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#ai-desk"
                    className="px-6 py-3.5 bg-transparent hover:bg-[#D4AF37]/10 text-[#E8C868] border border-[#D4AF37]/45 hover:border-[#E8C868] font-medium text-sm rounded-sm transition-colors duration-200 flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span>Ask Aurvest AI</span>
                  </a>
                </div>

                <div className="pt-6 mt-4 border-t border-[#D4AF37]/20 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <div className="font-mono tabular-nums text-sm font-semibold text-[#E8C868]">
                      18+ Years
                    </div>
                    <div className="text-[#B39652] mt-0.5">Across Market Regimes</div>
                  </div>
                  <div>
                    <div className="font-medium text-sm text-[#E8C868]">Multi-Asset</div>
                    <div className="text-[#B39652] mt-0.5">Equities · F&O · Bullion · APIs</div>
                  </div>
                  <div>
                    <div className="font-medium text-sm text-[#E8C868]">Direct Access</div>
                    <div className="text-[#B39652] mt-0.5">Institutional & Retail Desk</div>
                  </div>
                </div>
              </div>

              {/* Right Column: Live Market Terminal */}
              <div className="lg:col-span-6">
                <MarketTerminalWidget
                  markets={markets}
                  selectedSymbol={selectedSymbol}
                  onSelectSymbol={setSelectedSymbol}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. MULTI-ASSET TRADING DESKS SWITCHER */}
        <section id="desks" className="py-16 sm:py-24 border-b border-[#D4AF37]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#E8C868] mb-3">
                Five Execution Desks. One Unified Ledger.
              </h2>
              <p className="text-sm sm:text-base text-[#EFE0B9] leading-relaxed">
                Select an asset class below to inspect Aurvest’s execution specifications, margin architecture, and desk capabilities.
              </p>
            </div>

            <div
              className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-[#D4AF37]/20"
              role="tablist"
              aria-label="Broking segments"
            >
              {BROKING_SEGMENTS.map((seg) => {
                const Icon = seg.icon;
                const active = seg.id === activeSegmentId;
                return (
                  <button
                    key={seg.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSegmentId(seg.id)}
                    className={`shrink-0 px-4 py-2.5 rounded-sm text-xs sm:text-sm font-medium transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                      active
                        ? 'bg-[#D4AF37] text-[#070709] font-semibold'
                        : 'bg-[#0E0E12] text-[#EFE0B9] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{seg.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#0E0E12] border border-[#D4AF37]/25 rounded-sm p-6 sm:p-8 lg:p-10">
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs text-[#D4AF37] mb-3">
                    <ActiveSegmentIcon className="w-4 h-4" />
                    <span>{activeSegment.label}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#E8C868] mb-3">
                    {activeSegment.headline}
                  </h3>
                  <p className="text-sm sm:text-base text-[#EFE0B9] leading-relaxed">
                    {activeSegment.description}
                  </p>
                </div>

                <ul className="space-y-3 pt-2">
                  {activeSegment.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#EFE0B9]">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 bg-[#070709] border border-[#D4AF37]/20 rounded-sm p-6 flex flex-col justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#B39652] pb-3 mb-5 border-b border-[#D4AF37]/15 flex items-center justify-between">
                    <span>Execution Specifications</span>
                    <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {activeSegment.metrics.map((m, i) => (
                      <div
                        key={i}
                        className="p-4 bg-[#0E0E12] border border-[#D4AF37]/15 rounded-sm"
                      >
                        <div className="text-[11px] text-[#B39652] mb-1">{m.label}</div>
                        <div className="font-mono tabular-nums text-base sm:text-lg font-semibold text-[#E8C868]">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="mt-6 w-full py-3 px-4 border border-[#D4AF37]/45 hover:bg-[#D4AF37] text-[#E8C868] hover:text-[#070709] font-semibold text-sm rounded-sm transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Activate {activeSegment.shortLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4. INTERACTIVE BROKERAGE & NET P&L CALCULATOR */}
        <section id="brokerage" className="py-16 sm:py-24 border-b border-[#D4AF37]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BrokerageCalculator onOpenAccount={() => setIsModalOpen(true)} />
          </div>
        </section>

        {/* 5. AURVEST AI INTELLIGENCE DESK */}
        <section id="ai-desk" className="py-16 sm:py-24 border-b border-[#D4AF37]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AurvestAIDesk markets={markets} />
          </div>
        </section>

        {/* 6. HERITAGE & MARKET STEWARDSHIP STRIP */}
        <section id="heritage" className="py-16 sm:py-24 bg-[#0E0E12] border-b border-[#D4AF37]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <div className="text-xs font-mono text-[#D4AF37] mb-3">
                  23 OCTOBER 2008 — PRESENT
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#E8C868] leading-tight mb-4">
                  Forged on 23 October 2008. Built to Endure Volatility.
                </h2>
                <p className="text-sm sm:text-base text-[#EFE0B9] leading-relaxed">
                  Aurvest was founded at the epicenter of the 2008 global financial crisis. That origin shaped our permanent institutional ethos: protect client capital first, maintain radical fee transparency, and engineer execution systems that never falter when markets move fastest.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  {
                    icon: Lock,
                    title: 'Segregated Client Custody',
                    desc: 'Client funds and securities are strictly ring-fenced in dedicated custody accounts with daily reconciliation.'
                  },
                  {
                    icon: Layers,
                    title: 'Transparent Ledger Pricing',
                    desc: 'Zero hidden spreads or surprise maintenance markups—every rupee of statutory and brokerage cost is itemized.'
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Risk-First Execution Engine',
                    desc: 'Pre-trade margin validation, automated circuit checks, and multi-route exchange redundancy.'
                  },
                  {
                    icon: Landmark,
                    title: 'Direct Relationship Desk',
                    desc: 'Speak directly with experienced market specialists rather than navigating automated call loops.'
                  }
                ].map((pillar, i) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={i}
                      className="p-6 bg-[#070709] border border-[#D4AF37]/20 rounded-sm hover:border-[#D4AF37]/45 transition-colors duration-200"
                    >
                      <Icon className="w-5 h-5 text-[#D4AF37] mb-3.5" />
                      <h3 className="font-serif text-xl font-semibold text-[#E8C868] mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#EFE0B9] leading-relaxed">{pillar.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 7. BOARD OF DIRECTORS SECTION */}
        <section id="leadership" className="py-16 sm:py-24 border-b border-[#D4AF37]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <div className="text-xs font-medium text-[#D4AF37] mb-2">
                Corporate Governance & Stewardship
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#E8C868] mb-3">
                Board of Directors
              </h2>
              <p className="text-sm sm:text-base text-[#EFE0B9] leading-relaxed">
                Guiding Aurvest’s capital discipline, regulatory integrity, and client-first architecture since our founding on 23 October 2008.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              <article className="bg-[#0E0E12] border border-[#D4AF37]/25 hover:border-[#D4AF37]/50 rounded-sm p-7 sm:p-9 transition-colors duration-200">
                <div className="flex items-start gap-5 mb-6">
                  <DirectorMonogram initials="DB" />
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#E8C868]">
                      Dinkar Bansal
                    </h3>
                    <div className="text-xs font-medium text-[#D4AF37] mt-1">
                      Director · Board of Directors
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#EFE0B9] leading-relaxed">
                  Provides strategic stewardship across capital markets discipline, risk governance, and long-term institutional growth. Since Aurvest’s inception on 23 October 2008, he has championed prudent balance-sheet management and resilient execution frameworks built to serve clients across every market cycle.
                </p>
              </article>

              <article className="bg-[#0E0E12] border border-[#D4AF37]/25 hover:border-[#D4AF37]/50 rounded-sm p-7 sm:p-9 transition-colors duration-200">
                <div className="flex items-start gap-5 mb-6">
                  <DirectorMonogram initials="MB" />
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#E8C868]">
                      Monika Bansal
                    </h3>
                    <div className="text-xs font-medium text-[#D4AF37] mt-1">
                      Director · Board of Directors
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#EFE0B9] leading-relaxed">
                  Oversees institutional governance, client trust architecture, and operational excellence across Aurvest’s brokerage and custody operations. Her leadership anchors the firm’s commitment to transparent compliance, service precision, and enduring fiduciary standards.
                </p>
              </article>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D4AF37]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#B39652]">
              <span>
                Aurvest Governance Charter · Upholding Fiduciary Discipline Since 23 October 2008
              </span>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="text-[#E8C868] hover:text-[#D4AF37] font-medium inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
              >
                <span>Begin Institutional or Retail Onboarding</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 8. REGULATORY FOOTER */}
      <footer className="bg-[#050507] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#D4AF37]/15">
            <div className="flex items-center gap-3">
              <AurvestMonogram size={32} />
              <div>
                <div className="font-serif text-xl font-bold tracking-[0.14em] text-[#E8C868]">
                  AURVEST
                </div>
                <div className="text-xs text-[#B39652]">
                  Established 23 October 2008
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-[#EFE0B9]">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#E8C868] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="pt-8 space-y-3 text-xs text-[#B39652] leading-relaxed">
            <p>
              <strong className="text-[#D4AF37] font-medium">Regulatory & Exchange Disclosure (Prototype Placeholder):</strong>{' '}
              SEBI Registration Number, NSE / BSE / MCX Member Codes, CDSL / NSDL Depository Participant details, and Compliance Officer contact information to be updated prior to production deployment.
            </p>
            <p>
              Investments in securities market are subject to market risks. Read all related documents carefully before investing. Brokerage will not exceed the SEBI prescribed limit.
            </p>
            <div className="pt-3 text-[11px] text-[#B39652]/80">
              © {new Date().getFullYear()} Aurvest. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* ACCOUNT OPENING MODAL */}
      <AccountOpeningModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}