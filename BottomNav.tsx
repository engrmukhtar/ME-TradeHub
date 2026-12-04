import { LayoutDashboard, LineChart, Wallet, History, Network } from 'lucide-react';

export type TabKey = 'dashboard' | 'markets' | 'portfolio' | 'history' | 'network';

const TABS: { key: TabKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'dashboard', label: 'Home', icon: LayoutDashboard },
  { key: 'markets', label: 'Markets', icon: LineChart },
  { key: 'portfolio', label: 'Portfolio', icon: Wallet },
  { key: 'history', label: 'History', icon: History },
  { key: 'network', label: 'ME Net', icon: Network },
];

export default function BottomNav({ active, onChange }: { active: TabKey; onChange: (tab: TabKey) => void }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-700/70 bg-navy-900/95 backdrop-blur" aria-label="Main navigation">
      <div className="mx-auto flex max-w-md items-stretch justify-around px-2 pb-[env(safe-area-inset-bottom)]">
        {TABS.map(({ key, label, icon: Icon }) => {
          const isActive = active === key;
          return (
            <button
              key={key}
              onClick={() => onChange(key)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-1 flex-col items-center gap-0.5 px-1 py-2.5 text-[10px] font-semibold transition-colors ${
                isActive ? 'text-brand-400' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <span
                className={`flex h-8 w-14 items-center justify-center rounded-full transition-all duration-200 ${
                  isActive ? 'bg-brand-500/15' : ''
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 2} />
              </span>
              {label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
