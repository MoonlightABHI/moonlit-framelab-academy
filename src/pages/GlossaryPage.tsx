import { useMemo, useState } from 'react';
import { glossaryTerms } from '../data';
import type { GlossaryTerm } from '../data/schema';
import { Modal } from '../components/Modal';
import { QuizBlock } from '../components/QuizBlock';
import { VideoEmbed } from '../components/VideoEmbed';

export function GlossaryPage({ quizScores, onQuizScore }: { quizScores: Record<string, number>; onQuizScore: (id: string, score: number) => void }) {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  const [selected, setSelected] = useState<GlossaryTerm | null>(null);
  const filtered = useMemo(() => glossaryTerms.filter((term) => {
    const text = `${term.term} ${term.simpleExplanation} ${term.technicalExplanation} ${term.relatedConcepts.join(' ')}`.toLowerCase();
    return (type === 'all' || term.type === type) && text.includes(search.toLowerCase());
  }), [search, type]);

  return (
    <div className="space-y-5">
      <section className="glass-card p-5 md:p-7">
        <span className="chip">Searchable concept library</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Rules, Concepts, and Glossary</h1>
        <p className="mt-3 max-w-3xl text-slate-400">Every term includes a simple explanation, technical explanation, phone example, common mistake, practice exercise, related concepts, YouTube slot, and mini quiz.</p>
      </section>
      <section className="glass-card p-4">
        <div className="grid gap-3 md:grid-cols-[1fr_auto]">
          <input className="input" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search ISO, shutter, 180-degree rule, LUT, vectorscope..." />
          <select className="input md:w-56" value={type} onChange={(event) => setType(event.target.value)}>
            <option value="all">All concepts</option>
            <option value="photography">Photography</option>
            <option value="cinematography">Cinematography</option>
            <option value="color">Color/Style</option>
          </select>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {filtered.map((term) => (
          <button key={term.id} onClick={() => setSelected(term)} className="glass-card p-5 text-left transition hover:-translate-y-1 hover:border-amber-300/40">
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-lg font-black">{term.term}</h2>
              <span className="chip">{term.type}</span>
            </div>
            <p className="mt-3 line-clamp-4 text-sm text-slate-400">{term.simpleExplanation}</p>
          </button>
        ))}
      </section>
      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.term ?? ''} subtitle={selected?.type}>
        {selected && <GlossaryDetail term={selected} quizScores={quizScores} onQuizScore={onQuizScore} />}
      </Modal>
    </div>
  );
}

function GlossaryDetail({ term, quizScores, onQuizScore }: { term: GlossaryTerm; quizScores: Record<string, number>; onQuizScore: (id: string, score: number) => void }) {
  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Simple explanation" body={term.simpleExplanation} />
        <Card title="Technical explanation" body={term.technicalExplanation} />
        <Card title="Why it matters" body={term.whyItMatters} />
        <Card title="Phone-specific example" body={term.phoneSpecificExample} />
        <Card title="Common mistake" body={term.commonMistake} />
        <Card title="Practice exercise" body={term.practiceExercise} />
      </div>
      <section className="glass-card p-5">
        <h3 className="text-lg font-black">Related concepts</h3>
        <div className="mt-3 flex flex-wrap gap-2">{term.relatedConcepts.map((item) => <span key={item} className="chip">{item}</span>)}</div>
      </section>
      <VideoEmbed searchPhrase={term.suggestedVideoTopic} />
      <QuizBlock lessonId={term.id} questions={[term.miniQuiz]} savedScore={quizScores[term.id]} onScore={(score) => onQuizScore(term.id, score)} />
    </div>
  );
}

function Card({ title, body }: { title: string; body: string }) {
  return <section className="glass-card p-5"><h3 className="text-lg font-black">{title}</h3><p className="mt-3 leading-7 text-slate-300">{body}</p></section>;
}
