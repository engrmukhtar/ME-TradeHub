import { AlertTriangle } from 'lucide-react';
import { NOT_INTEGRATED_TITLE, notIntegratedMessage } from '@/data/disclaimers';

interface Props {
  open: boolean;
  feature: string;
  onClose: () => void;
}

export default function FeatureStubSheet({ open, feature, onClose }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={`${feature} status`}>
      <button className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={onClose} aria-label="Close" />
      <div className="animate-slide-in relative w-full max-w-md rounded-t-3xl border-t border-navy-600 bg-navy-900 p-5 pb-8">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-navy-600" />
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-navy-800 p-1.5 text-slate-400 transition-colors hover:text-slate-100"
          aria-label="Close"
        >
          <AlertTriangle className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/10">
            <AlertTriangle className="h-5 w-5 text-amber-400" />
          </span>
          <div>
            <p className="text-base font-bold text-slate-100">{NOT_INTEGRATED_TITLE}</p>
            <p className="text-xs uppercase tracking-wide text-amber-300">{feature} · demo status</p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">{notIntegratedMessage(feature)}</p>

        <button
          onClick={onClose}
          className="mt-5 w-full rounded-xl bg-navy-700 py-3 text-sm font-bold text-slate-100 transition-transform active:scale-95"
        >
          Understood
        </button>
      </div>
    </div>
  );
}
