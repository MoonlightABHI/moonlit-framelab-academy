import { useState } from 'react';
import type { YouTubeVideoRecord } from '../data/schema';

function cleanVideoId(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return '';
  const watchMatch = trimmed.match(/[?&]v=([^&]+)/);
  if (watchMatch) return watchMatch[1];
  const shortMatch = trimmed.match(/youtu\.be\/([^?&]+)/);
  if (shortMatch) return shortMatch[1];
  const embedMatch = trimmed.match(/embed\/([^?&]+)/);
  if (embedMatch) return embedMatch[1];
  return trimmed.replace(/[^a-zA-Z0-9_-]/g, '');
}

interface VideoEmbedProps {
  record?: YouTubeVideoRecord;
  searchPhrase: string;
  onAddManual?: (videoId: string, title: string) => void;
  watched?: boolean;
  saved?: boolean;
  onToggleWatched?: () => void;
  onToggleSaved?: () => void;
}

export function VideoEmbed({ record, searchPhrase, onAddManual, watched, saved, onToggleWatched, onToggleSaved }: VideoEmbedProps) {
  const [videoId, setVideoId] = useState(record?.videoId ?? '');
  const [title, setTitle] = useState(record?.title ?? 'Manual lesson video');
  const finalId = cleanVideoId(videoId || record?.videoId || '');

  return (
    <div className="glass-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-black">YouTube learning area</h3>
          <p className="mt-1 text-sm text-slate-400">Suggested search: <span className="font-semibold text-slate-200">{searchPhrase}</span></p>
          <p className="mt-1 text-xs text-slate-500">Official YouTube embeds only. This app stores video IDs, titles, notes, timestamps, and progress; it never downloads or rehosts videos.</p>
        </div>
        <div className="flex gap-2">
          {onToggleWatched && <button className="btn-secondary px-3 py-2" onClick={onToggleWatched}>{watched ? 'Watched ✓' : 'Mark watched'}</button>}
          {onToggleSaved && <button className="btn-secondary px-3 py-2" onClick={onToggleSaved}>{saved ? 'Saved ★' : 'Save'}</button>}
        </div>
      </div>
      {finalId ? (
        <div className="mt-4 overflow-hidden rounded-3xl border border-white/10 bg-black">
          <iframe
            className="aspect-video w-full"
            src={`https://www.youtube.com/embed/${finalId}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="mt-4 rounded-3xl border border-dashed border-white/15 p-6 text-sm text-slate-400">
          Add a YouTube video ID or use the suggested search phrase to find a video manually.
        </div>
      )}
      {onAddManual && (
        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_1fr_auto]">
          <input className="input" value={videoId} onChange={(event) => setVideoId(event.target.value)} placeholder="YouTube video ID or URL" />
          <input className="input" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Video title" />
          <button className="btn-primary" onClick={() => finalId && onAddManual(finalId, title)}>Attach video</button>
        </div>
      )}
    </div>
  );
}
