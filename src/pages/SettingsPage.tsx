import type { ChangeEvent } from 'react';
import type { AppState } from '../data/schema';
import { deviceProfile } from '../data/device';
import { downloadText, stateToJson } from '../utils/export';

interface SettingsPageProps {
  state: AppState;
  onUpdateSettings: (settings: Partial<AppState['settings']>) => void;
  onImportState: (state: AppState) => void;
  onReset: () => void;
}

export function SettingsPage({ state, onUpdateSettings, onImportState, onReset }: SettingsPageProps) {
  const importFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        onImportState(JSON.parse(String(reader.result)) as AppState);
      } catch {
        alert('Could not import state JSON.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-5">
      <section className="glass-card p-5 md:p-7">
        <span className="chip">Settings</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Local-first academy settings</h1>
        <p className="mt-3 max-w-3xl text-slate-400">Progress, notes, quiz scores, manual videos, practice history, and portfolio projects are saved in your browser local storage.</p>
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <div className="glass-card p-5">
          <h2 className="text-2xl font-black">Profile</h2>
          <label className="mt-4 block text-sm font-bold">Name</label>
          <input className="input mt-2" value={state.settings.userName} onChange={(event) => onUpdateSettings({ userName: event.target.value })} />
          <label className="mt-4 block text-sm font-bold">Theme</label>
          <select className="input mt-2" value={state.settings.theme} onChange={(event) => onUpdateSettings({ theme: event.target.value as 'dark' | 'light' })}>
            <option value="dark">Dark mode first</option>
            <option value="light">Light mode</option>
          </select>
          <label className="mt-4 flex items-center gap-3 text-sm font-bold"><input type="checkbox" checked={state.settings.compactMode} onChange={(event) => onUpdateSettings({ compactMode: event.target.checked })} /> Compact mode</label>
        </div>
        <div className="glass-card p-5">
          <h2 className="text-2xl font-black">Device profile</h2>
          <p className="mt-3 text-slate-300">{deviceProfile.phone}</p>
          <div className="mt-3 flex flex-wrap gap-2">{deviceProfile.rearCameras.map((camera) => <span key={camera} className="chip">{camera}</span>)}</div>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">{deviceProfile.defaultVideoGuidance.map((item) => <li key={item}>• {item}</li>)}</ul>
        </div>
      </section>

      <section className="glass-card p-5">
        <h2 className="text-2xl font-black">Data controls</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <button className="btn-primary" onClick={() => downloadText('moonlit-framelab-progress.json', stateToJson(state), 'application/json')}>Export all progress JSON</button>
          <label className="btn-secondary cursor-pointer">Import progress JSON<input className="hidden" type="file" accept="application/json" onChange={importFile} /></label>
          <button className="btn-secondary text-rose-200" onClick={() => confirm('Reset all local progress?') && onReset()}>Reset local state</button>
        </div>
      </section>

      <section className="glass-card p-5">
        <h2 className="text-2xl font-black">What this app does not do</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-400">
          <li>• It does not download, scrape, copy, or rehost YouTube videos.</li>
          <li>• It does not require DSLR-first workflows.</li>
          <li>• It does not upload your progress to a server in this local-first version.</li>
          <li>• It does not replace practice; it structures it.</li>
        </ul>
      </section>
    </div>
  );
}
