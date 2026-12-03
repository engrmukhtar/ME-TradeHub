// All data in this file is DEMO ONLY. Nothing here reflects live market
// prices, real balances, or real blockchain/network activity.

export interface Coin {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  color: string;
  sparkline: number[];
}

export interface Holding {
  coinId: string;
  amount: number;
}

export interface Transaction {
  id: string;
  coinId: string;
  type: 'buy' | 'sell' | 'receive' | 'send';
  amount: number;
  value: number;
  date: string;
  status: 'completed' | 'pending';
}

// Deterministic pseudo-random sparkline so charts don't jump between renders
function makeSparkline(seed: number, trend: number): number[] {
  const points: number[] = [];
  let value = 50;
  for (let i = 0; i < 24; i++) {
    const wobble = Math.sin(seed + i * 1.7) * 4 + Math.cos(seed * 2 + i) * 2.5;
    value += wobble * 0.6 + trend * 0.9;
    points.push(value);
  }
  return points;
}

export const DEMO_COINS: Coin[] = [
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 96420.5,
    change24h: 2.14,
    marketCap: 1_906_000_000_000,
    volume24h: 48_200_000_000,
    color: '#f7931a',
    sparkline: makeSparkline(3, 0.8),
  },
  {
    id: 'eth',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 3284.72,
    change24h: 1.62,
    marketCap: 395_000_000_000,
    volume24h: 21_400_000_000,
    color: '#627eea',
    sparkline: makeSparkline(7, 0.55),
  },
  {
    id: 'me',
    name: 'ME Network',
    symbol: 'ME',
    price: 12.84,
    change24h: 6.48,
    marketCap: 6_420_000_000,
    volume24h: 842_000_000,
    color: '#3b82f6',
    sparkline: makeSparkline(11, 1.4),
  },
  {
    id: 'sol',
    name: 'Solana',
    symbol: 'SOL',
    price: 214.31,
    change24h: -1.28,
    marketCap: 102_000_000_000,
    volume24h: 5_900_000_000,
    color: '#9945ff',
    sparkline: makeSparkline(5, -0.4),
  },
  {
    id: 'bnb',
    name: 'BNB',
    symbol: 'BNB',
    price: 712.08,
    change24h: 0.87,
    marketCap: 103_000_000_000,
    volume24h: 2_100_000_000,
    color: '#f3ba2f',
    sparkline: makeSparkline(9, 0.3),
  },
  {
    id: 'xrp',
    name: 'XRP',
    symbol: 'XRP',
    price: 2.41,
    change24h: -3.05,
    marketCap: 138_000_000_000,
    volume24h: 7_800_000_000,
    color: '#25a3dd',
    sparkline: makeSparkline(13, -1.1),
  },
  {
    id: 'ada',
    name: 'Cardano',
    symbol: 'ADA',
    price: 0.98,
    change24h: 4.12,
    marketCap: 34_500_000_000,
    volume24h: 1_600_000_000,
    color: '#0033ad',
    sparkline: makeSparkline(17, 0.95),
  },
  {
    id: 'doge',
    name: 'Dogecoin',
    symbol: 'DOGE',
    price: 0.372,
    change24h: -2.36,
    marketCap: 54_800_000_000,
    volume24h: 3_300_000_000,
    color: '#c2a633',
    sparkline: makeSparkline(21, -0.7),
  },
];

export const DEMO_HOLDINGS: Holding[] = [
  { coinId: 'btc', amount: 0.042 },
  { coinId: 'eth', amount: 1.85 },
  { coinId: 'me', amount: 640 },
  { coinId: 'sol', amount: 12.5 },
];

export const DEMO_TRANSACTIONS: Transaction[] = [
  { id: 'tx-01', coinId: 'me', type: 'receive', amount: 250, value: 3210.0, date: '2026-12-02T14:32:00Z', status: 'pending' },
  { id: 'tx-02', coinId: 'btc', type: 'buy', amount: 0.012, value: 1157.05, date: '2026-11-30T09:12:00Z', status: 'completed' },
  { id: 'tx-03', coinId: 'sol', type: 'buy', amount: 8.2, value: 1757.34, date: '2026-11-28T18:45:00Z', status: 'completed' },
  { id: 'tx-04', coinId: 'eth', type: 'send', amount: 0.6, value: 1970.83, date: '2026-11-25T11:03:00Z', status: 'completed' },
  { id: 'tx-05', coinId: 'doge', type: 'buy', amount: 4200, value: 1562.4, date: '2026-11-21T08:27:00Z', status: 'completed' },
  { id: 'tx-06', coinId: 'eth', type: 'receive', amount: 1.2, value: 3941.66, date: '2026-11-18T16:54:00Z', status: 'completed' },
  { id: 'tx-07', coinId: 'xrp', type: 'sell', amount: 900, value: 2169.0, date: '2026-11-15T13:20:00Z', status: 'completed' },
];

export interface NetworkInfo {
  name: string;
  status: 'operational' | 'degraded' | 'maintenance';
  blockHeight: number;
  avgBlockTime: string;
  activeValidators: number;
  tps: number;
  gasFee: string;
  stakingApy: number;
}

// Demo network snapshot for the ME Network page
export const ME_NETWORK: NetworkInfo = {
  name: 'ME Network Mainnet',
  status: 'operational',
  blockHeight: 8_421_907,
  avgBlockTime: '2.1s',
  activeValidators: 148,
  tps: 3_240,
  gasFee: '$0.0012',
  stakingApy: 7.2,
};

export function coinById(id: string): Coin {
  const coin = DEMO_COINS.find((c) => c.id === id);
  if (!coin) throw new Error(`Unknown coin id: ${id}`);
  return coin;
}

export function formatUsd(value: number, opts: { compact?: boolean } = {}): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: opts.compact ? 'compact' : 'standard',
    maximumFractionDigits: value >= 1000 || opts.compact ? 0 : value >= 1 ? 2 : 4,
  }).format(value);
}

export function formatAmount(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: amount >= 1000 ? 0 : amount >= 1 ? 4 : 6,
  }).format(amount);
}

export function formatChange(change: number): string {
  return `${change >= 0 ? '+' : ''}${change.toFixed(2)}%`;
}

export function totalPortfolioValue(holdings: Holding[]): number {
  return holdings.reduce((sum, h) => sum + coinById(h.coinId).price * h.amount, 0);
}
