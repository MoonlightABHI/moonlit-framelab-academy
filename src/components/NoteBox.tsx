import { useState } from 'react';
import type { NoteRecord } from '../data/schema';

interface NoteBoxProps {
  entityId: string;
  entityType: NoteRecord['entityType'];
  notes: NoteRecord[];
  onAddNote: (entityId: string, entityType: NoteRecord['entityType'], body: string) => void;
  onDeleteNote: (id: string) => void;
}

export function NoteBox({ entityId, entityType, notes, onAddNote, onDeleteNote }: NoteBoxProps) {
  const [body, setBody] = useState('');
  const related = notes.filter((note) => note.entityId === entityId);
  return (
    <div className="glass-card p-5">
      <h3 className="text-lg font-black">Practice notes journal</h3>
      <p className="mt-1 text-sm text-slate-400">Write what worked, what failed, and the next adjustment.</p>
      <textarea className="input mt-4 min-h-28" value={body} onChange={(event) => setBody(event.target.value)} placeholder="Example: Telephoto compressed the background better, but I over-brightened the highlights." />
      <button
        className="btn-primary mt-3"
        onClick={() => {
          if (!body.trim()) return;
          onAddNote(entityId, entityType, body.trim());
          setBody('');
        }}
      >
        Save note
      </button>
      <div className="mt-5 space-y-3">
        {related.map((note) => (
          <div key={note.id} className="rounded-2xl border border-white/10 p-4">
            <p className="whitespace-pre-wrap text-sm text-slate-300">{note.body}</p>
            <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-500">
              <span>{new Date(note.createdAt).toLocaleString()}</span>
              <button className="text-rose-300" onClick={() => onDeleteNote(note.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
