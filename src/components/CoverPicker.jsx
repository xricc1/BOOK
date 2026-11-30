import React, { useRef, useState } from 'react';
import { Camera, Undo2, LoaderCircle } from 'lucide-react';
import { isCustomCover, makeCoverDataUrl } from '../services/coverService';

/**
 * Buttons under the cover in the book detail: take a photo of the book as its own cover,
 * or go back to the catalog cover. onChange receives the updated book.
 */
export function CoverPicker({ book, onChange }) {
  const input = useRef(null);
  const [busy, setBusy] = useState(false);
  const custom = isCustomCover(book.coverUrl);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await makeCoverDataUrl(file);
      onChange({
        ...book,
        coverUrl: dataUrl,
        // Remember the catalog cover, so it can be restored
        catalogCoverUrl: custom ? book.catalogCoverUrl : (book.coverUrl || null),
      });
    } catch (err) {
      console.warn('Cover photo failed:', err);
      alert('Fotku se nepodařilo zpracovat. Zkus jinou.');
    } finally {
      setBusy(false);
    }
  };

  const restore = () => {
    const { catalogCoverUrl, ...rest } = book;
    onChange({ ...rest, coverUrl: catalogCoverUrl || null });
  };

  return (
    <div className="flex flex-col gap-1 w-24 sm:w-28">
      <button
        onClick={() => input.current?.click()}
        disabled={busy}
        className="flex items-center justify-center gap-1 text-[10px] sm:text-[11px] text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg py-1.5 cursor-pointer touch-manipulation disabled:opacity-50"
      >
        {busy ? <LoaderCircle size={12} className="animate-spin" /> : <Camera size={12} />}
        {custom ? 'Vyfotit znovu' : 'Vlastní obálka'}
      </button>
      {custom && (
        <button
          onClick={restore}
          className="flex items-center justify-center gap-1 text-[10px] sm:text-[11px] text-zinc-500 hover:text-white rounded-lg py-1 cursor-pointer"
        >
          <Undo2 size={12} />
          Původní obálka
        </button>
      )}
      <input ref={input} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFile} />
    </div>
  );
}
