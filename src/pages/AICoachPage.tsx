import { useState } from 'react';
import { aiCoachPrompts } from '../data/prompts';
import type { AppState, NoteRecord } from '../data/schema';

interface AICoachPageProps {
  state: AppState;
  onAddNote: (entityId: string, entityType: NoteRecord['entityType'], body: string) => void;
}

export function AICoachPage({ state, onAddNote }: AICoachPageProps) {
  const [selectedId, setSelectedId] = useState(aiCoachPrompts[0]?.id ?? '');
  const [context, setContext] = useState('');
  const prompt = aiCoachPrompts.find((item) => item.id === selectedId) ?? aiCoachPrompts[0];
  const fullPrompt = `${prompt.prompt}\n\nMy context:\n${context || '[Describe the scene, upload reference in ChatGPT, or paste your notes here.]'}\n\nDevice: OnePlus 15 with main, ultra-wide, and telephoto cameras. Use phone-first workflows, practical assignments, and mentor-style critique.`;

  return (
    <div className="space-y-5">
      <section className="glass-card p-5 md:p-7">
        <span className="chip">AI Coach Prompt Library</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Ask like a creator, review like a mentor</h1>
        <p className="mt-3 max-w-3xl text-slate-400">Internal prompts for photo critique, composition, product shoots, 5-shot sequences, lighting critique, vlogging, shot identification, YouTube learning plans, and color grading reviews.</p>
      </section>

      <section className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]">
        <div className="glass-card p-5">
          <h2 className="text-2xl font-black">Prompt library</h2>
          <div className="mt-4 space-y-2">
            {aiCoachPrompts.map((item) => (
              <button key={item.id} onClick={() => setSelectedId(item.id)} className={`w-full rounded-2xl border p-4 text-left transition ${item.id === selectedId ? 'border-amber-300 bg-amber-300/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}>
                <p className="font-black">{item.title}</p>
                <p className="mt-1 text-xs text-slate-400">{item.category} • {item.useWhen}</p>
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <section className="glass-card p-5">
            <h2 className="text-2xl font-black">Customize prompt</h2>
            <p className="mt-2 text-sm text-slate-400">Describe your scene, problem, assignment, or upload reference in ChatGPT when using this prompt.</p>
            <textarea className="input mt-4 min-h-40" value={context} onChange={(event) => setContext(event.target.value)} placeholder="Example: I shot a low-light street photo near a shop window. The face is underexposed and the sign is too bright." />
          </section>
          <section className="glass-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-black">Generated prompt</h2>
              <button className="btn-primary" onClick={() => navigator.clipboard?.writeText(fullPrompt)}>Copy prompt</button>
            </div>
            <pre className="mt-4 max-h-[560px] overflow-auto whitespace-pre-wrap rounded-3xl border border-white/10 bg-slate-950/60 p-5 text-sm leading-6 text-slate-300">{fullPrompt}</pre>
            <button className="btn-secondary mt-4" onClick={() => onAddNote('ai-coach', 'coach', fullPrompt)}>Save to coach notes</button>
          </section>
        </div>
      </section>

      <section className="glass-card p-5">
        <h2 className="text-2xl font-black">Saved coach notes</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {state.notes.filter((note) => note.entityType === 'coach').map((note) => <div key={note.id} className="rounded-2xl border border-white/10 p-4 text-sm text-slate-300">{note.body}</div>)}
          {!state.notes.filter((note) => note.entityType === 'coach').length && <p className="text-sm text-slate-400">No saved coach prompts yet.</p>}
        </div>
      </section>
    </div>
  );
}
