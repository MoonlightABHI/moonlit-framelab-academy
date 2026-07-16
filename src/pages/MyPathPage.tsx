import { badges, colorProgressSkills, levelRequirements } from '../data';
import type { AppState } from '../data/schema';
import { averageScore, currentRequirement, getColorLevel, getCurrentLevel, getNextLesson, getNextPractice, getSkills, getStrengths, getWeakAreas, progressForType, practiceProgress, unlockedBadges } from '../utils/progress';
import { ProgressRing } from '../components/ProgressRing';

export function MyPathPage({ state }: { state: AppState }) {
  const level = getCurrentLevel(state);
  const colorLevel = getColorLevel(state);
  const skills = getSkills(state);
  const weak = getWeakAreas(state);
  const strong = getStrengths(state);
  const unlocked = unlockedBadges(state);
  const requirement = currentRequirement(state);
  const nextLesson = getNextLesson(state);
  const nextPractice = getNextPractice(state);

  return (
    <div className="space-y-5">
      <section className="glass-card p-5 md:p-7">
        <span className="chip">Learning Path and Progress Tracker</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">My Path</h1>
        <p className="mt-3 max-w-3xl text-slate-400">Timeline, skill map, progress rings, category progress, milestones, weakness recommendations, strength recommendations, practice history, notes journal, portfolio builder, and before/after improvement tracking.</p>
      </section>

      <section className="grid gap-5 xl:grid-cols-[.75fr_1.25fr]">
        <div className="glass-card p-5 text-center">
          <ProgressRing value={progressForType(state, 'all')} label="Overall progress" size="lg" />
          <h2 className="mt-4 text-2xl font-black">{level}</h2>
          <p className="mt-1 text-sm text-slate-400">Color level: {colorLevel}</p>
          <p className="mt-4 text-sm text-slate-300">Quiz average: {averageScore(state.quizScores)}% • Practice progress: {practiceProgress(state)}%</p>
        </div>
        <div className="glass-card p-5">
          <h2 className="text-2xl font-black">Timeline view</h2>
          <div className="mt-5 space-y-4">
            {levelRequirements.map((req) => {
              const active = req.level === level;
              return <div key={req.level} className={`rounded-3xl border p-4 ${active ? 'border-amber-300 bg-amber-300/10' : 'border-white/10 bg-white/5'}`}><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-lg font-black">{req.level}</p><span className="chip">Unlock: {req.minimumScoreToUnlock}%</span></div><p className="mt-2 text-sm text-slate-400">{req.badgeTitle} • {req.portfolioRequirement}</p></div>;
            })}
          </div>
        </div>
      </section>

      <section className="glass-card p-5">
        <h2 className="text-2xl font-black">Skill map</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-5">
          {skills.map((skill, index) => <div key={skill.id} className="relative rounded-3xl border border-white/10 bg-white/5 p-5 text-center"><div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-blue-400 text-2xl font-black text-slate-950">{index + 1}</div><p className="mt-3 font-black">{skill.label}</p><p className="text-sm text-slate-400">{skill.score}% • {skill.level}</p></div>)}
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        <Card title="Next milestones" items={[`Lesson: ${nextLesson.title}`, `Practice: ${nextPractice.title}`, `Current requirement: ${requirement.requiredLessons} lessons, ${requirement.requiredPracticalShoots} shoots, ${requirement.minimumScoreToUnlock}% score`]} />
        <Card title="Weakness recommendations" items={weak.length ? weak.map((item) => `${item.label}: focus drills and notes (${item.score}%).`) : ['Complete more quizzes and assignments to reveal weak areas.']} />
        <Card title="Strength recommendations" items={strong.length ? strong.map((item) => `${item.label}: build a portfolio project here (${item.score}%).`) : ['Strengths will appear after consistent lesson/practice progress.']} />
      </section>

      <section className="grid gap-5 xl:grid-cols-2">
        <div className="glass-card p-5">
          <h2 className="text-2xl font-black">Practice history</h2>
          <div className="mt-4 space-y-3">
            {state.practiceHistory.length ? state.practiceHistory.map((item) => <div key={`${item.id}-${item.date}`} className="rounded-2xl border border-white/10 p-4"><p className="font-bold">{item.title}</p><p className="text-sm text-slate-400">{new Date(item.date).toLocaleDateString()} • {item.score}/100</p></div>) : <p className="text-sm text-slate-400">Complete a practice mission to start the history.</p>}
          </div>
        </div>
        <div className="glass-card p-5">
          <h2 className="text-2xl font-black">Notes journal</h2>
          <div className="mt-4 space-y-3">
            {state.notes.slice(0, 8).map((note) => <div key={note.id} className="rounded-2xl border border-white/10 p-4 text-sm text-slate-300">{note.body}</div>)}
            {!state.notes.length && <p className="text-sm text-slate-400">Notes from lessons, practice, portfolio, and AI Coach appear here.</p>}
          </div>
        </div>
      </section>

      <section className="glass-card p-5">
        <h2 className="text-2xl font-black">Badge and certificate cards</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {badges.map((badge) => <div key={badge.id} className={`rounded-3xl border p-5 ${unlocked.some((item) => item.id === badge.id) ? 'border-amber-300 bg-amber-300/10' : 'border-white/10 bg-white/5 opacity-70'}`}><div className="text-3xl">{badge.icon}</div><p className="mt-3 font-black">{badge.title}</p><p className="text-sm text-slate-400">{badge.requirement}</p></div>)}
        </div>
      </section>

      <section className="glass-card p-5">
        <h2 className="text-2xl font-black">Before/after improvement tracker</h2>
        <p className="mt-2 text-slate-400">Create portfolio projects with before/after notes. Track repeated weak areas, best frame selections, and what you will improve next time.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 p-4"><p className="text-2xl font-black text-amber-300">{state.portfolioProjects.length}</p><p className="text-sm text-slate-400">Portfolio projects</p></div>
          <div className="rounded-2xl border border-white/10 p-4"><p className="text-2xl font-black text-amber-300">{state.notes.length}</p><p className="text-sm text-slate-400">Review notes</p></div>
          <div className="rounded-2xl border border-white/10 p-4"><p className="text-2xl font-black text-amber-300">{averageScore(state.selfAssessmentScores)}%</p><p className="text-sm text-slate-400">Self-assessment average</p></div>
        </div>
      </section>
    </div>
  );
}

function Card({ title, items }: { title: string; items: string[] }) {
  return <div className="glass-card p-5"><h2 className="text-xl font-black">{title}</h2><ul className="mt-3 space-y-2 text-sm text-slate-300">{items.map((item) => <li key={item}>• {item}</li>)}</ul></div>;
}
