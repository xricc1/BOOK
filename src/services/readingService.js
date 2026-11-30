// Personal data about a book: reading status, rating, note and where it stands at home.

export const READING_STATUSES = [
  { id: 'want', label: 'Chci číst', short: 'Chci číst' },
  { id: 'reading', label: 'Čtu', short: 'Čtu' },
  { id: 'read', label: 'Přečteno', short: 'Přečteno' },
];

export function statusLabel(id) {
  return READING_STATUSES.find(s => s.id === id)?.label || '';
}

/** Set (or clear, when the same status is picked again) the reading status. */
export function setReadingStatus(book, status) {
  const next = book.readingStatus === status ? null : status;
  const updated = { ...book, readingStatus: next };
  if (next === 'read') updated.readAt = book.readingStatus === 'read' && book.readAt ? book.readAt : new Date().toISOString();
  else delete updated.readAt;
  if (!next) delete updated.readingStatus;
  return updated;
}

/** 1-5 stars; picking the current rating again clears it. */
export function setRating(book, stars) {
  const updated = { ...book };
  if (book.rating === stars) delete updated.rating;
  else updated.rating = stars;
  return updated;
}

export function setTextField(book, field, value) {
  const clean = String(value || '').trim();
  const updated = { ...book };
  if (clean) updated[field] = clean;
  else delete updated[field];
  return updated;
}

/** Places already used ("Obývák, 2. police"), most used first, for quick picking. */
export function knownLocations(books) {
  const counts = new Map();
  books.forEach(b => {
    const loc = String(b.location || '').trim();
    if (loc) counts.set(loc, (counts.get(loc) || 0) + 1);
  });
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([loc]) => loc);
}
