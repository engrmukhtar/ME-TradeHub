import { X, Target, ShieldCheck, Map } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AboutSheet({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label="About ME TradeHub">
      <button className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={onClose} aria-label="Close" />
      <div className="animate-slide-in relative max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-3xl border-t border-navy-600 bg-navy-900 p-5 pb-8">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-navy-600" />
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-navy-800 p-1.5 text-slate-400 transition-colors hover:text-slate-100"
          aria-label="Close about"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 className="text-lg font-bold text-slate-100">About ME TradeHub</h2>
        <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-brand-400">
          Meta Earth Hackathon 2026 prototype
        </p>

        <section className="mt-5 flex gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-500/10">
            <Target className="h-4.5 w-4.5 text-brand-400" style={{ width: 18, height: 18 }} />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-slate-100">The project</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              ME TradeHub is a mobile-first crypto trading dashboard concept built for the Meta Earth
              Hackathon 2026. It explores how a clean, professional interface for the Meta Earth
              ecosystem could look and feel — portfolio overview, markets, history, and network
              services in one place.
            </p>
          </div>
        </section>

        <section className="mt-5 flex gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-500/10">
            <ShieldCheck className="h-4.5 w-4.5 text-brand-400" style={{ width: 18, height: 18 }} />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-slate-100">Honesty first</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Every number in this build is DEMO DATA. There is no wallet connection, no live price
              feed, and no blockchain transaction of any kind. Buttons that would require real
              integration say so openly instead of pretending. We will only describe features as
              working once they have been built and tested on the actual ME Network.
            </p>
          </div>
        </section>

        <section className="mt-5 flex gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-500/10">
            <Map className="h-4.5 w-4.5 text-brand-400" style={{ width: 18, height: 18 }} />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-slate-100">Roadmap to real integration</h3>
            <ol className="mt-1 list-decimal space-y-1 pl-4 text-xs leading-relaxed text-slate-400">
              <li>Integrate an ME Network wallet adapter behind the interface already prepared in this codebase.</li>
              <li>Connect live price and network data feeds, replacing all demo values.</li>
              <li>Implement transfers and trading against ME Network testnet, verified with real transactions.</li>
              <li>Enable staking once published rates and contracts are available.</li>
            </ol>
          </div>
        </section>

        <p className="mt-6 rounded-xl border border-amber-400/25 bg-amber-400/5 p-3 text-[11px] leading-relaxed text-slate-400">
          This is a hackathon prototype. Nothing here constitutes financial advice, and no real
          funds, wallets, or chains are involved.
        </p>

        <button
          onClick={onClose}
          className="mt-4 w-full rounded-xl bg-brand-600 py-3 text-sm font-bold text-white transition-transform active:scale-95"
        >
          Close
        </button>
      </div>
    </div>
  );
}
