import { useState } from 'react';
import type { QuizQuestion } from '../data/schema';

interface QuizBlockProps {
  lessonId: string;
  questions: QuizQuestion[];
  savedScore?: number;
  onScore: (score: number) => void;
}

export function QuizBlock({ questions, savedScore, onScore }: QuizBlockProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = Math.round((questions.filter((q) => answers[q.id] === q.answerIndex).length / Math.max(1, questions.length)) * 100);

  return (
    <div className="glass-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-black">Mini quiz</h3>
          <p className="text-sm text-slate-400">Pass the idea, then go shoot. Scores save locally.</p>
        </div>
        {savedScore !== undefined && <span className="chip">Saved score: {savedScore}%</span>}
      </div>
      <div className="mt-5 space-y-5">
        {questions.map((question) => (
          <div key={question.id} className="rounded-2xl border border-white/10 p-4">
            <p className="font-bold">{question.question}</p>
            <div className="mt-3 grid gap-2">
              {question.choices.map((choice, index) => {
                const checked = answers[question.id] === index;
                const isCorrect = submitted && index === question.answerIndex;
                const isWrong = submitted && checked && index !== question.answerIndex;
                return (
                  <button
                    key={choice}
                    className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${checked ? 'border-amber-300 bg-amber-300/10' : 'border-white/10 bg-white/5'} ${isCorrect ? 'border-emerald-300 bg-emerald-400/10' : ''} ${isWrong ? 'border-rose-300 bg-rose-400/10' : ''}`}
                    onClick={() => setAnswers((current) => ({ ...current, [question.id]: index }))}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
            {submitted && <p className="mt-3 text-sm text-slate-300">{question.explanation}</p>}
          </div>
        ))}
      </div>
      <button
        className="btn-primary mt-5"
        onClick={() => {
          setSubmitted(true);
          onScore(score);
        }}
      >
        Score quiz: {score}%
      </button>
    </div>
  );
}
