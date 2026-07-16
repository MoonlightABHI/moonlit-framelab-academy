import { useMemo, useState } from 'react';
import { allCategories } from '../data';
import type { CategoryStudy } from '../data/schema';
import { Modal } from '../components/Modal';
import { VideoEmbed } from '../components/VideoEmbed';

export function CategoriesPage() {
  const [type, setType] = useState<'all' | 'photography' | 'videography'>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<CategoryStudy | null>(null);
  const filtered = useMemo(() => allCategories.filter((category) => {
    const matchType = type === 'all' || category.type === type;
    const text = `${category.name} ${category.whatItMeans} ${category.whenUsed}`.toLowerCase();
    return matchType && text.includes(search.toLowerCase());
  }), [type, search]);

  return (
    <div className="space-y-5">
      <section className="glass-card p-5 md:p-7">
        <span className="chip">Photo + Video categories</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Category Playbooks</h1>
        <p className="mt-3 max-w-3xl text-slate-400">Every category includes meaning, use case, phone lens/settings, lighting, shot list, practice ladder, editing workflow, YouTube slots, and self-assessment.</p>
      </section>
      <section className="glass-card p-4">
        <div className="grid gap-3 md:grid-cols-[1fr_auto]">
          <input className="input" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search product, wildlife, vlogging, reels, architecture..." />
          <select className="input md:w-52" value={type} onChange={(event) => setType(event.target.value as typeof type)}>
            <option value="all">All</option>
            <option value="photography">Photography</option>
            <option value="videography">Videography</option>
          </select>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((category) => (
          <button key={category.id} onClick={() => setSelected(category)} className="group glass-card p-5 text-left transition hover:-translate-y-1 hover:border-amber-300/40">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-xl font-black group-hover:text-amber-200">{category.name}</h2>
              <span className="chip">{category.type}</span>
            </div>
            <p className="mt-3 line-clamp-3 text-sm text-slate-400">{category.whatItMeans}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="chip">Beginner → Expert</span>
              <span className="chip">Shot list</span>
              <span className="chip">Checklist</span>
            </div>
          </button>
        ))}
      </section>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.name ?? ''} subtitle={selected?.type}>
        {selected && <CategoryDetail category={selected} />}
      </Modal>
    </div>
  );
}

function CategoryDetail({ category }: { category: CategoryStudy }) {
  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="glass-card p-5"><h3 className="text-lg font-black">What it means</h3><p className="mt-3 text-slate-300">{category.whatItMeans}</p></section>
        <section className="glass-card p-5"><h3 className="text-lg font-black">When it is used</h3><p className="mt-3 text-slate-300">{category.whenUsed}</p></section>
      </div>
      {category.type === 'photography' ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <InfoList title="Gear using phone and household items" items={category.gearNeeded ?? []} />
          <section className="glass-card p-5"><h3 className="text-lg font-black">Best phone lens/mode</h3><p className="mt-3 text-slate-300">{category.bestPhoneLensOrMode}</p></section>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          <InfoList title="Best phone settings" items={category.bestPhoneSettings ?? []} />
          <section className="glass-card p-5"><h3 className="text-lg font-black">Frame rate + resolution</h3><p className="mt-3 text-slate-300">{category.recommendedFrameRate}</p><p className="mt-2 text-slate-300">{category.recommendedResolution}</p></section>
          <InfoList title="Stabilization tips" items={category.stabilizationTips ?? []} />
          <InfoList title="Audio tips" items={category.audioTips ?? []} />
        </div>
      )}
      <div className="grid gap-5 lg:grid-cols-2">
        <InfoList title="Composition rules" items={category.compositionRules ?? []} />
        <InfoList title="Lighting rules" items={category.lightingRules ?? []} />
      </div>
      {category.type === 'videography' && (
        <div className="grid gap-5 lg:grid-cols-2">
          <InfoList title="Shot types required" items={category.shotTypesRequired ?? []} />
          <InfoList title="Movement types required" items={category.movementTypesRequired ?? []} />
        </div>
      )}
      <InfoList title="Common mistakes" items={category.commonMistakes} />
      <section className="glass-card p-5">
        <h3 className="text-lg font-black">Practice ladder</h3>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <PracticeCard label="Beginner" text={category.beginnerPractice} />
          <PracticeCard label="Intermediate" text={category.intermediatePractice} />
          <PracticeCard label="Advanced" text={category.advancedPractice} />
          <PracticeCard label="Expert challenge" text={category.expertChallenge} />
        </div>
      </section>
      <div className="grid gap-5 lg:grid-cols-2">
        <InfoList title="Editing workflow" items={category.editingWorkflow} />
        {category.colorGradingWorkflow && <InfoList title="Color grading workflow" items={category.colorGradingWorkflow} />}
        {category.soundDesignWorkflow && <InfoList title="Sound design workflow" items={category.soundDesignWorkflow} />}
      </div>
      <InfoList title="Example shot list" items={category.exampleShotList} />
      {category.exampleStoryboard && <InfoList title="Example storyboard" items={category.exampleStoryboard} />}
      <VideoEmbed searchPhrase={category.youtubeSlots[0]?.searchPhrase ?? `${category.name} tutorial`} />
      <InfoList title="Self-assessment checklist" items={category.selfAssessmentChecklist} />
    </div>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return <section className="glass-card p-5"><h3 className="text-lg font-black">{title}</h3><ul className="mt-3 space-y-2 text-sm text-slate-300">{items.map((item) => <li key={item}>• {item}</li>)}</ul></section>;
}

function PracticeCard({ label, text }: { label: string; text: string }) {
  return <div className="rounded-2xl border border-white/10 p-4"><p className="font-black text-amber-300">{label}</p><p className="mt-2 text-sm text-slate-300">{text}</p></div>;
}
