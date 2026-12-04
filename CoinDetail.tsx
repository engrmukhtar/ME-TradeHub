import { X } from 'lucide-react';
import { coinById, formatUsd, formatAmount, type Coin } from '@/data/demo';
import { CoinIcon, Sparkline, ChangeBadge, DemoBadge } from '@/components/ui';

interface Props {
  coin: Coin;
  onClose: () => void;
  onStubAction: (feature: string) => void;
}

export default function CoinDetail({ coin, onClose, onStubAction }: Props) {
  const positive = coin.change24h >= 0;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={`${coin.name} details`}>
      <button className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={onClose} aria-label="Close" />
      <div className="animate-slide-in relative w-full max-w-md rounded-t-3xl border-t border-navy-600 bg-navy-900 p-5 pb-8">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-navy-600" />
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-navy-800 p-1.5 text-slate-400 transition-colors hover:text-slate-100"
          aria-label="Close details"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3">
          <CoinIcon coin={coin} size={48} />
          <div>
            <p className="text-base font-bold text-slate-100">{coin.name}</p>
            <p className="text-xs text-slate-400">{coin.symbol} · spot price</p>
          </div>
          <DemoBadge className="ml-auto" />
        </div>

        <div className="mt-5 flex items-end justify-between">
          <div>
            <p className="font-mono text-3xl font-bold text-slate-100">{formatUsd(coin.price)}</p>
            <div className="mt-1 flex items-center gap-2">
              <ChangeBadge change={coin.change24h} />
              <span className="text-xs text-slate-500">24h</span>
            </div>
          </div>
          <Sparkline points={coin.sparkline} positive={positive} />
        </div>

        {/* Larger chart */}
        <div className="mt-4 rounded-2xl border border-navy-700/60 bg-navy-850 p-3">
          <svg viewBox="0 0 240 80" className="w-full" aria-hidden>
            <polyline
              points={coin.sparkline
                .map((p, i) => {
                  const min = Math.min(...coin.sparkline);
                  const max = Math.max(...coin.sparkline);
                  const y = 76 - ((p - min) / (max - min || 1)) * 68;
                  return `${(i / (coin.sparkline.length - 1)) * 232 + 4},${y.toFixed(1)}`;
                })
                .join(' ')}
              fill="none"
              stroke={positive ? '#22c55e' : '#f43f5e'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="text-center text-[11px] text-slate-500">Demo price trend — not live market data</p>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-navy-850 p-3">
            <dt className="text-xs text-slate-400">Market cap</dt>
            <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-100">{formatUsd(coin.marketCap, { compact: true })}</dd>
          </div>
          <div className="rounded-xl bg-navy-850 p-3">
            <dt className="text-xs text-slate-400">24h volume</dt>
            <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-100">{formatUsd(coin.volume24h, { compact: true })}</dd>
          </div>
        </dl>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            onClick={() => onStubAction(`Buying ${coin.symbol}`)}
            className="rounded-xl bg-up py-3 text-sm font-bold text-navy-950 transition-transform active:scale-95"
          >
            Buy {coin.symbol}
          </button>
          <button
            onClick={() => onStubAction(`Selling ${coin.symbol}`)}
            className="rounded-xl bg-navy-700 py-3 text-sm font-bold text-slate-100 transition-transform active:scale-95"
          >
            Sell {coin.symbol}
          </button>
        </div>
        <p className="mt-3 text-center text-[11px] text-slate-500">
          Price is DEMO DATA — trading is not integrated, so these buttons open a status notice.
        </p>
      </div>
    </div>
  );
}
