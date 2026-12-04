import { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, Eye, TrendingUp, Wallet } from 'lucide-react';
import {
  coinById,
  formatUsd,
  formatAmount,
  formatChange,
  totalPortfolioValue,
  type Coin,
  type Holding,
  type Transaction,
} from '@/data/demo';
import { CoinIcon, Sparkline, ChangeBadge, DemoBadge } from '@/components/ui';

interface Props {
  holdings: Holding[];
  transactions: Transaction[];
  watchlist: string[];
  onSelectCoin: (coin: Coin) => void;
  onGoToMarkets: () => void;
  onStubAction: (feature: string) => void;
}

export default function Dashboard({ holdings, transactions, watchlist, onSelectCoin, onGoToMarkets, onStubAction }: Props) {
  const [hidden, setHidden] = useState(false);
  const total = totalPortfolioValue(holdings);
  const dayChange = holdings.reduce((sum, h) => {
    const coin = coinById(h.coinId);
    return sum + coin.price * h.amount * (coin.change24h / 100);
  }, 0);
  const dayChangePct = total > 0 ? (dayChange / (total - dayChange || total)) * 100 : 0;
  const watched = watchlist
    .map((id) => coinById(id))
    .filter(Boolean)
    .slice(0, 4);

  return (
    <div className="flex flex-col gap-6 px-4 pb-28 pt-4">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Welcome back</p>
          <h1 className="text-lg font-bold text-slate-100">ME TradeHub</h1>
        </div>
        <DemoBadge />
      </header>

      <p className="rounded-2xl border border-amber-400/25 bg-amber-400/5 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-400">
        <span className="font-bold text-amber-300">DEMO DATA.</span> This hackathon prototype shows
        sample balances and prices only. No wallet, funds, or blockchain are connected.
      </p>

      {/* Balance card */}
      <section className="animate-fade-up rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-navy-800 p-5 shadow-glow">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-brand-100">
            <Wallet className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wide">Total balance</span>
          </div>
          <button
            onClick={() => setHidden((v) => !v)}
            className="rounded-full p-1.5 text-brand-100 transition-colors hover:bg-white/10 active:scale-95"
            aria-label={hidden ? 'Show balance' : 'Hide balance'}
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-3 font-mono text-3xl font-bold tracking-tight text-white">
          {hidden ? '••••••' : formatUsd(total)}
        </p>
        <div className="mt-1.5 flex items-center gap-2 text-sm">
          <span className={`flex items-center gap-1 font-semibold ${dayChange >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
            {dayChange >= 0 ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
            {hidden ? '•••' : formatUsd(Math.abs(dayChange))}
          </span>
          <span className="text-brand-200/80">today ({formatChange(dayChangePct)})</span>
        </div>
        <div className="mt-4 flex gap-3">
          <button
            onClick={() => onStubAction('Deposits')}
            className="flex-1 rounded-xl bg-white py-2.5 text-sm font-bold text-brand-700 transition-transform active:scale-95"
          >
            Deposit
          </button>
          <button
            onClick={() => onStubAction('Withdrawals')}
            className="flex-1 rounded-xl bg-white/15 py-2.5 text-sm font-bold text-white backdrop-blur transition-transform active:scale-95"
          >
            Withdraw
          </button>
        </div>
        <p className="mt-3 text-center text-[11px] text-brand-100/80">
          Balance is DEMO DATA — deposits and withdrawals are not integrated.
        </p>
      </section>

      {/* Quick stats */}
      <section className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-navy-700/60 bg-navy-850 p-4">
          <div className="flex items-center gap-1.5 text-slate-400">
            <TrendingUp className="h-3.5 w-3.5" />
            <span className="text-xs font-medium">Assets held</span>
          </div>
          <p className="mt-1.5 font-mono text-xl font-bold text-slate-100">{holdings.length}</p>
        </div>
        <div className="rounded-2xl border border-navy-700/60 bg-navy-850 p-4">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Eye className="h-3.5 w-3.5" />
            <span className="text-xs font-medium">Watching</span>
          </div>
          <p className="mt-1.5 font-mono text-xl font-bold text-slate-100">{watchlist.length}</p>
        </div>
      </section>

      {/* Holdings preview */}
      <section>
        <SectionHeader title="Your assets" />
        <div className="flex flex-col gap-2">
          {holdings.map((h) => {
            const coin = coinById(h.coinId);
            const value = coin.price * h.amount;
            return (
              <button
                key={h.coinId}
                onClick={() => onSelectCoin(coin)}
                className="flex items-center gap-3 rounded-2xl border border-navy-700/60 bg-navy-850 p-3 text-left transition-colors hover:border-brand-500/40 active:scale-[0.99]"
              >
                <CoinIcon coin={coin} size={36} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-100">{coin.symbol}</p>
                  <p className="font-mono text-xs text-slate-400">{formatAmount(h.amount)} {coin.symbol}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm font-semibold text-slate-100">{formatUsd(value)}</p>
                  <ChangeBadge change={coin.change24h} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Watchlist preview */}
      <section>
        <SectionHeader title="Watchlist" action={{ label: 'View all', onClick: onGoToMarkets }} />
        {watched.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-navy-600 p-6 text-center text-sm text-slate-500">
            No coins watched yet. Star some in Markets.
          </div>
        ) : (
          <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
            {watched.map((coin) => (
              <button
                key={coin.id}
                onClick={() => onSelectCoin(coin)}
                className="w-36 shrink-0 rounded-2xl border border-navy-700/60 bg-navy-850 p-3 text-left transition-colors hover:border-brand-500/40"
              >
                <CoinIcon coin={coin} size={30} />
                <p className="mt-2 text-sm font-semibold text-slate-100">{coin.symbol}</p>
                <p className="font-mono text-sm text-slate-300">{formatUsd(coin.price)}</p>
                <div className="mt-1 flex items-center justify-between">
                  <ChangeBadge change={coin.change24h} />
                  <Sparkline points={coin.sparkline} positive={coin.change24h >= 0} />
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Recent activity */}
      <section>
        <SectionHeader title="Recent activity" />
        <div className="flex flex-col gap-2">
          {transactions.slice(0, 3).map((tx) => {
            const coin = coinById(tx.coinId);
            const incoming = tx.type === 'buy' || tx.type === 'receive';
            return (
              <div key={tx.id} className="flex items-center gap-3 rounded-2xl border border-navy-700/60 bg-navy-850 p-3">
                <CoinIcon coin={coin} size={36} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold capitalize text-slate-100">{tx.type} {coin.symbol}</p>
                  <p className="text-xs text-slate-400">
                    {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`font-mono text-sm font-semibold ${incoming ? 'text-up' : 'text-slate-200'}`}>
                    {incoming ? '+' : '−'}{formatAmount(tx.amount)}
                  </p>
                  <p className="font-mono text-xs text-slate-500">{formatUsd(tx.value)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function SectionHeader({ title, action }: { title: string; action?: { label: string; onClick: () => void } }) {
  return (
    <div className="mb-2 flex items-center justify-between">
      <h2 className="text-sm font-bold uppercase tracking-wide text-slate-300">{title}</h2>
      {action && (
        <button onClick={action.onClick} className="text-xs font-semibold text-brand-400 transition-colors hover:text-brand-300">
          {action.label}
        </button>
      )}
    </div>
  );
}
