import { useState } from 'react';
import type { AppState, NoteRecord, PracticeAssignment } from '../data/schema';
import { NoteBox } from './NoteBox';

interface PracticeDetailProps {
  assignment: PracticeAssignment;
  state: AppState;
  onComplete: (id: string, title: string, score: number) => void;
  onAddNote: (entityId: string, entityType: NoteRecord['entityType'], body: string) => void;
  onDeleteNote: (id: string) => void;
}

export function PracticeDetail({ assignment, state, onComplete, onAddNote, onDeleteNote }: PracticeDetailProps) {
  const [score, setScore] = useState(state.selfAssessmentScores[assignment.id] ?? 70);
  const completed = state.completedPractices.includes(assignment.id);
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <span className="chip">{assignment.level}</span>
        <span className="chip">{assignment.category}</span>
        <span className="chip">{assignment.requiredTime}</span>
        <span className="chip">{assignment.requiredEnvironment}</span>
        {completed && <span className="chip bg-emerald-500/15 text-emerald-200">Completed</span>}
      </div>

      <section className="glass-card p-5">
        <h3 className="text-lg font-black">Goal</h3>
        <p className="mt-3 text-slate-300">{assignment.goal}</p>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="glass-card p-5">
          <h3 className="text-lg font-black">Required props</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">{assignment.props.map((item) => <li key={item}>• {item}</li>)}</ul>
        </section>
        <section className="glass-card p-5">
          <h3 className="text-lg font-black">Phone settings</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">{assignment.phoneSettings.map((item) => <li key={item}>• {item}</li>)}</ul>
          <p className="mt-4 rounded-2xl bg-white/5 p-3 text-sm text-slate-300">Lens/mode: {assignment.lensOrModeRecommendation}</p>
        </section>
      </div>

      <section className="glass-card p-5">
        <h3 className="text-lg font-black">Shot list</h3>
        <div className="mt-3 grid gap-2 md:grid-cols-2 lg:grid-cols-3">
          {assignment.shotList.map((item, index) => <div key={item} className="rounded-2xl border border-white/10 p-3 text-sm"><span className="font-black text-amber-300">{index + 1}.</span> {item}</div>)}
        </div>
      </section>

      <section className="glass-card p-5">
        <h3 className="text-lg font-black">Step-by-step instructions</h3>
        <ol className="mt-3 space-y-3 text-sm text-slate-300">
          {assignment.steps.map((item, index) => <li key={item} className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-300 text-xs font-black text-slate-950">{index + 1}</span><span>{item}</span></li>)}
        </ol>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="glass-card p-5">
          <h3 className="text-lg font-black">Rules to apply</h3>
          <p className="mt-3 text-sm font-bold text-slate-300">Composition</p>
          <ul className="mt-2 space-y-2 text-sm text-slate-400">{assignment.compositionRules.map((item) => <li key={item}>• {item}</li>)}</ul>
          <p className="mt-4 text-sm font-bold text-slate-300">Lighting</p>
          <ul className="mt-2 space-y-2 text-sm text-slate-400">{assignment.lightingRules.map((item) => <li key={item}>• {item}</li>)}</ul>
        </section>
        <section className="glass-card p-5">
          <h3 className="text-lg font-black">Mistakes to avoid</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">{assignment.mistakesToAvoid.map((item) => <li key={item}>• {item}</li>)}</ul>
        </section>
      </div>

      <section className="glass-card p-5">
        <h3 className="text-lg font-black">What to submit or note</h3>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          {assignment.whatToSubmit.map((item) => <label key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 p-3 text-sm"><input type="checkbox" className="mt-1" /> <span>{item}</span></label>)}
        </div>
      </section>

      <section className="glass-card p-5">
        <h3 className="text-lg font-black">Scoring rubric</h3>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {assignment.scoringRubric.map((item) => <div key={item.label} className="rounded-2xl border border-white/10 p-4"><p className="font-black">{item.label} <span className="text-amber-300">{item.points} pts</span></p><p className="mt-1 text-sm text-slate-400">{item.description}</p></div>)}
        </div>
        <label className="mt-5 block text-sm font-bold">Self score: {score}/100</label>
        <input className="mt-2 w-full" type="range" min="0" max="100" value={score} onChange={(event) => setScore(Number(event.target.value))} />
      </section>

      <section className="glass-card p-5">
        <h3 className="text-lg font-black">Self-review questions</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-300">{assignment.selfReviewQuestions.map((item) => <li key={item}>• {item}</li>)}</ul>
      </section>

      <NoteBox entityId={assignment.id} entityType="practice" notes={state.notes} onAddNote={onAddNote} onDeleteNote={onDeleteNote} />

      <div className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/10 bg-slate-950/85 p-4 shadow-glow backdrop-blur-xl">
        <p className="text-sm text-slate-300">Next challenge: {assignment.nextChallenge}</p>
        <button className={completed ? 'btn-secondary' : 'btn-primary'} onClick={() => onComplete(assignment.id, assignment.title, score)}>{completed ? 'Completed ✓' : 'Mark practice complete'}</button>
      </div>
    </div>
  );
}
