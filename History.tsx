import { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Plus, Minus } from 'lucide-react';
import { coinById, formatUsd, formatAmount, type Coin, type Transaction } from '@/data/demo';
import { CoinIcon, EmptyState } from '@/components/ui';

type Filter = 'all' | 'buy' | 'sell' | 'send' | 'receive';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'buy', label: 'Buy' },
  { key: 'sell', label: 'Sell' },
  { key: 'send', label: 'Send' },
  { key: 'receive', label: 'Receive' },
];

export default function History({ transactions, onSelectCoin }: { transactions: Transaction[]; onSelectCoin: (coin: Coin) => void }) {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = filter === 'all' ? transactions : transactions.filter((t) => t.type === filter);

  return (
    <div className="flex flex-col gap-4 px-4 pb-28 pt-4">
      <header className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-slate-100">Transactions</h1>
        <span className="text-xs text-slate-500">{visible.length} records</span>
      </header>

      <p className="rounded-2xl border border-amber-400/25 bg-amber-400/5 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-400">
        <span className="font-bold text-amber-300">DEMO DATA.</span> These records are invented for
        the prototype. No blockchain transactions exist or are listed here.
      </p>

      <p className="rounded-2xl border border-amber-400/25 bg-amber-400/5 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-400">
        <span className="font-bold text-amber-300">DEMO DATA.</span> These records are invented for
        the prototype. No blockchain transactions exist or are listed here.
      </p>

      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              filter === f.key
                ? 'bg-brand-600 text-white shadow-glow'
                : 'border border-navy-600 bg-navy-850 text-slate-400 hover:text-slate-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState message="No transactions of this type yet." />
      ) : (
        <ol className="relative flex flex-col gap-3">
          {visible.map((tx) => {
            const coin = coinById(tx.coinId);
            const incoming = tx.type === 'buy' || tx.type === 'receive';
            const Icon = tx.type === 'buy' ? Plus : tx.type === 'sell' ? Minus : tx.type === 'receive' ? ArrowDownLeft : ArrowUpRight;
            const pending = tx.status === 'pending';
            return (
              <li key={tx.id}>
                <button
                  onClick={() => onSelectCoin(coin)}
                  className="flex w-full items-center gap-3 rounded-2xl border border-navy-700/60 bg-navy-850 p-3 text-left transition-colors hover:border-brand-500/40"
                >
                  <div className="relative">
                    <CoinIcon coin={coin} size={38} />
                    <span
                      className={`absolute -bottom-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full border-2 border-navy-850 ${
                        incoming ? 'bg-up/20 text-up' : 'bg-down/20 text-down'
                      }`}
                      style={{ width: 18, height: 18 }}
                    >
                      <Icon className="h-2.5 w-2.5" />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold capitalize text-slate-100">
                      {tx.type} {coin.symbol}
                    </p>
                    <p className="text-xs text-slate-400">
                      {new Date(tx.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                      {' · '}
                      {new Date(tx.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`font-mono text-sm font-semibold ${incoming ? 'text-up' : 'text-slate-200'}`}>
                      {incoming ? '+' : '−'}
                      {formatAmount(tx.amount)} {coin.symbol}
                    </p>
                    <p className="font-mono text-xs text-slate-500">{formatUsd(tx.value)}</p>
                    {pending && (
                      <span className="mt-0.5 inline-block rounded-full bg-amber-400/10 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">
                        Pending
                      </span>
                    )}
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
