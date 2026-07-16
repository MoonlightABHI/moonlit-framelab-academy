import type { AppState, Lesson, NoteRecord, YouTubeVideoRecord } from '../data/schema';
import { QuizBlock } from './QuizBlock';
import { VideoEmbed } from './VideoEmbed';
import { NoteBox } from './NoteBox';

interface LessonDetailProps {
  lesson: Lesson;
  state: AppState;
  onComplete: (id: string) => void;
  onQuizScore: (lessonId: string, score: number) => void;
  onAddNote: (entityId: string, entityType: NoteRecord['entityType'], body: string) => void;
  onDeleteNote: (id: string) => void;
  onAddVideo: (video: YouTubeVideoRecord) => void;
  onToggleWatched: (id: string) => void;
  onToggleSaved: (id: string) => void;
}

export function LessonDetail({ lesson, state, onComplete, onQuizScore, onAddNote, onDeleteNote, onAddVideo, onToggleWatched, onToggleSaved }: LessonDetailProps) {
  const completed = state.completedLessons.includes(lesson.id);
  const attached = [...state.manualVideos].find((video) => video.relatedLessonIds.includes(lesson.id));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <span className="chip">{lesson.level}</span>
        <span className="chip">{lesson.type}</span>
        <span className="chip">{lesson.category}</span>
        <span className="chip">{lesson.estimatedTime} min</span>
        {completed && <span className="chip bg-emerald-500/15 text-emerald-200">Completed</span>}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
        <div className="space-y-5">
          <section className="glass-card p-5">
            <h3 className="text-lg font-black">Learning objectives</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {lesson.learningObjectives.map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </section>

          <section className="glass-card p-5">
            <h3 className="text-lg font-black">Simple explanation</h3>
            <p className="mt-3 text-slate-300">{lesson.simpleExplanation}</p>
          </section>

          <section className="glass-card p-5">
            <h3 className="text-lg font-black">Deep explanation</h3>
            <p className="mt-3 leading-7 text-slate-300">{lesson.deepExplanation}</p>
          </section>

          <section className="glass-card p-5">
            <h3 className="text-lg font-black">OnePlus phone workflow</h3>
            <p className="mt-3 leading-7 text-slate-300">{lesson.phoneSpecificExplanation}</p>
          </section>
        </div>

        <div className="space-y-5">
          <section className="glass-card p-5">
            <h3 className="text-lg font-black">Real shooting examples</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {lesson.examples.map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </section>

          <section className="glass-card p-5">
            <h3 className="text-lg font-black">Common mistakes</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {lesson.commonMistakes.map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </section>

          <section className="glass-card p-5">
            <h3 className="text-lg font-black">Practice task</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">{lesson.practiceTask}</p>
          </section>
        </div>
      </div>

      <section className="glass-card p-5">
        <h3 className="text-lg font-black">Self-assessment checklist</h3>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          {lesson.checklist.map((item) => <label key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 p-3 text-sm"><input type="checkbox" className="mt-1" /> <span>{item}</span></label>)}
        </div>
      </section>

      <QuizBlock lessonId={lesson.id} questions={lesson.quiz} savedScore={state.quizScores[lesson.id]} onScore={(score) => onQuizScore(lesson.id, score)} />

      <VideoEmbed
        record={attached}
        searchPhrase={lesson.suggestedSearch}
        watched={attached ? state.watchedVideos.includes(attached.id) : false}
        saved={attached ? state.savedVideos.includes(attached.id) : false}
        onToggleWatched={attached ? () => onToggleWatched(attached.id) : undefined}
        onToggleSaved={attached ? () => onToggleSaved(attached.id) : undefined}
        onAddManual={(videoId, title) => onAddVideo({
          id: `manual-${Date.now()}`,
          videoId,
          title,
          channel: 'Manual entry',
          duration: 'Manual',
          topic: lesson.suggestedSearch,
          difficulty: lesson.level,
          type: lesson.type,
          notes: 'Added manually to this lesson. Official YouTube embed only.',
          searchPhrase: lesson.suggestedSearch,
          relatedLessonIds: [lesson.id],
          timestampNotes: []
        })}
      />

      <NoteBox entityId={lesson.id} entityType="lesson" notes={state.notes} onAddNote={onAddNote} onDeleteNote={onDeleteNote} />

      <div className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/10 bg-slate-950/85 p-4 shadow-glow backdrop-blur-xl">
        <p className="text-sm text-slate-300">Complete only after reading, quiz, and practice note.</p>
        <button className={completed ? 'btn-secondary' : 'btn-primary'} onClick={() => onComplete(lesson.id)}>{completed ? 'Completed ✓' : 'Mark lesson complete'}</button>
      </div>
    </div>
  );
}
