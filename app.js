/* ─── Data ──────────────────────────────────────────── */

const STORAGE_KEY = 'myLibraryBooks_v2';

// Cover color themes per palette index
const COVER_PALETTES = [
  { bg: '#1a1a2e', spine: '#16213e', accent: '#e94560', text: '#ffffff', sub: '#a0aec0' },
  { bg: '#2d3561', spine: '#1a1f5e', accent: '#f5a623', text: '#ffffff', sub: '#c3cfe2' },
  { bg: '#134e5e', spine: '#0a2e38', accent: '#71b280', text: '#ffffff', sub: '#a8d8b9' },
  { bg: '#4a0e8f', spine: '#2d0066', accent: '#ff6fd8', text: '#ffffff', sub: '#dba8f5' },
  { bg: '#b34700', spine: '#7a2e00', accent: '#ffd166', text: '#ffffff', sub: '#ffe4a0' },
  { bg: '#1b4332', spine: '#081c15', accent: '#52b788', text: '#ffffff', sub: '#95d5b2' },
  { bg: '#7b2d8b', spine: '#4a0e5e', accent: '#ffb3c6', text: '#ffffff', sub: '#ffd6e0' },
  { bg: '#1c3a4a', spine: '#0d2233', accent: '#48cae4', text: '#ffffff', sub: '#90e0ef' },
  { bg: '#3d1c02', spine: '#240f00', accent: '#e07a5f', text: '#ffffff', sub: '#f2c4b8' },
  { bg: '#1f2937', spine: '#111827', accent: '#60a5fa', text: '#ffffff', sub: '#bfdbfe' },
];

// SVG illustrations per genre
const GENRE_ILLUSTRATIONS = {
  'Fiction': (c) => `
    <path d="M30 90 Q50 60 70 90 Q50 75 30 90Z" fill="${c.accent}" opacity="0.9"/>
    <circle cx="50" cy="52" r="14" fill="none" stroke="${c.accent}" stroke-width="2.5"/>
    <line x1="50" y1="38" x2="50" y2="30" stroke="${c.accent}" stroke-width="2"/>
    <line x1="50" y1="66" x2="50" y2="74" stroke="${c.accent}" stroke-width="2"/>
    <line x1="36" y1="52" x2="28" y2="52" stroke="${c.accent}" stroke-width="2"/>
    <line x1="64" y1="52" x2="72" y2="52" stroke="${c.accent}" stroke-width="2"/>`,

  'Non-Fiction': (c) => `
    <rect x="28" y="32" width="44" height="56" rx="3" fill="none" stroke="${c.accent}" stroke-width="2.5"/>
    <line x1="35" y1="45" x2="65" y2="45" stroke="${c.accent}" stroke-width="2"/>
    <line x1="35" y1="54" x2="65" y2="54" stroke="${c.accent}" stroke-width="2"/>
    <line x1="35" y1="63" x2="55" y2="63" stroke="${c.accent}" stroke-width="2"/>
    <circle cx="50" cy="38" r="4" fill="${c.accent}"/>`,

  'Science Fiction': (c) => `
    <ellipse cx="50" cy="65" rx="22" ry="6" fill="none" stroke="${c.accent}" stroke-width="2" opacity="0.6"/>
    <ellipse cx="50" cy="65" rx="14" ry="3.5" fill="none" stroke="${c.accent}" stroke-width="1.5" opacity="0.4"/>
    <circle cx="50" cy="50" r="16" fill="${c.bg}" stroke="${c.accent}" stroke-width="2.5"/>
    <circle cx="50" cy="50" r="8" fill="${c.accent}" opacity="0.7"/>
    <circle cx="50" cy="50" r="3" fill="${c.text}"/>
    <line x1="50" y1="34" x2="50" y2="26" stroke="${c.accent}" stroke-width="2"/>
    <polygon points="50,22 47,28 53,28" fill="${c.accent}"/>`,

  'Fantasy': (c) => `
    <polygon points="50,28 54,40 67,40 57,48 61,60 50,52 39,60 43,48 33,40 46,40" fill="${c.accent}" opacity="0.9"/>
    <circle cx="50" cy="76" r="5" fill="none" stroke="${c.accent}" stroke-width="2"/>
    <line x1="50" y1="62" x2="50" y2="71" stroke="${c.accent}" stroke-width="2"/>
    <line x1="44" y1="71" x2="56" y2="71" stroke="${c.accent}" stroke-width="2"/>`,

  'Mystery': (c) => `
    <circle cx="45" cy="48" r="16" fill="none" stroke="${c.accent}" stroke-width="2.5"/>
    <line x1="56" y1="59" x2="68" y2="72" stroke="${c.accent}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="45" cy="48" r="6" fill="${c.accent}" opacity="0.5"/>
    <line x1="45" y1="32" x2="45" y2="26" stroke="${c.accent}" stroke-width="2" opacity="0.5"/>
    <line x1="61" y1="48" x2="67" y2="48" stroke="${c.accent}" stroke-width="2" opacity="0.5"/>
    <line x1="56" y1="37" x2="61" y2="32" stroke="${c.accent}" stroke-width="2" opacity="0.5"/>`,

  'Biography': (c) => `
    <circle cx="50" cy="42" r="14" fill="none" stroke="${c.accent}" stroke-width="2.5"/>
    <circle cx="50" cy="40" r="7" fill="${c.accent}" opacity="0.8"/>
    <path d="M26 78 Q26 60 50 60 Q74 60 74 78" fill="none" stroke="${c.accent}" stroke-width="2.5"/>
    <line x1="38" y1="84" x2="62" y2="84" stroke="${c.accent}" stroke-width="2" opacity="0.5"/>`,

  'History': (c) => `
    <polygon points="50,28 72,42 72,70 50,84 28,70 28,42" fill="none" stroke="${c.accent}" stroke-width="2.5"/>
    <line x1="50" y1="28" x2="50" y2="84" stroke="${c.accent}" stroke-width="1.5" opacity="0.4"/>
    <line x1="28" y1="56" x2="72" y2="56" stroke="${c.accent}" stroke-width="1.5" opacity="0.4"/>
    <circle cx="50" cy="56" r="6" fill="${c.accent}"/>
    <line x1="50" y1="50" x2="50" y2="36" stroke="${c.accent}" stroke-width="2"/>`,

  'Romance': (c) => `
    <path d="M50 72 L30 52 Q22 42 30 34 Q38 26 50 38 Q62 26 70 34 Q78 42 70 52 Z" fill="${c.accent}" opacity="0.85"/>
    <path d="M50 66 L35 52 Q30 46 35 40 Q40 34 50 43 Q60 34 65 40 Q70 46 65 52 Z" fill="${c.bg}" opacity="0.3"/>`,

  'Self-Help': (c) => `
    <circle cx="50" cy="46" r="18" fill="none" stroke="${c.accent}" stroke-width="2.5"/>
    <line x1="50" y1="28" x2="50" y2="22" stroke="${c.accent}" stroke-width="3" stroke-linecap="round"/>
    <line x1="32" y1="34" x2="27" y2="30" stroke="${c.accent}" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="68" y1="34" x2="73" y2="30" stroke="${c.accent}" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="50" cy="46" r="8" fill="${c.accent}" opacity="0.6"/>
    <line x1="50" y1="64" x2="50" y2="76" stroke="${c.accent}" stroke-width="2"/>
    <line x1="42" y1="76" x2="58" y2="76" stroke="${c.accent}" stroke-width="2"/>`,

  'Other': (c) => `
    <rect x="32" y="30" width="36" height="50" rx="4" fill="none" stroke="${c.accent}" stroke-width="2.5"/>
    <line x1="32" y1="42" x2="68" y2="42" stroke="${c.accent}" stroke-width="1.5" opacity="0.5"/>
    <line x1="38" y1="52" x2="62" y2="52" stroke="${c.accent}" stroke-width="2"/>
    <line x1="38" y1="60" x2="62" y2="60" stroke="${c.accent}" stroke-width="2"/>
    <line x1="38" y1="68" x2="52" y2="68" stroke="${c.accent}" stroke-width="2"/>`,

  '': (c) => `
    <rect x="32" y="30" width="36" height="50" rx="4" fill="none" stroke="${c.accent}" stroke-width="2.5"/>
    <line x1="32" y1="42" x2="68" y2="42" stroke="${c.accent}" stroke-width="1.5" opacity="0.5"/>
    <line x1="38" y1="52" x2="62" y2="52" stroke="${c.accent}" stroke-width="2"/>
    <line x1="38" y1="60" x2="62" y2="60" stroke="${c.accent}" stroke-width="2"/>
    <line x1="38" y1="68" x2="52" y2="68" stroke="${c.accent}" stroke-width="2"/>`,
};

function loadBooks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || seedBooks();
  } catch {
    return seedBooks();
  }
}

function saveBooks(books) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function seedBooks() {
  const seed = [
    { id: uid(), title: 'The Great Gatsby',        author: 'F. Scott Fitzgerald', genre: 'Fiction',         year: 1925, status: 'completed', rating: 4, notes: 'A dazzling portrait of the Jazz Age.' },
    { id: uid(), title: 'Dune',                     author: 'Frank Herbert',        genre: 'Science Fiction', year: 1965, status: 'reading',   rating: 5, notes: 'Epic world-building.' },
    { id: uid(), title: 'Atomic Habits',            author: 'James Clear',          genre: 'Self-Help',       year: 2018, status: 'completed', rating: 5, notes: 'Practical and actionable.' },
    { id: uid(), title: 'The Name of the Wind',     author: 'Patrick Rothfuss',     genre: 'Fantasy',         year: 2007, status: 'wishlist',  rating: 0, notes: '' },
    { id: uid(), title: 'Sapiens',                  author: 'Yuval Noah Harari',    genre: 'History',         year: 2011, status: 'completed', rating: 4, notes: 'Changed how I see humanity.' },
    { id: uid(), title: 'Project Hail Mary',        author: 'Andy Weir',            genre: 'Science Fiction', year: 2021, status: 'reading',   rating: 5, notes: 'Impossible to put down.' },
  ];
  saveBooks(seed);
  return seed;
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/* ─── State ─────────────────────────────────────────── */

let books       = loadBooks();
let activeFilter = 'all';
let searchQuery  = '';
let editingId    = null;
let deleteId     = null;

/* ─── DOM References ─────────────────────────────────── */

const bookGrid      = document.getElementById('bookGrid');
const emptyState    = document.getElementById('emptyState');
const searchInput   = document.getElementById('searchInput');

const totalCount     = document.getElementById('totalCount');
const readingCount   = document.getElementById('readingCount');
const completedCount = document.getElementById('completedCount');
const wishlistCount  = document.getElementById('wishlistCount');

const modalOverlay  = document.getElementById('modalOverlay');
const modalTitle    = document.getElementById('modalTitle');
const bookForm      = document.getElementById('bookForm');
const bookId        = document.getElementById('bookId');
const bookTitle     = document.getElementById('bookTitle');
const bookAuthor    = document.getElementById('bookAuthor');
const bookGenre     = document.getElementById('bookGenre');
const bookYear      = document.getElementById('bookYear');
const bookStatus    = document.getElementById('bookStatus');
const bookRating    = document.getElementById('bookRating');
const bookNotes     = document.getElementById('bookNotes');
const titleError    = document.getElementById('titleError');
const authorError   = document.getElementById('authorError');
const starButtons   = document.querySelectorAll('.star');

const deleteOverlay   = document.getElementById('deleteOverlay');
const deleteBookTitle = document.getElementById('deleteBookTitle');

/* ─── Render ─────────────────────────────────────────── */

function filteredBooks() {
  return books.filter(b => {
    const matchFilter = activeFilter === 'all' || b.status === activeFilter;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q
      || b.title.toLowerCase().includes(q)
      || b.author.toLowerCase().includes(q)
      || (b.genre || '').toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });
}

function renderStars(rating) {
  return Array.from({ length: 5 }, (_, i) =>
    `<span class="${i < rating ? '' : 'empty'}">★</span>`
  ).join('');
}

function getPalette(index) {
  return COVER_PALETTES[index % COVER_PALETTES.length];
}

// Wrap long text into SVG tspan lines
function svgWrapText(text, maxChars) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxChars) {
      if (current) lines.push(current.trim());
      current = word;
    } else {
      current = (current + ' ' + word).trim();
    }
    if (lines.length >= 3) break; // max 3 lines
  }
  if (current && lines.length < 3) lines.push(current.trim());
  return lines;
}

function buildCoverSVG(book, index) {
  const c = getPalette(index);
  const illus = (GENRE_ILLUSTRATIONS[book.genre] || GENRE_ILLUSTRATIONS[''])(c);

  // Title lines — max 12 chars per line, up to 3 lines
  const titleLines = svgWrapText(book.title, 12);
  const titleY = 108;
  const lineH = 13;
  const titleSVG = titleLines.map((line, i) =>
    `<text x="50%" y="${titleY + i * lineH}" text-anchor="middle"
      font-size="10.5" font-weight="700" fill="${c.text}"
      font-family="'Segoe UI',system-ui,sans-serif">${escHtml(line)}</text>`
  ).join('');

  // Author — truncate to 20 chars
  const authorShort = book.author.length > 20 ? book.author.slice(0, 18) + '…' : book.author;
  const authorY = titleY + titleLines.length * lineH + 6;

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 160" width="100%" height="100%">
      <defs>
        <linearGradient id="bg${index}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c.bg}"/>
          <stop offset="100%" stop-color="${c.spine}"/>
        </linearGradient>
        <linearGradient id="spine${index}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="rgba(0,0,0,0.35)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0)"/>
        </linearGradient>
      </defs>

      <!-- Book background -->
      <rect width="100" height="160" fill="url(#bg${index})"/>

      <!-- Spine shadow on left edge -->
      <rect width="10" height="160" fill="url(#spine${index})"/>

      <!-- Top accent stripe -->
      <rect x="0" y="0" width="100" height="4" fill="${c.accent}" opacity="0.9"/>

      <!-- Illustration area -->
      <g>${illus}</g>

      <!-- Divider line -->
      <line x1="12" y1="100" x2="88" y2="100" stroke="${c.accent}" stroke-width="0.75" opacity="0.5"/>

      <!-- Title -->
      ${titleSVG}

      <!-- Author -->
      <text x="50%" y="${authorY}" text-anchor="middle"
        font-size="8" fill="${c.sub}" font-style="italic"
        font-family="'Segoe UI',system-ui,sans-serif">${escHtml(authorShort)}</text>

      <!-- Bottom accent bar -->
      <rect x="0" y="154" width="100" height="6" fill="${c.accent}" opacity="0.6"/>
    </svg>`;
}

function renderCard(book, index) {
  const card = document.createElement('article');
  card.className = 'book-card';
  card.dataset.id = book.id;
  card.innerHTML = `
    <div class="book-cover-wrap">
      <div class="book-cover-svg">${buildCoverSVG(book, index)}</div>
      <span class="status-badge ${book.status}">${book.status}</span>
    </div>
    <div class="book-body">
      <div class="book-title">${escHtml(book.title)}</div>
      <div class="book-author">${escHtml(book.author)}</div>
      ${book.rating ? `<div class="book-stars">${renderStars(book.rating)}</div>` : ''}
      <div class="book-meta">
        ${book.genre ? `<span>${escHtml(book.genre)}</span>` : ''}
        ${book.year  ? `<span>${book.year}</span>`            : ''}
      </div>
      ${book.notes ? `<div class="book-notes">${escHtml(book.notes)}</div>` : ''}
    </div>
    <div class="book-actions">
      <button class="edit-book" data-id="${book.id}" aria-label="Edit ${escHtml(book.title)}">✏️ Edit</button>
      <button class="delete-book" data-id="${book.id}" aria-label="Remove ${escHtml(book.title)}">🗑️ Remove</button>
    </div>
  `;
  return card;
}

function render() {
  const list = filteredBooks();
  bookGrid.innerHTML = '';
  emptyState.hidden = list.length > 0;

  list.forEach((book, i) => {
    bookGrid.appendChild(renderCard(book, i));
  });

  // Stats (always use full list)
  totalCount.textContent     = books.length;
  readingCount.textContent   = books.filter(b => b.status === 'reading').length;
  completedCount.textContent = books.filter(b => b.status === 'completed').length;
  wishlistCount.textContent  = books.filter(b => b.status === 'wishlist').length;
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ─── Modal helpers ──────────────────────────────────── */

function openAddModal() {
  editingId = null;
  modalTitle.textContent = 'Add Book';
  bookForm.reset();
  bookId.value = '';
  setRating(0);
  clearErrors();
  modalOverlay.hidden = false;
  bookTitle.focus();
}

function openEditModal(id) {
  const book = books.find(b => b.id === id);
  if (!book) return;
  editingId = id;
  modalTitle.textContent = 'Edit Book';
  bookId.value     = book.id;
  bookTitle.value  = book.title;
  bookAuthor.value = book.author;
  bookGenre.value  = book.genre || '';
  bookYear.value   = book.year  || '';
  bookStatus.value = book.status;
  bookNotes.value  = book.notes || '';
  setRating(book.rating || 0);
  clearErrors();
  modalOverlay.hidden = false;
  bookTitle.focus();
}

function closeModal() {
  modalOverlay.hidden = true;
}

function openDeleteModal(id) {
  const book = books.find(b => b.id === id);
  if (!book) return;
  deleteId = id;
  deleteBookTitle.textContent = book.title;
  deleteOverlay.hidden = false;
}

function closeDeleteModal() {
  deleteOverlay.hidden = true;
  deleteId = null;
}

/* ─── Star rating ─────────────────────────────────────── */

function setRating(value) {
  bookRating.value = value;
  starButtons.forEach(s => {
    s.classList.toggle('active', parseInt(s.dataset.value) <= value);
  });
}

starButtons.forEach(star => {
  star.addEventListener('click', () => setRating(parseInt(star.dataset.value)));
  star.addEventListener('mouseenter', () => {
    const v = parseInt(star.dataset.value);
    starButtons.forEach(s => s.classList.toggle('active', parseInt(s.dataset.value) <= v));
  });
});

document.getElementById('starRating').addEventListener('mouseleave', () => {
  setRating(parseInt(bookRating.value));
});

/* ─── Validation ─────────────────────────────────────── */

function clearErrors() {
  titleError.textContent  = '';
  authorError.textContent = '';
}

function validate() {
  clearErrors();
  let valid = true;
  if (!bookTitle.value.trim()) { titleError.textContent  = 'Title is required.';  valid = false; }
  if (!bookAuthor.value.trim()) { authorError.textContent = 'Author is required.'; valid = false; }
  return valid;
}

/* ─── Form submit ─────────────────────────────────────── */

bookForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!validate()) return;

  const data = {
    id:     editingId || uid(),
    title:  bookTitle.value.trim(),
    author: bookAuthor.value.trim(),
    genre:  bookGenre.value,
    year:   bookYear.value ? parseInt(bookYear.value) : null,
    status: bookStatus.value,
    rating: parseInt(bookRating.value) || 0,
    notes:  bookNotes.value.trim(),
  };

  if (editingId) {
    books = books.map(b => b.id === editingId ? data : b);
  } else {
    books.unshift(data);
  }

  saveBooks(books);
  closeModal();
  render();
});

/* ─── Event delegation (cards) ───────────────────────── */

bookGrid.addEventListener('click', e => {
  const editBtn   = e.target.closest('.edit-book');
  const deleteBtn = e.target.closest('.delete-book');
  if (editBtn)   openEditModal(editBtn.dataset.id);
  if (deleteBtn) openDeleteModal(deleteBtn.dataset.id);
});

/* ─── Delete confirm ─────────────────────────────────── */

document.getElementById('confirmDelete').addEventListener('click', () => {
  if (!deleteId) return;
  books = books.filter(b => b.id !== deleteId);
  saveBooks(books);
  closeDeleteModal();
  render();
});

/* ─── Nav filter ─────────────────────────────────────── */

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    render();
  });
});

/* ─── Search ─────────────────────────────────────────── */

searchInput.addEventListener('input', e => {
  searchQuery = e.target.value;
  render();
});

/* ─── Modal close buttons ────────────────────────────── */

document.getElementById('openModal').addEventListener('click', openAddModal);
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('cancelModal').addEventListener('click', closeModal);
document.getElementById('closeDelete').addEventListener('click', closeDeleteModal);
document.getElementById('cancelDelete').addEventListener('click', closeDeleteModal);

// Close on backdrop click
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
deleteOverlay.addEventListener('click', e => { if (e.target === deleteOverlay) closeDeleteModal(); });

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!modalOverlay.hidden) closeModal();
    if (!deleteOverlay.hidden) closeDeleteModal();
  }
});

/* ─── Init ────────────────────────────────────────────── */
render();
