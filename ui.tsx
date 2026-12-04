import { Search, X } from 'lucide-react';
import { DEMO_COINS, formatUsd, formatChange, type Coin } from '@/data/demo';

export function CoinIcon({ coin, size = 40 }: { coin: Coin; size?: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full font-bold text-white shadow-card"
      style={{
        width: size,
        height: size,
        backgroundColor: coin.color,
        fontSize: size * 0.36,
      }}
      aria-hidden
    >
      {coin.symbol.slice(0, 2)}
    </div>
  );
}

export function Sparkline({ points, positive }: { points: number[]; positive: boolean }) {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const w = 64;
  const h = 24;
  const step = w / (points.length - 1);
  const path = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${(i * step).toFixed(1)},${(h - ((p - min) / range) * h).toFixed(1)}`)
    .join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="shrink-0" aria-hidden>
      <path d={path} fill="none" stroke={positive ? '#22c55e' : '#f43f5e'} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function ChangeBadge({ change }: { change: number }) {
  const positive = change >= 0;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold font-mono ${
        positive ? 'bg-up/10 text-up' : 'bg-down/10 text-down'
      }`}
    >
      {formatChange(change)}
    </span>
  );
}

export function DemoBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-300 ${className}`}
    >
      <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
      Demo data
    </span>
  );
}

export function SearchBar({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? 'Search coins…'}
        className="w-full rounded-2xl border border-navy-600 bg-navy-850 py-3 pl-11 pr-10 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-brand-500"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-500 hover:text-slate-200"
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export function CoinRow({
  coin,
  onSelect,
  watched,
  onToggleWatch,
}: {
  coin: Coin;
  onSelect: (coin: Coin) => void;
  watched?: boolean;
  onToggleWatch?: (coinId: string) => void;
}) {
  const positive = coin.change24h >= 0;
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(coin)}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(coin)}
      className="flex w-full items-center gap-3 rounded-2xl border border-navy-700/60 bg-navy-850 p-3 text-left transition-colors active:border-brand-500/50 hover:border-brand-500/40 cursor-pointer"
    >
      <CoinIcon coin={coin} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-100">{coin.name}</p>
        <p className="text-xs text-slate-400">{coin.symbol}</p>
      </div>
      <Sparkline points={coin.sparkline} positive={positive} />
      <div className="text-right">
        <p className="font-mono text-sm font-semibold text-slate-100">{formatUsd(coin.price)}</p>
        <ChangeBadge change={coin.change24h} />
      </div>
      {onToggleWatch && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWatch(coin.id);
          }}
          className={`shrink-0 rounded-full p-1.5 transition-colors ${
            watched ? 'text-amber-300' : 'text-slate-600 hover:text-slate-300'
          }`}
          aria-label={watched ? `Remove ${coin.symbol} from watchlist` : `Add ${coin.symbol} to watchlist`}
        >
          <StarIcon filled={!!watched} />
        </button>
      )}
    </div>
  );
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-navy-600 py-10 text-center">
      <Search className="h-6 w-6 text-slate-600" />
      <p className="text-sm text-slate-500">{message}</p>
    </div>
  );
}

export function useCoinSearch(query: string): Coin[] {
  const q = query.trim().toLowerCase();
  if (!q) return DEMO_COINS;
  return DEMO_COINS.filter(
    (c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q)
  );
}

