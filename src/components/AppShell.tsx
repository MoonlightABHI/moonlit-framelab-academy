import type { ReactNode } from 'react';
import type { AppState } from '../data/schema';
import { progressForType } from '../utils/progress';

export type PageKey = 'dashboard' | 'photography' | 'cinematography' | 'categories' | 'glossary' | 'practice' | 'colorlab' | 'youtube' | 'path' | 'portfolio' | 'coach' | 'settings';

export const navItems: { key: PageKey; label: string; icon: string; short: string }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: '⌂', short: 'Home' },
  { key: 'photography', label: 'Photography Academy', icon: '📷', short: 'Photo' },
  { key: 'cinematography', label: 'Cinematography Academy', icon: '🎬', short: 'Cinema' },
  { key: 'colorlab', label: 'Color Grading Lab', icon: '🎨', short: 'Color' },
  { key: 'practice', label: 'Practice Studio', icon: '⚡', short: 'Practice' },
  { key: 'categories', label: 'Categories', icon: '▦', short: 'Cats' },
  { key: 'glossary', label: 'Glossary', icon: '⌕', short: 'Terms' },
  { key: 'youtube', label: 'YouTube Library', icon: '▶', short: 'YT' },
  { key: 'path', label: 'My Path', icon: '◌', short: 'Path' },
  { key: 'portfolio', label: 'Portfolio', icon: '□', short: 'Work' },
  { key: 'coach', label: 'AI Coach', icon: '☾', short: 'Coach' },
  { key: 'settings', label: 'Settings', icon: '⚙', short: 'More' }
];

interface AppShellProps {
  active: PageKey;
  onNavigate: (page: PageKey) => void;
  state: AppState;
  children: ReactNode;
}

export function AppShell({ active, onNavigate, state, children }: AppShellProps) {
  const bottomItems = navItems.filter((item) => ['dashboard', 'photography', 'cinematography', 'colorlab', 'practice'].includes(item.key));
  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      <div className="mx-auto grid w-full max-w-[1800px] gap-6 p-3 md:p-5 lg:grid-cols-[290px_1fr] lg:p-6">
        <aside className="glass-card sticky top-6 hidden h-[calc(100vh-48px)] flex-col overflow-hidden p-5 lg:flex">
          <div className="flex items-center gap-3 border-b border-white/10 pb-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/10 text-3xl">☾</div>
            <div>
              <p className="text-lg font-black leading-tight">MOONLIT<br />FRAMELAB</p>
              <p className="text-xs text-slate-400">Phone-first creator academy</p>
            </div>
          </div>
          <nav className="mt-5 flex-1 overflow-y-auto pr-1">
            <div className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => onNavigate(item.key)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${active === item.key ? 'bg-amber-300 text-slate-950 shadow-lg shadow-amber-500/20' : 'text-slate-300 hover:bg-white/10'}`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </nav>
          <div className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Creator Plan</p>
            <p className="mt-2 text-sm text-slate-300">OnePlus 15 • Local-first</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-amber-300 to-blue-400" style={{ width: `${progressForType(state, 'all')}%` }} />
            </div>
          </div>
        </aside>

        <main className="min-w-0">
          <header className="glass-card mb-5 flex flex-wrap items-center justify-between gap-4 p-4 lg:hidden">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-2xl">☾</div>
              <div>
                <p className="font-black">Moonlit FrameLab</p>
                <p className="text-xs text-slate-400">{navItems.find((item) => item.key === active)?.label}</p>
              </div>
            </div>
            <button className="btn-secondary px-3 py-2" onClick={() => onNavigate('settings')}>⚙</button>
          </header>
          {children}
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-slate-950/88 px-2 py-2 backdrop-blur-xl lg:hidden">
        <div className="mx-auto grid max-w-xl grid-cols-5 gap-1">
          {bottomItems.map((item) => (
            <button key={item.key} onClick={() => onNavigate(item.key)} className={`rounded-2xl px-2 py-2 text-xs font-bold ${active === item.key ? 'bg-amber-300 text-slate-950' : 'text-slate-300'}`}>
              <div className="text-lg">{item.icon}</div>
              <div>{item.short}</div>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
