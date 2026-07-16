import { allLessons, coreReminder, deviceProfile } from '../data';
import type { AppState } from '../data/schema';
import { getColorLevel, getCurrentLevel, getNextLesson, getNextPractice, getRecommendations, getSkills, getStrengths, getWeakAreas, progressForType, practiceProgress, unlockedBadges } from '../utils/progress';
import { ProgressRing } from '../components/ProgressRing';
import { StatCard } from '../components/StatCard';
import type { PageKey } from '../components/AppShell';

interface DashboardProps {
  state: AppState;
  onNavigate: (page: PageKey) => void;
}

export function Dashboard({ state, onNavigate }: DashboardProps) {
  const currentLevel = getCurrentLevel(state);
  const colorLevel = getColorLevel(state);
  const nextLesson = getNextLesson(state);
  const nextPractice = getNextPractice(state);
  const skills = getSkills(state);
  const weakAreas = getWeakAreas(state);
  const strengths = getStrengths(state);
  const badges = unlockedBadges(state);
  const recommendations = getRecommendations(state);
  const recentNotes = state.notes.slice(0, 4);
  const streak = Math.max(0, new Set(state.practiceHistory.map((item) => item.date.slice(0, 10))).size);

  return (
    <div className="space-y-5">
      <section className="glass-card overflow-hidden p-5 md:p-7">
        <div className="grid gap-6 xl:grid-cols-[1.25fr_.75fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip">OnePlus 15</span>
              <span className="chip">Main • Ultra-wide • Telephoto</span>
              <span className="chip">Local-first progress</span>
            </div>
            <h1 className="mt-5 text-3xl font-black tracking-tight md:text-5xl">Welcome back, {state.settings.userName} 👋</h1>
            <p className="mt-3 max-w-3xl text-slate-400">Your personal photography, cinematography, color grading, LUT, practice, and portfolio academy. Learn with your phone, shoot practical assignments, review your work, and build a real visual style.</p>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {deviceProfile.workflows.slice(1, 4).map((item) => <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">{item}</div>)}
            </div>
          </div>
          <div className="rounded-[1.7rem] border border-white/10 bg-gradient-to-br from-amber-300/20 via-white/5 to-blue-500/20 p-5">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Today's focus</p>
            <h2 className="mt-3 text-2xl font-black">{nextLesson.title}</h2>
            <p className="mt-2 text-sm text-slate-300">Recommended next lesson in {nextLesson.category}. Then complete: {nextPractice.title}.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button className="btn-primary" onClick={() => onNavigate(nextLesson.type === 'cinematography' ? 'cinematography' : nextLesson.type === 'color' ? 'colorlab' : 'photography')}>Continue lesson</button>
              <button className="btn-secondary" onClick={() => onNavigate('practice')}>Open practice</button>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Current level" value={currentLevel} icon="🏅" helper={`Color: ${colorLevel}`} />
        <StatCard label="Weekly practice streak" value={`${streak} days`} icon="🔥" helper="Unique practice days stored locally" />
        <StatCard label="Skills mastered" value={skills.filter((skill) => skill.score >= 80).length} icon="✨" helper={`${badges.length} badges unlocked`} />
        <StatCard label="Lessons done" value={`${state.completedLessons.length}/${allLessons.length}`} icon="📚" helper="Photo, cinema, and color lessons" />
      </div>

      <section className="grid gap-5 xl:grid-cols-[1fr_.75fr]">
        <div className="glass-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="section-title">Skills overview</h2>
              <p className="mt-1 text-sm text-slate-400">Progress rings combine lessons, quizzes, practice, portfolio, and color lab activity.</p>
            </div>
            <button className="btn-secondary" onClick={() => onNavigate('path')}>View My Path</button>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
            <ProgressRing value={progressForType(state, 'all')} label="Overall" />
            <ProgressRing value={progressForType(state, 'photography')} label="Photography" />
            <ProgressRing value={progressForType(state, 'cinematography')} label="Cinematography" />
            <ProgressRing value={progressForType(state, 'color')} label="Color Grading" />
            <ProgressRing value={practiceProgress(state)} label="Practice" />
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {skills.map((skill) => (
              <div key={skill.id} className="rounded-2xl border border-white/10 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-black">{skill.label}</p>
                  <span className="text-sm font-bold text-amber-300">{skill.score}%</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-amber-300 to-blue-400" style={{ width: `${skill.score}%` }} /></div>
                <p className="mt-2 text-xs text-slate-400">{skill.level}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="glass-card p-5">
          <h2 className="section-title">AI Coach</h2>
          <p className="mt-2 text-sm text-slate-400">Analyze your last shoot, ask what to learn next, or generate shot lists.</p>
          <div className="mt-5 space-y-3">
            <button className="w-full rounded-2xl bg-blue-400/10 p-4 text-left text-sm text-slate-200" onClick={() => onNavigate('coach')}>Analyze my last shoot →</button>
            <button className="w-full rounded-2xl bg-amber-300/10 p-4 text-left text-sm text-slate-200" onClick={() => onNavigate('coach')}>What should I learn next? →</button>
            <button className="w-full rounded-2xl bg-emerald-300/10 p-4 text-left text-sm text-slate-200" onClick={() => onNavigate('colorlab')}>Open AI Color Grading Coach →</button>
          </div>
          <p className="mt-5 rounded-2xl border border-amber-300/25 bg-amber-300/10 p-4 text-sm text-amber-100">{coreReminder}</p>
        </aside>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        <div className="glass-card p-5">
          <h2 className="text-xl font-black">Weak areas</h2>
          <div className="mt-4 space-y-3">
            {weakAreas.length ? weakAreas.map((area) => <div key={area.id} className="rounded-2xl border border-white/10 p-4"><p className="font-bold">{area.label}</p><p className="text-sm text-slate-400">Score {area.score}% • Focus with practice and notes.</p></div>) : <p className="text-sm text-slate-400">No weak areas yet. Complete more quizzes and assignments to reveal patterns.</p>}
          </div>
        </div>
        <div className="glass-card p-5">
          <h2 className="text-xl font-black">Strengths</h2>
          <div className="mt-4 space-y-3">
            {strengths.length ? strengths.map((area) => <div key={area.id} className="rounded-2xl border border-white/10 p-4"><p className="font-bold">{area.label}</p><p className="text-sm text-slate-400">Score {area.score}% • Build portfolio pieces here.</p></div>) : <p className="text-sm text-slate-400">Strengths will appear as scores rise.</p>}
          </div>
        </div>
        <div className="glass-card p-5">
          <h2 className="text-xl font-black">Upcoming practice plan</h2>
          <div className="mt-4 space-y-3">
            {recommendations.map((rec) => <div key={rec.id} className="rounded-2xl border border-white/10 p-4"><p className="font-bold">{rec.title}</p><p className="text-sm text-slate-400">{rec.reason}</p></div>)}
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]">
        <div className="glass-card p-5">
          <h2 className="text-xl font-black">Recent uploads or practice notes</h2>
          <div className="mt-4 space-y-3">
            {recentNotes.length ? recentNotes.map((note) => <div key={note.id} className="rounded-2xl border border-white/10 p-4 text-sm text-slate-300">{note.body}</div>) : <p className="text-sm text-slate-400">No notes yet. Add notes inside any lesson or assignment.</p>}
          </div>
        </div>
        <div className="glass-card p-5">
          <h2 className="text-xl font-black">Shoot today quick challenge</h2>
          <p className="mt-2 text-slate-400">Shoot one ordinary object three ways: clean natural photo, cinematic still, and 5-shot video. Use main lens first, then telephoto for detail. Correct exposure and white balance before adding style.</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {['Photo: clean background', 'Video: 5 shot sequence', 'Color: corrected + graded'].map((item) => <div key={item} className="rounded-2xl border border-white/10 p-4 text-sm">{item}</div>)}
          </div>
        </div>
      </section>
    </div>
  );
}
