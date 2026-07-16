import { useMemo, useState } from 'react';
import { cinematographyLessons, photographyLessons } from '../data';
import type { AppState, ContentType, Lesson, NoteRecord, YouTubeVideoRecord } from '../data/schema';
import { Modal } from '../components/Modal';
import { LessonDetail } from '../components/LessonDetail';

interface AcademyPageProps {
  type: Extract<ContentType, 'photography' | 'cinematography'>;
  state: AppState;
  onCompleteLesson: (id: string) => void;
  onQuizScore: (lessonId: string, score: number) => void;
  onAddNote: (entityId: string, entityType: NoteRecord['entityType'], body: string) => void;
  onDeleteNote: (id: string) => void;
  onAddVideo: (video: YouTubeVideoRecord) => void;
  onToggleWatched: (id: string) => void;
  onToggleSaved: (id: string) => void;
}

const levelOrder = ['Beginner', 'Foundation', 'Intermediate', 'Advanced', 'Expert'];

export function AcademyPage({ type, state, onCompleteLesson, onQuizScore, onAddNote, onDeleteNote, onAddVideo, onToggleWatched, onToggleSaved }: AcademyPageProps) {
  const lessons = type === 'photography' ? photographyLessons : cinematographyLessons;
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('All');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState<Lesson | null>(null);

  const categories = useMemo(() => ['All', ...Array.from(new Set(lessons.map((lesson) => lesson.category))).sort()], [lessons]);
  const filtered = lessons.filter((lesson) => {
    const text = `${lesson.title} ${lesson.category} ${lesson.simpleExplanation} ${lesson.relatedGlossaryTerms.join(' ')}`.toLowerCase();
    return (level === 'All' || lesson.level === level) && (category === 'All' || lesson.category === category) && text.includes(search.toLowerCase());
  });
  const byLevel = levelOrder.map((lvl) => ({ level: lvl, lessons: filtered.filter((lesson) => lesson.level === lvl) })).filter((group) => group.lessons.length);
  const completedCount = lessons.filter((lesson) => state.completedLessons.includes(lesson.id)).length;

  return (
    <div className="space-y-5">
      <section className="glass-card p-5 md:p-7">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="chip">{type === 'photography' ? 'Photography Academy' : 'Cinematography Academy'}</span>
            <h1 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">{type === 'photography' ? 'Phone Photography Curriculum' : 'Mobile Cinematography Curriculum'}</h1>
            <p className="mt-3 max-w-3xl text-slate-400">A complete level-based path from absolute beginner to expert, built for main, ultra-wide, and telephoto phone workflows.</p>
          </div>
          <div className="rounded-3xl border border-white/10 p-4 text-right">
            <p className="text-3xl font-black text-amber-300">{completedCount}/{lessons.length}</p>
            <p className="text-sm text-slate-400">lessons completed</p>
          </div>
        </div>
      </section>

      <section className="glass-card p-4">
        <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <input className="input" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${type} lessons, terms, categories...`} />
          <select className="input md:w-48" value={level} onChange={(event) => setLevel(event.target.value)}>
            {['All', ...levelOrder].map((item) => <option key={item}>{item}</option>)}
          </select>
          <select className="input md:w-64" value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
      </section>

      <div className="space-y-6">
        {byLevel.map((group) => (
          <section key={group.level} className="glass-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-black">Level: {group.level}</h2>
              <span className="chip">{group.lessons.filter((lesson) => state.completedLessons.includes(lesson.id)).length}/{group.lessons.length} completed</span>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {group.lessons.map((lesson) => (
                <button key={lesson.id} className="group rounded-[1.4rem] border border-white/10 bg-white/5 p-5 text-left transition hover:-translate-y-1 hover:border-amber-300/40" onClick={() => setSelected(lesson)}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{lesson.category}</p>
                      <h3 className="mt-2 text-lg font-black leading-tight group-hover:text-amber-200">{lesson.title}</h3>
                    </div>
                    {state.completedLessons.includes(lesson.id) && <span className="rounded-full bg-emerald-400/15 px-2 py-1 text-xs font-bold text-emerald-200">✓</span>}
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm text-slate-400">{lesson.simpleExplanation}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="chip">{lesson.estimatedTime} min</span>
                    <span className="chip">Quiz</span>
                    <span className="chip">Practice</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.title ?? ''} subtitle={selected?.category}>
        {selected && (
          <LessonDetail
            lesson={selected}
            state={state}
            onComplete={onCompleteLesson}
            onQuizScore={onQuizScore}
            onAddNote={onAddNote}
            onDeleteNote={onDeleteNote}
            onAddVideo={onAddVideo}
            onToggleWatched={onToggleWatched}
            onToggleSaved={onToggleSaved}
          />
        )}
      </Modal>
    </div>
  );
}
