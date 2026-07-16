import { useState } from 'react';
import type { AppState, PortfolioProject } from '../data/schema';
import { downloadText, projectToMarkdown } from '../utils/export';

interface PortfolioPageProps {
  state: AppState;
  onAddProject: (project: PortfolioProject) => void;
  onDeleteProject: (id: string) => void;
}

const emptyProject = {
  title: '',
  category: 'Mobile Photography',
  date: new Date().toISOString().slice(0, 10),
  goal: '',
  gearSettings: 'OnePlus 15 • main/ultra-wide/telephoto • phone-first workflow',
  whatILearned: '',
  whatWentWrong: '',
  nextImprovement: '',
  beforeAfter: '',
  favoriteShots: '',
  bestFrameSelection: '',
  selfRating: 70,
  aiCritiquePrompt: 'Analyze this project like a professional mentor. Review goal, story, composition, lighting, color, edit, and portfolio readiness.'
};

export function PortfolioPage({ state, onAddProject, onDeleteProject }: PortfolioPageProps) {
  const [form, setForm] = useState(emptyProject);
  const update = (key: keyof typeof emptyProject, value: string | number) => setForm((current) => ({ ...current, [key]: value }));
  const add = () => {
    if (!form.title.trim()) return;
    onAddProject({ id: `project-${Date.now()}`, createdAt: new Date().toISOString(), ...form });
    setForm(emptyProject);
  };

  return (
    <div className="space-y-5">
      <section className="glass-card p-5 md:p-7">
        <span className="chip">Portfolio Builder</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Build a professional learning portfolio</h1>
        <p className="mt-3 max-w-3xl text-slate-400">Add photo/video projects, goal, date, settings, lessons learned, before/after comparison, favorite shots, best frame, self-rating, AI critique prompt, and export summaries.</p>
      </section>

      <section className="glass-card p-5">
        <h2 className="text-2xl font-black">New project</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <Input label="Project title" value={form.title} onChange={(value) => update('title', value)} />
          <Input label="Category" value={form.category} onChange={(value) => update('category', value)} />
          <Input label="Date" type="date" value={form.date} onChange={(value) => update('date', value)} />
          <Input label="Gear/settings used" value={form.gearSettings} onChange={(value) => update('gearSettings', value)} />
          <Text label="Goal" value={form.goal} onChange={(value) => update('goal', value)} />
          <Text label="What I learned" value={form.whatILearned} onChange={(value) => update('whatILearned', value)} />
          <Text label="What went wrong" value={form.whatWentWrong} onChange={(value) => update('whatWentWrong', value)} />
          <Text label="What I will improve next time" value={form.nextImprovement} onChange={(value) => update('nextImprovement', value)} />
          <Text label="Before/after comparison" value={form.beforeAfter} onChange={(value) => update('beforeAfter', value)} />
          <Text label="Favorite shots" value={form.favoriteShots} onChange={(value) => update('favoriteShots', value)} />
          <Text label="Best frame selection" value={form.bestFrameSelection} onChange={(value) => update('bestFrameSelection', value)} />
          <Text label="Mentor-style AI critique prompt" value={form.aiCritiquePrompt} onChange={(value) => update('aiCritiquePrompt', value)} />
        </div>
        <label className="mt-4 block text-sm font-bold">Self-rating: {form.selfRating}/100</label>
        <input className="mt-2 w-full" type="range" min="0" max="100" value={form.selfRating} onChange={(event) => update('selfRating', Number(event.target.value))} />
        <button className="btn-primary mt-5" onClick={add}>Add portfolio project</button>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {state.portfolioProjects.map((project) => (
          <article key={project.id} className="glass-card overflow-hidden">
            <div className="h-40 bg-gradient-to-br from-slate-700 via-blue-900 to-amber-600 p-5">
              <span className="chip bg-slate-950/50">{project.category}</span>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-black">{project.title}</h2>
                  <p className="mt-1 text-sm text-slate-400">{project.date} • {project.selfRating}/100</p>
                </div>
                <button className="text-rose-300" onClick={() => onDeleteProject(project.id)}>Delete</button>
              </div>
              <p className="mt-3 line-clamp-3 text-sm text-slate-400">{project.goal}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button className="btn-secondary px-3 py-2" onClick={() => downloadText(`${project.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.md`, projectToMarkdown(project), 'text/markdown')}>Export Markdown</button>
                <button className="btn-secondary px-3 py-2" onClick={() => window.print()}>Print / Save PDF</button>
              </div>
              <div className="mt-4 rounded-2xl border border-white/10 p-4 text-sm text-slate-300">
                <p className="font-black text-amber-300">Portfolio readiness checklist</p>
                <ul className="mt-2 space-y-1 text-slate-400">
                  <li>• Clear goal and category</li>
                  <li>• Strong best frame selection</li>
                  <li>• Before/after review</li>
                  <li>• Specific next improvement</li>
                </ul>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

function Input({ label, value, onChange, type = 'text' }: { label: string; value: string; onChange: (value: string) => void; type?: string }) {
  return <label className="block text-sm font-bold"><span>{label}</span><input className="input mt-2" type={type} value={value} onChange={(event) => onChange(event.target.value)} /></label>;
}

function Text({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return <label className="block text-sm font-bold"><span>{label}</span><textarea className="input mt-2 min-h-28" value={value} onChange={(event) => onChange(event.target.value)} /></label>;
}
