import React, { useState } from 'react';
import { Star, MapPin, NotebookPen, BookmarkPlus, BookOpenText, BookCheck } from 'lucide-react';
import {
  READING_STATUSES, setReadingStatus, setRating, setTextField, knownLocations,
} from '../services/readingService';
import { formatDate } from '../services/loanService';

const STATUS_ICONS = { want: BookmarkPlus, reading: BookOpenText, read: BookCheck };

/**
 * "My book" section of the book detail: reading status, stars, where the book stands
 * and a personal note. Every change is saved right away (text fields when you leave them).
 */
export function MyBookPanel({ book, books, onChange }) {
  const [location, setLocation] = useState(book.location || '');
  const [note, setNote] = useState(book.note || '');
  const places = knownLocations(books).filter(p => p !== location).slice(0, 5);

  const saveText = (field, value) => {
    if ((book[field] || '') !== value.trim()) onChange(setTextField(book, field, value));
  };

  return (
    <div className="border-t border-black-border pt-3.5 space-y-3">
      <h4 className="text-[11px] font-mono uppercase text-wine-400">Moje kniha</h4>

      {/* Reading status */}
      <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Stav čtení">
        {READING_STATUSES.map(s => {
          const Icon = STATUS_ICONS[s.id];
          const active = book.readingStatus === s.id;
          return (
            <button
              key={s.id}
              onClick={() => onChange(setReadingStatus(book, s.id))}
              aria-pressed={active}
              className={`flex items-center justify-center gap-1.5 text-xs font-medium py-2 rounded-lg border transition cursor-pointer touch-manipulation min-h-[38px] ${
                active
                  ? 'bg-wine-700 border-wine-600 text-white'
                  : 'bg-black border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              <Icon size={14} />
              {s.label}
            </button>
          );
        })}
      </div>
      {book.readingStatus === 'read' && book.readAt && (
        <p className="text-[11px] text-zinc-500 -mt-1.5">Přečteno {formatDate(book.readAt)}</p>
      )}

      {/* Rating */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-zinc-400 w-20 shrink-0">Hodnocení</span>
        <div className="flex gap-0.5" role="radiogroup" aria-label="Hodnocení">
          {[1, 2, 3, 4, 5].map(n => (
            <button
              key={n}
              onClick={() => onChange(setRating(book, n))}
              role="radio"
              aria-checked={book.rating === n}
              aria-label={`${n} z 5`}
              className="p-1 cursor-pointer touch-manipulation"
            >
              <Star
                size={20}
                className={n <= (book.rating || 0) ? 'text-amber-400 fill-amber-400' : 'text-zinc-700 hover:text-zinc-500'}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Location */}
      <div>
        <label className="text-xs text-zinc-400 flex items-center gap-1.5 mb-1">
          <MapPin size={13} className="text-wine-500" /> Kde stojí
        </label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          onBlur={() => saveText('location', location)}
          onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }}
          placeholder="např. Obývák, 2. police"
          className="w-full bg-black border border-black-border focus:border-wine-500 text-white rounded-lg px-3 py-2 text-sm outline-none placeholder-zinc-600"
        />
        {places.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {places.map(p => (
              <button
                key={p}
                onClick={() => { setLocation(p); onChange(setTextField(book, 'location', p)); }}
                className="text-[11px] px-2 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Note */}
      <div>
        <label className="text-xs text-zinc-400 flex items-center gap-1.5 mb-1">
          <NotebookPen size={13} className="text-wine-500" /> Poznámka
        </label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          onBlur={() => saveText('note', note)}
          rows={2}
          placeholder="Co se ti líbilo, od koho je dárek…"
          className="w-full bg-black border border-black-border focus:border-wine-500 text-white rounded-lg px-3 py-2 text-sm outline-none placeholder-zinc-600 resize-none"
        />
      </div>
    </div>
  );
}
