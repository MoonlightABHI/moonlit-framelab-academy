import { useMemo, useState } from 'react';
import { aiColorCoachFormat, colorExercises, colorGradingLessons, colorPalettes, colorProgressSkills, colorRecipes, colorToolGuidance, correctionWorkflowSteps, finalColorProjects } from '../data/colorLab';
import { coreReminder } from '../data/device';
import type { AppState, Lesson, NoteRecord, YouTubeVideoRecord } from '../data/schema';
import { getColorLevel, progressForType } from '../utils/progress';
import { ProgressRing } from '../components/ProgressRing';
import { Modal } from '../components/Modal';
import { LessonDetail } from '../components/LessonDetail';
import { PracticeDetail } from '../components/PracticeDetail';

interface ColorLabPageProps {
  state: AppState;
  onCompleteLesson: (id: string) => void;
  onQuizScore: (lessonId: string, score: number) => void;
  onAddNote: (entityId: string, entityType: NoteRecord['entityType'], body: string) => void;
  onDeleteNote: (id: string) => void;
  onAddVideo: (video: YouTubeVideoRecord) => void;
  onToggleWatched: (id: string) => void;
  onToggleSaved: (id: string) => void;
  onCompletePractice: (id: string, title: string, score: number) => void;
  onColorScore: (id: string, score: number) => void;
}

type Tab = 'learn' | 'workflow' | 'wheels' | 'luts' | 'recipes' | 'tools' | 'exercises' | 'projects' | 'coach';

export function ColorLabPage(props: ColorLabPageProps) {
  const [tab, setTab] = useState<Tab>('learn');
  const [selected, setSelected] = useState<Lesson | null>(null);
  const colorLevel = getColorLevel(props.state);
  const progress = progressForType(props.state, 'color');
  const tabs: { key: Tab; label: string }[] = [
    { key: 'learn', label: 'Lessons' },
    { key: 'workflow', label: 'Correction Workflow' },
    { key: 'wheels', label: 'Color Wheels & Theory' },
    { key: 'luts', label: 'LUT Lab' },
    { key: 'recipes', label: 'Recipes' },
    { key: 'tools', label: 'Tools' },
    { key: 'exercises', label: 'Exercises' },
    { key: 'projects', label: 'Final Projects' },
    { key: 'coach', label: 'AI Color Coach' }
  ];

  return (
    <div className="space-y-5">
      <section className="glass-card overflow-hidden p-5 md:p-7">
        <div className="grid gap-6 xl:grid-cols-[1.15fr_.85fr]">
          <div>
            <span className="chip">Color Grading, LUTs & Visual Style Lab</span>
            <h1 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Correction first. Mood second. Style third.</h1>
            <p className="mt-3 max-w-3xl text-slate-400">A full practical color grading section for mobile-shot photos and videos. Learn correction, color wheels, scopes, LUTs, recipes, shot-based grading, and original visual style design.</p>
            <p className="mt-4 rounded-2xl border border-amber-300/25 bg-amber-300/10 p-4 text-sm text-amber-100">{coreReminder}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="glass-card p-4 text-center"><ProgressRing value={progress} label="Color progress" size="lg" /></div>
            <div className="rounded-[1.6rem] border border-white/10 bg-gradient-to-br from-amber-300/20 to-blue-500/20 p-5">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Current color level</p>
              <p className="mt-4 text-3xl font-black">{colorLevel}</p>
              <p className="mt-3 text-sm text-slate-300">Track exposure tools, WB, curves, wheels, HSL, LUTs, matching, mood, skin tones, and personal style.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="glass-card p-2">
        <div className="flex gap-2 overflow-x-auto p-2">
          {tabs.map((item) => (
            <button key={item.key} className={`whitespace-nowrap rounded-2xl px-4 py-3 text-sm font-bold ${tab === item.key ? 'bg-amber-300 text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`} onClick={() => setTab(item.key)}>{item.label}</button>
          ))}
        </div>
      </section>

      {tab === 'learn' && <ColorLessons state={props.state} onSelect={setSelected} />}
      {tab === 'workflow' && <CorrectionWorkflow onColorScore={props.onColorScore} state={props.state} />}
      {tab === 'wheels' && <WheelsTheory />}
      {tab === 'luts' && <LutLab />}
      {tab === 'recipes' && <Recipes />}
      {tab === 'tools' && <ToolGuidance />}
      {tab === 'exercises' && <ColorExercises state={props.state} onComplete={props.onCompletePractice} onAddNote={props.onAddNote} onDeleteNote={props.onDeleteNote} />}
      {tab === 'projects' && <FinalProjects />}
      {tab === 'coach' && <ColorCoach state={props.state} onAddNote={props.onAddNote} />}

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.title ?? ''} subtitle="Color Grading, LUTs & Visual Style Lab">
        {selected && (
          <LessonDetail
            lesson={selected}
            state={props.state}
            onComplete={props.onCompleteLesson}
            onQuizScore={props.onQuizScore}
            onAddNote={props.onAddNote}
            onDeleteNote={props.onDeleteNote}
            onAddVideo={props.onAddVideo}
            onToggleWatched={props.onToggleWatched}
            onToggleSaved={props.onToggleSaved}
          />
        )}
      </Modal>
    </div>
  );
}

function ColorLessons({ state, onSelect }: { state: AppState; onSelect: (lesson: Lesson) => void }) {
  const groups = useMemo(() => ['Beginner', 'Intermediate', 'Advanced', 'Expert'].map((level) => ({ level, lessons: colorGradingLessons.filter((lesson) => lesson.level === level) })).filter((group) => group.lessons.length), []);
  return (
    <div className="space-y-5">
      {groups.map((group) => (
        <section key={group.level} className="glass-card p-5">
          <h2 className="text-2xl font-black">{group.level} Level</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {group.lessons.map((lesson) => (
              <button key={lesson.id} onClick={() => onSelect(lesson)} className="rounded-[1.4rem] border border-white/10 bg-white/5 p-5 text-left transition hover:-translate-y-1 hover:border-amber-300/40">
                <div className="flex items-start justify-between gap-2"><h3 className="text-lg font-black">{lesson.title}</h3>{state.completedLessons.includes(lesson.id) && <span className="chip bg-emerald-400/15 text-emerald-200">✓</span>}</div>
                <p className="mt-3 line-clamp-4 text-sm text-slate-400">{lesson.simpleExplanation}</p>
                <div className="mt-4 flex flex-wrap gap-2"><span className="chip">{lesson.estimatedTime} min</span><span className="chip">Video slot</span><span className="chip">Quiz</span></div>
              </button>
            ))}
          </div>
        </section>
      ))}
      <section className="glass-card p-5">
        <h2 className="text-xl font-black">Color progress skills</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {colorProgressSkills.map((skill) => <div key={skill.id} className="rounded-2xl border border-white/10 p-4"><p className="font-bold">{skill.label}</p><p className="mt-1 text-sm text-slate-400">Score: {state.colorLabScores[skill.id] ?? 0}%</p></div>)}
        </div>
      </section>
    </div>
  );
}


function ColorExercises({ state, onComplete, onAddNote, onDeleteNote }: { state: AppState; onComplete: (id: string, title: string, score: number) => void; onAddNote: (entityId: string, entityType: NoteRecord['entityType'], body: string) => void; onDeleteNote: (id: string) => void }) {
  const [selected, setSelected] = useState<typeof colorExercises[number] | null>(null);
  return (
    <div className="space-y-5">
      <section className="glass-card p-5">
        <h2 className="section-title">Interactive color grading exercises</h2>
        <p className="mt-3 text-slate-400">Upload/select sample images or videos in your editing app, then follow these guided tasks: fix blue/yellow casts, make flat footage natural, build moods, reduce neon greens, refine LUTs, match shots, and design a personal look.</p>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {colorExercises.map((exercise) => (
          <button key={exercise.id} onClick={() => setSelected(exercise)} className="glass-card p-5 text-left transition hover:-translate-y-1 hover:border-amber-300/40">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-xl font-black">{exercise.title}</h3>
              {state.completedPractices.includes(exercise.id) && <span className="chip bg-emerald-400/15 text-emerald-200">✓</span>}
            </div>
            <p className="mt-2 text-sm text-amber-200">{exercise.level} • {exercise.category}</p>
            <p className="mt-3 line-clamp-4 text-sm text-slate-400">{exercise.goal}</p>
            <div className="mt-4 flex flex-wrap gap-2"><span className="chip">{exercise.requiredTime}</span><span className="chip">Rubric</span><span className="chip">Checklist</span></div>
          </button>
        ))}
      </section>
      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.title ?? ''} subtitle="Color Lab Exercise">
        {selected && <PracticeDetail assignment={selected} state={state} onComplete={onComplete} onAddNote={onAddNote} onDeleteNote={onDeleteNote} />}
      </Modal>
    </div>
  );
}

function CorrectionWorkflow({ onColorScore, state }: { onColorScore: (id: string, score: number) => void; state: AppState }) {
  const [score, setScore] = useState(70);
  const [image, setImage] = useState('');
  const [controls, setControls] = useState({ brightness: 1, contrast: 1, saturation: 1, hue: 0 });
  return (
    <div className="space-y-5">
      <section className="grid gap-5 xl:grid-cols-[.85fr_1.15fr]">
        <div className="glass-card p-5">
          <h2 className="section-title">Interactive correction workflow</h2>
          <p className="mt-2 text-slate-400">Upload/select an image and practice the correction order: exposure, white balance, highlights, shadows, contrast, saturation, skin tones, natural base.</p>
          <input className="input mt-4" type="file" accept="image/*" onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) setImage(URL.createObjectURL(file));
          }} />
          <div className="mt-5 grid gap-3">
            <Slider label="Exposure/Brightness" value={controls.brightness} min={0.5} max={1.5} step={0.01} onChange={(value) => setControls((c) => ({ ...c, brightness: value }))} />
            <Slider label="Contrast" value={controls.contrast} min={0.5} max={1.7} step={0.01} onChange={(value) => setControls((c) => ({ ...c, contrast: value }))} />
            <Slider label="Saturation" value={controls.saturation} min={0} max={1.8} step={0.01} onChange={(value) => setControls((c) => ({ ...c, saturation: value }))} />
            <Slider label="Temperature/Tint simulator" value={controls.hue} min={-18} max={18} step={1} onChange={(value) => setControls((c) => ({ ...c, hue: value }))} />
          </div>
        </div>
        <div className="glass-card p-5">
          <h2 className="text-xl font-black">Original → Corrected → LUT → Final comparison</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            {['Original', 'Corrected', 'LUT applied', 'Final manual'].map((label, index) => (
              <div key={label} className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900">
                <div className="aspect-[4/5] bg-gradient-to-br from-slate-700 via-blue-900 to-amber-700">
                  {image ? <img alt={label} src={image} className="h-full w-full object-cover preview-filter" style={{ ['--brightness' as string]: index === 0 ? 1 : controls.brightness, ['--contrast' as string]: index < 2 ? controls.contrast : controls.contrast + 0.1, ['--saturation' as string]: index === 0 ? 1 : controls.saturation, ['--hue' as string]: `${index < 2 ? controls.hue : controls.hue - 8}deg` }} /> : <div className="flex h-full items-center justify-center p-4 text-center text-sm text-slate-300">Sample visual area</div>}
                </div>
                <p className="p-3 text-sm font-bold">{label}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-400">This is a learning simulator, not a destructive editor. Use it to see how controls influence the preview, then repeat the workflow in Lightroom Mobile, Snapseed, VN, CapCut, DaVinci Resolve, Premiere Pro, or Final Cut Pro.</p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {correctionWorkflowSteps.map((step) => (
          <div key={step.id} className="glass-card p-5">
            <h3 className="text-lg font-black">{step.title}</h3>
            <p className="mt-1 text-sm font-bold text-amber-300">{step.control}</p>
            <p className="mt-3 text-sm text-slate-300">{step.whatItDoes}</p>
            <div className="mt-3 space-y-2 text-xs text-slate-400">
              <p><b className="text-slate-200">Increase:</b> {step.whenToIncrease}</p>
              <p><b className="text-slate-200">Decrease:</b> {step.whenToDecrease}</p>
              <p><b className="text-slate-200">Mistake:</b> {step.beginnerMistake}</p>
            </div>
            <ul className="mt-3 space-y-1 text-xs text-slate-400">{step.tooFarSigns.map((sign) => <li key={sign}>• {sign}</li>)}</ul>
          </div>
        ))}
      </section>

      <section className="glass-card p-5">
        <h2 className="text-xl font-black">Save correction confidence</h2>
        <p className="mt-2 text-sm text-slate-400">Score yourself after correcting one real image/video naturally before adding a style.</p>
        <label className="mt-4 block text-sm font-bold">My correction score: {score}/100</label>
        <input className="mt-2 w-full" type="range" min="0" max="100" value={score} onChange={(event) => setScore(Number(event.target.value))} />
        <button className="btn-primary mt-4" onClick={() => onColorScore('color-correction', score)}>Save score</button>
        <p className="mt-3 text-sm text-slate-400">Saved: {state.colorLabScores['color-correction'] ?? 0}%</p>
      </section>
    </div>
  );
}

function Slider({ label, value, min, max, step, onChange }: { label: string; value: number; min: number; max: number; step: number; onChange: (value: number) => void }) {
  return <label className="block text-sm font-bold"><span>{label}: {Number(value).toFixed(step < 1 ? 2 : 0)}</span><input className="mt-2 w-full" type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} /></label>;
}

function WheelsTheory() {
  const examples = [
    { title: 'Cinematic teal-orange look', items: ['Push shadows slightly toward teal/blue.', 'Keep skin tones warm and natural.', 'Add warmth to highlights.', 'Reduce excessive saturation in greens.', 'Add controlled contrast.', 'Avoid making the whole image orange and blue.'] },
    { title: 'Cold emotional scene', items: ['Lower temperature slightly.', 'Push shadows toward blue.', 'Reduce saturation slightly.', 'Keep highlights soft.', 'Avoid making skin look dead or grey.'] },
    { title: 'Warm travel vlog', items: ['Add warmth to highlights.', 'Slightly increase vibrance.', 'Keep shadows clean.', 'Protect sky color.', 'Avoid over-saturating orange and yellow.'] }
  ];
  return (
    <div className="space-y-5">
      <section className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
        <div className="glass-card p-5">
          <h2 className="section-title">Color wheels in practical language</h2>
          <p className="mt-3 text-slate-400">Lift/shadows affect dark tones, gamma/midtones affect middle tones, gain/highlights affect bright tones, offset/global moves the whole image, log wheels target narrower tonal ranges.</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {['Lift / Shadows', 'Gamma / Midtones', 'Gain / Highlights', 'Offset / Global'].map((item) => <div key={item} className="rounded-2xl border border-white/10 p-4 text-sm font-bold">{item}</div>)}
          </div>
        </div>
        <div className="glass-card p-5">
          <h2 className="text-xl font-black">Visual wheel examples</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {examples.map((example) => (
              <div key={example.title} className="rounded-3xl border border-white/10 p-4">
                <div className="mx-auto h-28 w-28 rounded-full" style={{ background: 'conic-gradient(from 0deg, #ef4444, #f97316, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)' }} />
                <h3 className="mt-4 font-black">{example.title}</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-400">{example.items.map((item) => <li key={item}>• {item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="glass-card p-5">
        <h2 className="text-xl font-black">Cinematic palettes</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {colorPalettes.map((palette) => <div key={palette.id} className="rounded-3xl border border-white/10 p-5"><h3 className="text-lg font-black">{palette.name}</h3><p className="mt-2 text-sm text-amber-200">Mood: {palette.mood}</p><p className="mt-2 text-sm text-slate-400">Use: {palette.bestUseCase}</p><Info title="Shooting tips" items={palette.shootingTips} /><Info title="Editing steps" items={palette.editingSteps} /><Info title="Mistakes" items={palette.commonMistakes} /></div>)}
        </div>
      </section>
    </div>
  );
}

function LutLab() {
  const [intensity, setIntensity] = useState(40);
  const looks = [
    ['Product Shoot LUT', 'Clean contrast, accurate colors, neutral whites, controlled saturation, no heavy cast.'],
    ['Travel Cinematic LUT', 'Warm highlights, rich sky tones, slight teal shadows, vibrant but controlled colors.'],
    ['Moody Film LUT', 'Lower saturation, deeper shadows, softer highlights, subtle green/blue/brown tone.'],
    ['Luxury Brand LUT', 'Clean blacks, controlled highlights, rich restrained colors, premium contrast, accurate product color.']
  ];
  return (
    <div className="space-y-5">
      <section className="glass-card p-5">
        <h2 className="section-title">LUTs are not magic filters</h2>
        <p className="mt-3 text-slate-400">Technical LUTs convert footage. Creative LUTs add a look. Apply after correction, control intensity, refine manually, and avoid LUTs when the file is badly exposed, product color must be exact, or skin breaks.</p>
        <label className="mt-5 block text-sm font-bold">LUT intensity simulator: {intensity}%</label>
        <input className="mt-2 w-full" type="range" min="0" max="100" value={intensity} onChange={(event) => setIntensity(Number(event.target.value))} />
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {looks.map(([title, body], index) => (
          <div key={title} className="glass-card overflow-hidden">
            <div className="h-40 bg-gradient-to-br from-slate-700 via-blue-900 to-amber-700" style={{ filter: `saturate(${1 + intensity / 140}) contrast(${1 + intensity / 250}) hue-rotate(${(index - 1) * intensity / 8}deg)` }} />
            <div className="p-5"><h3 className="font-black">{title}</h3><p className="mt-2 text-sm text-slate-400">{body}</p></div>
          </div>
        ))}
      </section>
      <section className="glass-card p-5">
        <h2 className="text-xl font-black">Safe LUT workflow</h2>
        <ol className="mt-3 space-y-2 text-sm text-slate-300">
          {['Correct exposure and white balance first.', 'Apply the LUT at low intensity.', 'Increase only until the desired mood appears.', 'Fix skin/product/greens/skies manually.', 'Match other shots.', 'Export and compare on phone and desktop.'].map((item, index) => <li key={item}> {index + 1}. {item}</li>)}
        </ol>
      </section>
    </div>
  );
}

function Recipes() {
  return <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{colorRecipes.map((recipe) => <div key={recipe.id} className="glass-card p-5"><h2 className="text-xl font-black">{recipe.title}</h2><p className="mt-2 text-sm text-amber-200">{recipe.mood}</p><p className="mt-2 text-sm text-slate-400">Use: {recipe.useCase}</p><p className="mt-1 text-sm text-slate-400">Condition: {recipe.shootingCondition}</p><Info title="Steps" items={recipe.steps} numbered /><Info title="Mistakes to avoid" items={recipe.mistakesToAvoid} /><Info title="Final self-check" items={recipe.finalSelfCheck} /></div>)}</section>;
}

function ToolGuidance() {
  return (
    <div className="space-y-5">
      <section className="glass-card p-5"><h2 className="section-title">Mobile-friendly editing tools guidance</h2><p className="mt-3 text-slate-400">The app teaches the concept first, then maps common tool names across Lightroom Mobile, Snapseed, VN, CapCut, DaVinci Resolve, Premiere Pro, and Final Cut Pro.</p></section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{colorToolGuidance.map((item) => <div key={item.concept} className="glass-card p-5"><h3 className="text-lg font-black">{item.concept}</h3><div className="mt-3 flex flex-wrap gap-2">{item.toolNames.map((name) => <span key={name} className="chip">{name}</span>)}</div><p className="mt-3 text-sm text-slate-400">{item.guidance}</p></div>)}</section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {['Waveform', 'Histogram', 'Vectorscope', 'RGB Parade'].map((scope) => <ScopeCard key={scope} title={scope} />)}
      </section>
    </div>
  );
}

function ScopeCard({ title }: { title: string }) {
  return <div className="glass-card p-5"><h3 className="font-black">{title}</h3><div className="scope-grid mt-4 h-36 rounded-2xl border border-white/10 bg-slate-950/60"><svg width="100%" height="100%" viewBox="0 0 200 120" preserveAspectRatio="none"><polyline fill="none" stroke="rgba(251,191,36,.8)" strokeWidth="3" points="0,90 20,80 40,85 60,50 80,58 100,35 120,50 140,30 160,52 180,70 200,62"/><polyline fill="none" stroke="rgba(96,165,250,.75)" strokeWidth="2" points="0,70 30,60 50,66 80,40 110,72 140,44 170,58 200,40"/></svg></div><p className="mt-3 text-sm text-slate-400">Use this scope to verify exposure, clipping, balance, saturation, or channel mismatch instead of trusting your screen alone.</p></div>;
}

function FinalProjects() {
  return <section className="space-y-4">{finalColorProjects.map((project) => <div key={project.id} className="glass-card p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-2xl font-black">{project.title}</h2><p className="mt-2 text-slate-400">{project.brief}</p></div><span className="chip">Score /100</span></div><div className="mt-4 grid gap-4 lg:grid-cols-2"><Info title="Required shots" items={project.requiredShots} /><Info title="Editing steps" items={project.editingSteps} numbered /><Info title="Export settings" items={project.exportSettings} /><Info title="Self-review checklist" items={project.selfReviewChecklist} /><Info title="AI feedback form" items={project.aiFeedbackForm} /></div><p className="mt-4 rounded-2xl border border-amber-300/20 bg-amber-300/10 p-4 text-sm text-amber-100">{project.levelRecommendation}</p></div>)}</section>;
}

function ColorCoach({ state, onAddNote }: { state: AppState; onAddNote: (entityId: string, entityType: NoteRecord['entityType'], body: string) => void }) {
  const [issue, setIssue] = useState('too blue');
  const [mood, setMood] = useState('natural clean');
  const [score, setScore] = useState(62);
  const response = `1. Current image/video analysis\nThe described frame appears ${issue}; start by checking exposure and white balance before style.\n\n2. What is working\nYou are identifying a specific color problem instead of randomly applying filters.\n\n3. What needs correction\nCorrect exposure, white balance, highlight/shadow balance, and saturation. Check skin/product/greens if present.\n\n4. Suggested color mood\n${mood}. Keep it subtle until the corrected version already works.\n\n5. Step-by-step grading plan\nCheck exposure, fix WB, adjust highlights, adjust shadows, set contrast, control saturation, protect skin/product/sky/greens, then add mood.\n\n6. LUT recommendation, if useful\nUse a LUT only after correction, at 20-50% intensity, then refine manually.\n\n7. Mistakes to avoid\nDo not use 100% LUT intensity, do not crush shadows, do not make skin orange/grey/green, and do not change product color inaccurately.\n\n8. Final checklist\nClean base, believable WB, controlled saturation, clear subject, consistent style.\n\n9. Skill score\n${score}/100.\n\n10. Next practice task\nCreate original, corrected, LUT applied, and final manually refined versions.`;
  return (
    <div className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]">
      <section className="glass-card p-5">
        <h2 className="section-title">AI Color Grading Coach</h2>
        <p className="mt-3 text-slate-400">The coach behaves like a professional colorist, cinematographer, photo editor, film director, product photographer, mobile filmmaking expert, and visual style consultant.</p>
        <label className="mt-5 block text-sm font-bold">Main problem</label>
        <select className="input mt-2" value={issue} onChange={(event) => setIssue(event.target.value)}>
          {['too blue', 'too yellow', 'flat footage', 'over-saturated greens', 'skin tones look wrong', 'product color inaccurate', 'shots do not match', 'low-light mobile noise'].map((item) => <option key={item}>{item}</option>)}
        </select>
        <label className="mt-4 block text-sm font-bold">Desired mood</label>
        <select className="input mt-2" value={mood} onChange={(event) => setMood(event.target.value)}>
          {['natural clean', 'cinematic teal-orange', 'warm travel', 'cold emotional', 'moody dark film', 'luxury product', 'nature documentary', 'vintage film'].map((item) => <option key={item}>{item}</option>)}
        </select>
        <label className="mt-4 block text-sm font-bold">Skill score estimate: {score}</label>
        <input className="mt-2 w-full" type="range" min="0" max="100" value={score} onChange={(event) => setScore(Number(event.target.value))} />
        <button className="btn-primary mt-5" onClick={() => onAddNote('color-coach', 'coach', response)}>Save coach response to notes</button>
      </section>
      <section className="glass-card p-5">
        <h2 className="text-xl font-black">Coach response format</h2>
        <div className="mt-3 grid gap-2 md:grid-cols-2">{aiColorCoachFormat.map((item) => <span key={item} className="chip">{item}</span>)}</div>
        <pre className="mt-5 max-h-[620px] overflow-auto whitespace-pre-wrap rounded-3xl border border-white/10 bg-slate-950/60 p-5 text-sm leading-6 text-slate-300">{response}</pre>
        <p className="mt-4 text-xs text-slate-500">Recent coach notes: {state.notes.filter((note) => note.entityId === 'color-coach').length}</p>
      </section>
    </div>
  );
}

function Info({ title, items, numbered = false }: { title: string; items: string[]; numbered?: boolean }) {
  return <div className="mt-4"><p className="text-sm font-black text-slate-200">{title}</p><ul className="mt-2 space-y-1 text-sm text-slate-400">{items.map((item, index) => <li key={item}>{numbered ? `${index + 1}.` : '•'} {item}</li>)}</ul></div>;
}
