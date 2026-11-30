import React from 'react';
import { Sparkles, Trash2 } from 'lucide-react';
import { hasDemoBooks, withDemoBooks, withoutDemoBooks } from '../services/demoLibrary';
import { replaceLibrary } from '../services/isbnService';

/** "Try it with a sample library" button for an empty library. */
export function DemoButton({ books, setBooks, className = '' }) {
  return (
    <button
      onClick={() => setBooks(replaceLibrary(withDemoBooks(books)))}
      className={`inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white border border-wine-800/70 hover:border-wine-600 font-medium text-xs sm:text-sm py-2 px-4 rounded-xl transition cursor-pointer touch-manipulation min-h-[40px] ${className}`}
    >
      <Sparkles size={15} className="text-wine-400" />
      Vyzkoušet s ukázkovou knihovnou
    </button>
  );
}

/** Banner shown while sample books are in the library, with a way to remove them. */
export function DemoBanner({ books, setBooks }) {
  if (!hasDemoBooks(books)) return null;
  const count = books.filter(b => b.demo).length;
  const remove = () => {
    if (confirm('Odebrat ukázkové knihy? Tvoje vlastní knihy zůstanou.')) {
      setBooks(replaceLibrary(withoutDemoBooks(books)));
    }
  };
  return (
    <div className="bg-wine-950/50 border border-wine-800/60 rounded-2xl px-3.5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
      <p className="text-xs text-zinc-300 flex items-start gap-2">
        <Sparkles size={15} className="text-wine-400 shrink-0 mt-0.5" />
        <span>
          Prohlížíš <strong className="text-white">ukázkovou knihovnu</strong> ({count} knih). Vyzkoušej si půjčování,
          hodnocení i statistiky. Až budeš chtít začít naostro, ukázkové knihy smaž.
        </span>
      </p>
      <button
        onClick={remove}
        className="shrink-0 flex items-center justify-center gap-1.5 text-xs text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-3 py-2 rounded-lg cursor-pointer min-h-[36px]"
      >
        <Trash2 size={13} />
        Smazat ukázkové knihy
      </button>
    </div>
  );
}
