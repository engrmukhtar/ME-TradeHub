import { useState } from 'react';
import { CheckCircle2, CircleDashed, Cog, Info, Coins } from 'lucide-react';
import {
  INTEGRATION_STATUS,
  isMeNetworkConfigured,
  meNetworkConfig,
  type IntegrationState,
} from '@/integration/meNetwork';
import { DemoBadge } from '@/components/ui';
import { DEMO_DISCLAIMER_SHORT } from '@/data/disclaimers';

const STATE_META: Record<
  IntegrationState,
  { label: string; icon: typeof CheckCircle2; classes: string; dot: string }
> = {
  complete: { label: 'Built', icon: CheckCircle2, classes: 'text-up', dot: 'bg-up' },
  'in-progress': { label: 'In progress', icon: Cog, classes: 'text-amber-300', dot: 'bg-amber-400' },
  'not-started': { label: 'Not started', icon: CircleDashed, classes: 'text-slate-500', dot: 'bg-slate-600' },
};

interface Props {
  onOpenAbout: () => void;
}

export default function Network({ onOpenAbout }: Props) {
  const completeCount = INTEGRATION_STATUS.filter((i) => i.state === 'complete').length;

  return (
    <div className="flex flex-col gap-6 px-4 pb-28 pt-4">
      <header className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-slate-100">ME Network</h1>
        <DemoBadge />
      </header>

      {/* Honest hero */}
      <section className="rounded-3xl border border-navy-700/60 bg-navy-850 p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15">
            <Info className="h-5 w-5 text-brand-400" />
          </span>
          <div>
            <p className="text-sm font-bold text-slate-100">Integration status</p>
            <p className="text-xs text-slate-400">Meta Earth Hackathon 2026 prototype</p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          This build is a <span className="font-semibold text-slate-100">design prototype</span>. It
          contains no ME Network connection: no wallet link, no live prices, no on-chain balances,
          and no transactions. Everything numeric on the other screens is demo data.
        </p>
        <div className="mt-4 flex items-center justify-between rounded-xl bg-navy-800 p-3">
          <span className="text-xs text-slate-400">Prototype progress</span>
          <span className="font-mono text-sm font-bold text-brand-400">
            {completeCount}/{INTEGRATION_STATUS.length} areas built
          </span>
        </div>
        <button
          onClick={onOpenAbout}
          className="mt-3 w-full rounded-xl border border-brand-500/40 bg-brand-500/10 py-2.5 text-sm font-bold text-brand-300 transition-transform active:scale-95"
        >
          About this project
        </button>
      </section>

      {/* Status checklist */}
      <section>
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-300">
          What is and isn't integrated
        </h2>
        <div className="flex flex-col gap-2">
          {INTEGRATION_STATUS.map((item) => {
            const meta = STATE_META[item.state];
            const Icon = meta.icon;
            return (
              <div key={item.area} className="rounded-2xl border border-navy-700/60 bg-navy-850 p-3.5">
                <div className="flex items-center gap-2.5">
                  <Icon className={`h-4.5 w-4.5 shrink-0 ${meta.classes}`} style={{ width: 18, height: 18 }} />
                  <p className="text-sm font-semibold text-slate-100">{item.area}</p>
                  <span className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${meta.classes}`}>
                    {meta.label}
                  </span>
                </div>
                <p className="mt-1.5 pl-[27px] text-xs leading-relaxed text-slate-400">{item.note}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Connection configuration honesty */}
      <section>
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-300">Connection settings</h2>
        <div className="rounded-2xl border border-navy-700/60 bg-navy-850 p-4">
          <ul className="flex flex-col gap-2.5">
            <ConfigRow label="RPC endpoint" value={meNetworkConfig.rpcUrl || 'Not configured'} configured={!!meNetworkConfig.rpcUrl} />
            <ConfigRow label="Chain ID" value={meNetworkConfig.chainId || 'Not configured'} configured={!!meNetworkConfig.chainId} />
            <ConfigRow label="Block explorer" value={meNetworkConfig.explorerUrl || 'Not configured'} configured={!!meNetworkConfig.explorerUrl} />
          </ul>
          <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
            These values will be filled from secure configuration when ME Network integration begins.
            The app reports them honestly rather than assuming an endpoint.
          </p>
        </div>
      </section>

      {/* Staking calculator — clearly hypothetical */}
      <section>
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-300">Staking calculator (hypothetical)</h2>
        <div className="rounded-2xl border border-navy-700/60 bg-navy-850 p-4">
          <div className="flex items-center gap-2 text-slate-400">
            <Coins className="h-4 w-4" />
            <span className="text-xs font-medium">
              Illustration only — no ME Network staking rates exist yet
            </span>
          </div>
          <StakingIllustration />
          <p className="mt-3 text-center text-[11px] text-slate-500">
            Uses an arbitrary example rate. It is not a published APY and not a staking interface.
          </p>
        </div>
      </section>

      <p className="rounded-2xl border border-amber-400/25 bg-amber-400/5 p-4 text-xs leading-relaxed text-slate-400">
        {DEMO_DISCLAIMER_SHORT} No feature will be presented as live until it has been tested on the
        actual ME Network.
        {isMeNetworkConfigured ? '' : ' Network endpoints are currently unconfigured.'}
      </p>
    </div>
  );
}

function ConfigRow({ label, value, configured }: { label: string; value: string; configured: boolean }) {
  return (
    <li className="flex items-center justify-between gap-3">
      <span className="text-xs text-slate-400">{label}</span>
      <span className={`truncate font-mono text-xs ${configured ? 'text-slate-200' : 'italic text-slate-500'}`}>
        {value}
      </span>
    </li>
  );
}

function StakingIllustration() {
  const [amount, setAmount] = useState(1000);
  const exampleRate = 5; // arbitrary example, clearly not a real APY
  const yearly = (amount * exampleRate) / 100;

  return (
    <>
      <div className="mt-3 flex items-center gap-3">
        <input
          type="range"
          min={100}
          max={50000}
          step={100}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-navy-600 accent-brand-500"
          aria-label="Example staked amount"
        />
        <span className="w-24 shrink-0 text-right font-mono text-sm font-semibold text-slate-100">
          {new Intl.NumberFormat('en-US').format(amount)} ME
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-navy-800 p-3 text-center">
          <p className="text-xs text-slate-400">Yearly (at {exampleRate}% example)</p>
          <p className="mt-0.5 font-mono text-lg font-bold text-slate-100">
            {new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(yearly)} ME
          </p>
        </div>
        <div className="rounded-xl bg-navy-800 p-3 text-center">
          <p className="text-xs text-slate-400">Monthly (same example)</p>
          <p className="mt-0.5 font-mono text-lg font-bold text-slate-100">
            {new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(yearly / 12)} ME
          </p>
        </div>
      </div>
    </>
  );
}
