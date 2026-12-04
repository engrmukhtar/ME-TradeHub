import { useState } from 'react';
import BottomNav, { type TabKey } from '@/components/BottomNav';
import CoinDetail from '@/components/CoinDetail';
import FeatureStubSheet from '@/components/FeatureStubSheet';
import AboutSheet from '@/components/AboutSheet';
import Dashboard from '@/screens/Dashboard';
import Markets from '@/screens/Markets';
import Portfolio from '@/screens/Portfolio';
import History from '@/screens/History';
import Network from '@/screens/Network';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import {
  DEMO_HOLDINGS,
  DEMO_TRANSACTIONS,
  type Coin,
} from '@/data/demo';

const DEFAULT_WATCHLIST = ['btc', 'me', 'sol'];

export default function App() {
  const [tab, setTab] = useState<TabKey>('dashboard');
  const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);
  const [stubFeature, setStubFeature] = useState<string | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [watchlist, setWatchlist] = useLocalStorage<string[]>('methub.watchlist', DEFAULT_WATCHLIST);

  const toggleWatch = (coinId: string) =>
    setWatchlist((prev) => (prev.includes(coinId) ? prev.filter((id) => id !== coinId) : [...prev, coinId]));

  const openCoin = (coin: Coin) => setSelectedCoin(coin);

  return (
    <div className="mx-auto min-h-screen max-w-md bg-navy-950">
      <main key={tab} className="animate-fade-up">
        {tab === 'dashboard' && (
          <Dashboard
            holdings={DEMO_HOLDINGS}
            transactions={DEMO_TRANSACTIONS}
            watchlist={watchlist}
            onSelectCoin={openCoin}
            onGoToMarkets={() => setTab('markets')}
            onStubAction={setStubFeature}
          />
        )}
        {tab === 'markets' && (
          <Markets
            watchlist={watchlist}
            onToggleWatch={toggleWatch}
            onSelectCoin={openCoin}
            transactions={DEMO_TRANSACTIONS}
          />
        )}
        {tab === 'portfolio' && <Portfolio holdings={DEMO_HOLDINGS} onSelectCoin={openCoin} />}
        {tab === 'history' && <History transactions={DEMO_TRANSACTIONS} onSelectCoin={openCoin} />}
        {tab === 'network' && <Network onOpenAbout={() => setAboutOpen(true)} />}
      </main>

      <BottomNav active={tab} onChange={setTab} />

      {selectedCoin && (
        <CoinDetail
          coin={selectedCoin}
          onClose={() => setSelectedCoin(null)}
          onStubAction={(feature) => {
            setSelectedCoin(null);
            setStubFeature(feature);
          }}
        />
      )}
      <FeatureStubSheet open={stubFeature !== null} feature={stubFeature ?? ''} onClose={() => setStubFeature(null)} />
      <AboutSheet open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  );
}
