import { useState } from 'react';
import { coinById, formatUsd, type Coin, type Transaction } from '@/data/demo';
import { CoinIcon, SearchBar, useCoinSearch, CoinRow, EmptyState } from '@/components/ui';

interface Props {
  watchlist: string[];
  onToggleWatch: (coinId: string) => void;
  onSelectCoin: (coin: Coin) => void;
  transactions: Transaction[];
  initialQuery?: string;
}

export default function Markets({ watchlist, onToggleWatch, onSelectCoin, transactions, initialQuery = '' }: Props) {
  const [query, setQuery] = useState(initialQuery);  const [tab, setTab] = useState<'all' | 'gainers' | 'losers' | 'watchlist'>('all');
  const results = useCoinSearch(query);

  let coins = results;
  if (tab === 'gainers') coins = [...coins].filter((c) => c.change24h >= 0).sort((a, b) => b.change24h - a.change24h);
  if (tab === 'losers') coins = [...coins].filter((c) => c.change24h < 0).sort((a, b) => a.change24h - b.change24h);
  if (tab === 'watchlist') coins = coins.filter((c) => watchlist.includes(c.id));

  return (
    <div className="flex flex-col gap-4 px-4 pb-28 pt-4">
      <header className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-slate-100">Markets</h1>
        <span className="text-xs text-slate-500">{coins.length} coins</span>
      </header>

      <SearchBar value={query} onChange={setQuery} placeholder="Search by name or symbol…" />

      <p className="rounded-2xl border border-amber-400/25 bg-amber-400/5 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-400">
        <span className="font-bold text-amber-300">DEMO DATA.</span> All prices and charts are sample
        values — no live market feed is connected.
      </p>

      {/* Tabs */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        {(
          [
            ['all', 'All'],
            ['gainers', 'Gainers'],
            ['losers', 'Losers'],
            ['watchlist', `Watchlist${watchlist.length ? ` (${watchlist.length})` : ''}`],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              tab === key
                ? 'bg-brand-600 text-white shadow-glow'
                : 'border border-navy-600 bg-navy-850 text-slate-400 hover:text-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Coin list */}
      {coins.length === 0 ? (
        <EmptyState message={tab === 'watchlist' ? 'Nothing here yet — tap the star on a coin to watch it.' : 'No coins match your search.'} />
      ) : (
        <div className="flex flex-col gap-2">
          {coins.map((coin) => (
            <CoinRow
              key={coin.id}
              coin={coin}
              onSelect={onSelectCoin}
              watched={watchlist.includes(coin.id)}
              onToggleWatch={onToggleWatch}
            />
          ))}
        </div>
      )}

      {/* Recent trades */}
      {tab === 'all' && !query && (
        <section className="mt-2">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-300">Recent demo trades</h2>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
            {transactions.slice(0, 5).map((tx) => {
              const coin = coinById(tx.coinId);
              return (
                <button
                  key={tx.id}
                  onClick={() => onSelectCoin(coin)}
                  className="shrink-0 rounded-xl border border-navy-700/60 bg-navy-850 px-3 py-2 text-left transition-colors hover:border-brand-500/40"
                >
                  <p className="text-xs font-semibold text-slate-200">
                    <span className={tx.type === 'sell' || tx.type === 'send' ? 'text-down' : 'text-up'}>
                      {tx.type.toUpperCase()}
                    </span>{' '}
                    {coin.symbol}
                  </p>
                  <p className="font-mono text-[11px] text-slate-500">{formatUsd(tx.value)}</p>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
