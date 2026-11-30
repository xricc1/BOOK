// A sample library to try the app without scanning anything (e.g. for a competition jury).
// Real Czech editions from Knihovny.cz (title, author, ISBN, year, publisher, pages), so covers
// load; reading status, ratings, places, notes and loans are made up to show every feature.
// Every book is marked `demo: true`, so the sample can be removed again in one tap.

const BOOKS = [
  ['9788024654676', 'Saturnin', 'Zdeněk Jirotka', 'Humor', '2023', 'Karolinum Press', '237'],
  ['9788000085593', 'Harry Potter a Kámen mudrců', 'J. K. Rowling', 'Fantasy', '2026', 'Albatros', '253'],
  ['9788000085586', 'Harry Potter a Tajemná komnata', 'J. K. Rowling', 'Fantasy', '2026', 'Albatros', '266'],
  ['9788028404055', 'Malý princ', 'Antoine de Saint-Exupéry', 'Pohádky', '2025', 'Euromedia Group', '111'],
  ['9788026740070', 'Krysař', 'Viktor Dyk', 'Klasika', '2025', 'CooBoo', '115'],
  ['9788072872909', 'Válka s mloky', 'Karel Čapek', 'Sci-fi', '2023', 'Maťa', '234'],
  ['9788020717788', 'Spalovač mrtvol', 'Ladislav Fuks', 'Klasika', '2017', 'Odeon', '141'],
  ['9788000083575', 'Dášeňka, čili, Život štěněte', 'Karel Čapek', 'Pro děti', '2026', 'Albatros', '51'],
  ['9788025718636', 'Pán prstenů : souborné vydání', 'J. R. R. Tolkien', 'Fantasy', '2016', 'Argo', '1266'],
  ['9788025719497', 'Hobit, aneb, Cesta tam a zase zpátky', 'J. R. R. Tolkien', 'Fantasy', '2016', 'Argo', '242'],
  ['9788088229117', 'Babička : obrazy venkovského života', 'Božena Němcová', 'Klasika', '2019', 'Lynx', '241'],
  ['9788025714805', 'Devatenáct set osmdesát čtyři', 'George Orwell', 'Sci-fi', '2015', 'Argo', '317'],
  ['9788075463692', 'Farma zvířat', 'George Orwell', 'Klasika', '2022', 'Fortuna Libri', '110'],
  ['9788088262268', 'Kytice z pověstí národních', 'Karel Jaromír Erben', 'Poezie', '2022', 'Mi:Lù Publishing', '162'],
  ['9788075686268', 'Bylo nás pět', 'Karel Poláček', 'Humor', '2023', 'Powerprint', '290'],
  ['9788000066127', 'Lovci mamutů : román z pravěku', 'Eduard Štorch', 'Pro děti', '2022', 'Albatros', '292'],
];

// Personal touches per ISBN: [status, rating, place, note]
const MINE = {
  '9788024654676': ['read', 5, 'Obývák, 1. police', 'Nejlepší česká humorná kniha. Teta Kateřina!'],
  '9788000085593': ['read', 5, 'Dětský pokoj', ''],
  '9788000085586': ['reading', 0, 'Dětský pokoj', ''],
  '9788028404055': ['read', 4, 'Obývák, 1. police', 'Dárek od babičky'],
  '9788026740070': ['read', 3, 'Obývák, 2. police', 'Povinná četba'],
  '9788072872909': ['read', 5, 'Obývák, 2. police', ''],
  '9788020717788': ['want', 0, 'Obývák, 2. police', ''],
  '9788025718636': ['reading', 0, 'Ložnice', ''],
  '9788025719497': ['read', 4, 'Ložnice', ''],
  '9788088229117': ['want', 0, 'Obývák, 2. police', ''],
  '9788025714805': ['read', 5, 'Obývák, 1. police', ''],
  '9788075463692': ['read', 4, 'Obývák, 1. police', ''],
  '9788000066127': ['want', 0, 'Dětský pokoj', ''],
};

const day = 24 * 60 * 60 * 1000;
const isoDaysAgo = (n, now) => new Date(now - n * day).toISOString();
const dateDaysFrom = (n, now) => new Date(now + n * day).toISOString().slice(0, 10);

export function buildDemoBooks(now = Date.now()) {
  return BOOKS.map(([isbn, title, author, genre, publishYear, publisher, pageCount], i) => {
    const [status, rating, location, note] = MINE[isbn] || [];
    const book = {
      id: `demo-${isbn}`,
      demo: true,
      isbn,
      title,
      author,
      genre,
      publishYear,
      publisher,
      pageCount,
      description: '',
      coverUrl: null,
      catalogSource: 'Ukázková knihovna (Knihovny.cz)',
      // Spread over the last year, so the "added per month" chart has something to show
      addedAt: isoDaysAgo(3 + i * 22, now),
    };
    if (status) book.readingStatus = status;
    if (status === 'read') book.readAt = isoDaysAgo(2 + i * 15, now);
    if (rating) book.rating = rating;
    if (location) book.location = location;
    if (note) book.note = note;
    return book;
  }).map(book => {
    // Two loans: one on time, one late
    if (book.isbn === '9788075686268') {
      return { ...book, loan: { to: 'Jana', since: dateDaysFrom(-10, now), due: dateDaysFrom(20, now) } };
    }
    if (book.isbn === '9788000083575') {
      return {
        ...book,
        loan: { to: 'Petr', since: dateDaysFrom(-50, now), due: dateDaysFrom(-6, now) },
        loanHistory: [{ to: 'Jana', since: dateDaysFrom(-120, now), due: '', returned: dateDaysFrom(-90, now) }],
      };
    }
    return book;
  });
}

export function hasDemoBooks(books) {
  return books.some(b => b.demo);
}

/** Add the sample books (skipping ISBNs the library already has). */
export function withDemoBooks(books) {
  const have = new Set(books.map(b => b.isbn).filter(Boolean));
  return [...books, ...buildDemoBooks().filter(b => !have.has(b.isbn))];
}

export function withoutDemoBooks(books) {
  return books.filter(b => !b.demo);
}
