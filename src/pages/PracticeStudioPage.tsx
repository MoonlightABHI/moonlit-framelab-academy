import { useMemo, useState } from 'react';
import { practiceAssignments } from '../data';
import type { AppState, NoteRecord, PracticeAssignment } from '../data/schema';
import { Modal } from '../components/Modal';
import { PracticeDetail } from '../components/PracticeDetail';

interface PracticeStudioPageProps {
  state: AppState;
  onComplete: (id: string, title: string, score: number) => void;
  onAddNote: (entityId: string, entityType: NoteRecord['entityType'], body: string) => void;
  onDeleteNote: (id: string) => void;
}

export function PracticeStudioPage({ state, onComplete, onAddNote, onDeleteNote }: PracticeStudioPageProps) {
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('All');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState<PracticeAssignment | null>(null);
  const categories = useMemo(() => ['All', ...Array.from(new Set(practiceAssignments.map((item) => item.category))).sort()], []);
  const levels = useMemo(() => ['All', ...Array.from(new Set(practiceAssignments.map((item) => item.level)))], []);
  const filtered = practiceAssignments.filter((assignment) => {
    const text = `${assignment.title} ${assignment.category} ${assignment.goal} ${assignment.shotList.join(' ')}`.toLowerCase();
    return (level === 'All' || assignment.level === level) && (category === 'All' || assignment.category === category) && text.includes(search.toLowerCase());
  });

  return (
    <div className="space-y-5">
      <section className="glass-card p-5 md:p-7">
        <span className="chip">Practice Studio</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Real Shooting Assignments</h1>
        <p className="mt-3 max-w-3xl text-slate-400">Every mission includes environment, props, phone settings, shot list, steps, composition and lighting rules, mistakes, self-review, scoring rubric, and next challenge.</p>
      </section>
      <section className="glass-card p-4">
        <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <input className="input" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search rule of thirds, product, vlog, color, short film..." />
          <select className="input md:w-56" value={level} onChange={(event) => setLevel(event.target.value)}>{levels.map((item) => <option key={item}>{item}</option>)}</select>
          <select className="input md:w-72" value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((assignment) => {
          const done = state.completedPractices.includes(assignment.id);
          return (
            <button key={assignment.id} className="glass-card overflow-hidden text-left transition hover:-translate-y-1 hover:border-amber-300/40" onClick={() => setSelected(assignment)}>
              <div className="h-36 bg-gradient-to-br from-amber-300/30 via-blue-500/20 to-emerald-400/20 p-5">
                <div className="flex items-start justify-between gap-2">
                  <span className="chip bg-slate-950/50">{assignment.level}</span>
                  {done && <span className="chip bg-emerald-400/20 text-emerald-100">Done ✓</span>}
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{assignment.category} • {assignment.requiredTime}</p>
                <h2 className="mt-2 text-xl font-black">{assignment.title}</h2>
                <p className="mt-3 line-clamp-3 text-sm text-slate-400">{assignment.goal}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="chip">{assignment.shotList.length} shots</span>
                  <span className="chip">Rubric</span>
                  <span className="chip">Self-review</span>
                </div>
              </div>
            </button>
          );
        })}
      </section>
      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.title ?? ''} subtitle={selected?.category}>
        {selected && <PracticeDetail assignment={selected} state={state} onComplete={onComplete} onAddNote={onAddNote} onDeleteNote={onDeleteNote} />}
      </Modal>
    </div>
  );
}
