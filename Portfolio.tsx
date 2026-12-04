import { coinById, formatUsd, formatAmount, totalPortfolioValue, type Coin } from '@/data/demo';
import { CoinIcon, DemoBadge } from '@/components/ui';

interface Props {
  holdings: { coinId: string; amount: number }[];
  onSelectCoin: (coin: Coin) => void;
}

const INVESTED = 58_000; // demo cost basis

export default function Portfolio({ holdings, onSelectCoin }: Props) {
  const total = totalPortfolioValue(holdings);
  const pnl = total - INVESTED;
  const pnlPct = INVESTED > 0 ? (pnl / INVESTED) * 100 : 0;
  const best = [...holdings]
    .map((h) => ({ holding: h, coin: coinById(h.coinId) }))
    .sort((a, b) => b.coin.change24h - a.coin.change24h)[0];

  // Simple allocation bar segments
  const palette = ['#3b82f6', '#22c55e', '#f59e0b', '#f43f5e', '#06b6d4', '#a78bfa'];
  const segments = holdings.map((h, i) => ({
    pct: total > 0 ? ((coinById(h.coinId).price * h.amount) / total) * 100 : 0,
    color: palette[i % palette.length],
    coin: coinById(h.coinId),
  }));

  return (
    <div className="flex flex-col gap-6 px-4 pb-28 pt-4">
      <header className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-slate-100">Portfolio</h1>
        <DemoBadge />
      </header>

      <p className="rounded-2xl border border-amber-400/25 bg-amber-400/5 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-400">
        <span className="font-bold text-amber-300">DEMO DATA.</span> Holdings and profit/loss are
        sample values — nothing is read from any wallet or blockchain.
      </p>

      <section className="rounded-3xl border border-navy-700/60 bg-navy-850 p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Total value</p>
        <p className="mt-1 font-mono text-3xl font-bold text-slate-100">{formatUsd(total)}</p>
        <div className="mt-2 flex items-center gap-2">
          <span className={`rounded-full px-2 py-0.5 text-xs font-semibold font-mono ${pnl >= 0 ? 'bg-up/10 text-up' : 'bg-down/10 text-down'}`}>
            {pnl >= 0 ? '+' : '−'}{formatUsd(Math.abs(pnl))} ({pnlPct >= 0 ? '+' : ''}{pnlPct.toFixed(1)}%)
          </span>
          <span className="text-xs text-slate-500">all time (demo)</span>
        </div>
        {best && (
          <p className="mt-3 text-xs text-slate-400">
            Best performer today: <span className="font-semibold text-brand-400">{best.coin.symbol}</span>{' '}
            <span className="text-up">+{best.coin.change24h.toFixed(2)}%</span>
          </p>
        )}
      </section>

      {/* Allocation */}
      <section>
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-300">Allocation</h2>
        <div className="overflow-hidden rounded-2xl border border-navy-700/60 bg-navy-850 p-4">
          <div className="flex h-3 overflow-hidden rounded-full bg-navy-700">
            {segments.map((s) => (
              <div key={s.coin.id} style={{ width: `${s.pct}%`, backgroundColor: s.color }} title={`${s.coin.symbol} ${s.pct.toFixed(1)}%`} />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {segments.map((s) => (
              <div key={s.coin.id} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: s.color }} />
                <span className="text-xs font-semibold text-slate-200">{s.coin.symbol}</span>
                <span className="ml-auto font-mono text-xs text-slate-400">{s.pct.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Holdings detail */}
      <section>
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-300">Holdings</h2>
        <div className="flex flex-col gap-2">
          {holdings.map((h) => {
            const coin = coinById(h.coinId);
            const value = coin.price * h.amount;
            const share = total > 0 ? (value / total) * 100 : 0;
            return (
              <button
                key={h.coinId}
                onClick={() => onSelectCoin(coin)}
                className="flex items-center gap-3 rounded-2xl border border-navy-700/60 bg-navy-850 p-3 text-left transition-colors hover:border-brand-500/40 active:scale-[0.99]"
              >
                <CoinIcon coin={coin} size={38} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-100">{coin.name}</p>
                  <p className="font-mono text-xs text-slate-400">
                    {formatAmount(h.amount)} {coin.symbol} · {share.toFixed(1)}%
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm font-semibold text-slate-100">{formatUsd(value)}</p>
                  <p className="font-mono text-xs text-slate-500">{formatUsd(coin.price)}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
