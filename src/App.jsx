import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScannerTab } from './components/ScannerTab';
import { LibraryTab } from './components/LibraryTab';
import { StatsTab } from './components/StatsTab';
import { DemoButton } from './components/DemoLibrary';
import { InstallPrompt } from './components/InstallPrompt';
import { getSavedBooks, saveBookToLibrary } from './services/isbnService';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [activeTab, setActiveTab] = useState('scan'); // 'scan', 'library' or 'stats'
  const [books, setBooks] = useState(() => getSavedBooks());

  const handleBookSaved = (newBook) => {
    const updated = saveBookToLibrary(newBook);
    setBooks(updated);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-wine-700 selection:text-white">
      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        bookCount={books.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-3 py-4 sm:px-4 sm:py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'scan' ? (
            <motion.div
              key="scan-tab"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <ScannerTab
                onBookSaved={handleBookSaved}
                onSwitchToLibrary={() => setActiveTab('library')}
              />
              <InstallPrompt />
              {books.length === 0 && (
                <div className="max-w-3xl mx-auto mt-5 text-center space-y-2">
                  <p className="text-xs text-zinc-500">Nemáš po ruce knížku? Prohlédni si appku s ukázkovými knihami.</p>
                  <DemoButton
                    books={books}
                    setBooks={(b) => { setBooks(b); setActiveTab('library'); }}
                  />
                </div>
              )}
            </motion.div>
          ) : activeTab === 'stats' ? (
            <motion.div
              key="stats-tab"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <StatsTab
                books={books}
                setBooks={setBooks}
                onSwitchToScan={() => setActiveTab('scan')}
                onOpenLibrary={() => setActiveTab('library')}
              />
            </motion.div>
          ) : (
            <motion.div
              key="library-tab"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <LibraryTab
                books={books}
                setBooks={setBooks}
                onSwitchToScan={() => setActiveTab('scan')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-black-border py-6 text-center text-xs text-zinc-600 font-mono">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>Aplikace na skenování ISBN kódů &bull; Černá &bull; Bílá &bull; Vínová</span>
          <span>Minimalistický design &bull; {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
