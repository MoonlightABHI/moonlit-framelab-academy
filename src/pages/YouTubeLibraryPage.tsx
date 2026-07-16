import { useMemo, useState } from 'react';
import { youtubeLearningRecords } from '../data/videos';
import type { AppState, YouTubeVideoRecord } from '../data/schema';
import { VideoEmbed } from '../components/VideoEmbed';

interface YouTubeLibraryPageProps {
  state: AppState;
  onAddVideo: (video: YouTubeVideoRecord) => void;
  onToggleWatched: (id: string) => void;
  onToggleSaved: (id: string) => void;
}

export function YouTubeLibraryPage({ state, onAddVideo, onToggleWatched, onToggleSaved }: YouTubeLibraryPageProps) {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [manualId, setManualId] = useState('');
  const [manualTitle, setManualTitle] = useState('');
  const [manualTopic, setManualTopic] = useState('');
  const records = useMemo(() => [...state.manualVideos, ...youtubeLearningRecords], [state.manualVideos]);
  const filtered = records.filter((record) => {
    const text = `${record.title} ${record.topic} ${record.notes} ${record.searchPhrase}`.toLowerCase();
    return (type === 'all' || record.type === type) && (difficulty === 'all' || record.difficulty === difficulty) && text.includes(search.toLowerCase());
  });

  const addManual = () => {
    const videoId = manualId.trim().match(/[?&]v=([^&]+)/)?.[1] ?? manualId.trim().match(/youtu\.be\/([^?&]+)/)?.[1] ?? manualId.trim().replace(/[^a-zA-Z0-9_-]/g, '');
    if (!videoId || !manualTitle.trim()) return;
    onAddVideo({
      id: `manual-library-${Date.now()}`,
      videoId,
      title: manualTitle.trim(),
      channel: 'Manual entry',
      duration: 'Manual',
      topic: manualTopic || 'Manual learning video',
      difficulty: 'Beginner',
      type: 'both',
      notes: 'Added manually in YouTube Library. Official YouTube embed only.',
      searchPhrase: manualTopic || manualTitle,
      relatedLessonIds: [],
      timestampNotes: []
    });
    setManualId('');
    setManualTitle('');
    setManualTopic('');
  };

  return (
    <div className="space-y-5">
      <section className="glass-card p-5 md:p-7">
        <span className="chip">Official YouTube embeds only</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">YouTube Learning Library</h1>
        <p className="mt-3 max-w-3xl text-slate-400">Store video IDs, titles, channel names, durations, topics, difficulty, notes, timestamps, watched progress, save-for-later, and lesson attachments. No videos are downloaded, scraped, copied, or rehosted.</p>
      </section>

      <section className="glass-card p-5">
        <h2 className="text-xl font-black">Add a YouTube video manually</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
          <input className="input" value={manualId} onChange={(event) => setManualId(event.target.value)} placeholder="YouTube video ID or URL" />
          <input className="input" value={manualTitle} onChange={(event) => setManualTitle(event.target.value)} placeholder="Title" />
          <input className="input" value={manualTopic} onChange={(event) => setManualTopic(event.target.value)} placeholder="Topic / notes" />
          <button className="btn-primary" onClick={addManual}>Add video</button>
        </div>
      </section>

      <section className="glass-card p-4">
        <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <input className="input" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search color wheels, vlogging, ISO, LUTs, product..." />
          <select className="input md:w-56" value={type} onChange={(event) => setType(event.target.value)}>
            <option value="all">All types</option>
            <option value="photography">Photography</option>
            <option value="cinematography">Cinematography</option>
            <option value="color">Color</option>
            <option value="both">Both</option>
          </select>
          <select className="input md:w-56" value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
            {['all', 'Beginner', 'Foundation', 'Intermediate', 'Advanced', 'Expert', 'Color Beginner', 'Color Learner', 'Color Stylist', 'Color Grader', 'Cinematic Color Artist', 'Expert Look Designer'].map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-2">
        {filtered.map((record) => (
          <VideoEmbed
            key={record.id}
            record={record}
            searchPhrase={record.searchPhrase}
            watched={state.watchedVideos.includes(record.id)}
            saved={state.savedVideos.includes(record.id)}
            onToggleWatched={() => onToggleWatched(record.id)}
            onToggleSaved={() => onToggleSaved(record.id)}
          />
        ))}
      </section>
    </div>
  );
}
