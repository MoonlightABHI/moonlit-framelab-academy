interface StatCardProps {
  label: string;
  value: string | number;
  icon?: string;
  helper?: string;
}

export function StatCard({ label, value, icon, helper }: StatCardProps) {
  return (
    <div className="glass-card p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-black">{value}</p>
          {helper && <p className="mt-1 text-sm text-slate-400">{helper}</p>}
        </div>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
    </div>
  );
}
