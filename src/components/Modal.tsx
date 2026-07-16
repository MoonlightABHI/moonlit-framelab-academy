import type { ReactNode } from 'react';

interface ModalProps {
  title: string;
  subtitle?: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ title, subtitle, open, onClose, children }: ModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm md:items-center md:p-6" role="dialog" aria-modal="true">
      <div className="glass-card-strong max-h-[92vh] w-full max-w-5xl overflow-hidden">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-slate-950/70 p-5 backdrop-blur-xl">
          <div>
            <h2 className="text-xl font-black md:text-2xl">{title}</h2>
            {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
          </div>
          <button className="btn-secondary px-3 py-2" onClick={onClose} aria-label="Close modal">✕</button>
        </div>
        <div className="max-h-[calc(92vh-88px)] overflow-y-auto p-5 md:p-6">{children}</div>
      </div>
    </div>
  );
}
