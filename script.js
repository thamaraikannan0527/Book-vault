/* =========================================================================
   SCRIPT.JS — Stacks PDF Library
   -------------------------------------------------------------------------
   Everything here reads from BOOKS / CATEGORIES (js/books-data.js) and
   renders the page. No build tools, no frameworks — just DOM APIs.

   Sections in this file:
   1. Small helpers (placeholder covers, element creation)
   2. Header: category nav + scroll shadow
   3. Hero banner
   4. Shelves (rows of book cards)
   5. Search
   6. Detail modal + PDF reader modal
   7. Init
   ========================================================================= */

/* -------------------------------------------------------------------------
   1. HELPERS
   ------------------------------------------------------------------------- */

// A small palette used to generate gradient placeholder covers so the app
// still looks good before you've added real cover images.
const PLACEHOLDER_GRADIENTS = [
  ["#3a2f1f", "#e3ac57"],
  ["#1f2f3a", "#4fd1c0"],
  ["#3a1f2f", "#e35785"],
  ["#1f3a2b", "#8fd15c"],
  ["#2a1f3a", "#a878e3"],
  ["#3a331f", "#e3c957"],
];

function gradientFor(id) {
  // Pick a deterministic gradient based on the book id so the same book
  // always gets the same placeholder color.
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  return PLACEHOLDER_GRADIENTS[hash % PLACEHOLDER_GRADIENTS.length];
}

function initials(title) {
  return title
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

// Builds a cover <div> or <img>. If the real cover image fails to load,
// swap it for a gradient placeholder showing the book's initials.
function buildCoverEl(book) {
  const frame = document.createElement("div");
  frame.className = "book-cover-frame";

  const img = document.createElement("img");
  img.src = book.cover;
  img.alt = `Cover of ${book.title}`;
  img.loading = "lazy";

  img.onerror = () => {
    img.remove();
    const [c1, c2] = gradientFor(book.id);
    const placeholder = document.createElement("div");
    placeholder.className = "cover-placeholder";
    placeholder.style.background = `linear-gradient(155deg, ${c1}, ${c2})`;
    placeholder.textContent = book.title;
    frame.appendChild(placeholder);
  };

  frame.appendChild(img);
  return frame;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* -------------------------------------------------------------------------
   2. HEADER: category nav + scroll shadow
   ------------------------------------------------------------------------- */

function renderCategoryNav() {
  const nav = document.getElementById("categoryNav");
  nav.innerHTML = "";

  const allBtn = el("button", "active", "Home");
  allBtn.dataset.category = "__all__";
  nav.appendChild(allBtn);

  CATEGORIES.forEach((cat) => {
    const btn = el("button", "", cat);
    btn.dataset.category = cat;
    nav.appendChild(btn);
  });

  nav.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    nav.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    if (btn.dataset.category === "__all__") {
      document.getElementById("mainContent").hidden = false;
      hideSearchResults();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(`shelf-${slugify(btn.dataset.category)}`);
    if (target) {
      hideSearchResults();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function initHeaderScrollShadow() {
  const header = document.getElementById("siteHeader");
  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    },
    { passive: true }
  );
}

/* -------------------------------------------------------------------------
   3. HERO BANNER
   ------------------------------------------------------------------------- */

function renderHero() {
  const featured = BOOKS.filter((b) => b.featured);
  const pick = featured.length
    ? featured[Math.floor(Math.random() * featured.length)]
    : BOOKS[0];

  if (!pick) return;

  const backdrop = document.getElementById("heroBackdrop");
  backdrop.style.backgroundImage = `url("${pick.cover}")`;

  // If the hero image fails, fall back to a plain gradient backdrop.
  const testImg = new Image();
  testImg.onerror = () => {
    const [c1, c2] = gradientFor(pick.id);
    backdrop.style.backgroundImage = `linear-gradient(155deg, ${c1}, ${c2})`;
  };
  testImg.src = pick.cover;

  document.getElementById("heroCategory").textContent = `Featured · ${pick.category}`;
  document.getElementById("heroTitle").textContent = pick.title;
  document.getElementById("heroDesc").textContent = pick.description;

  document.getElementById("heroReadBtn").onclick = () => openReader(pick);
  document.getElementById("heroInfoBtn").onclick = () => openDetail(pick);
}

/* -------------------------------------------------------------------------
   4. SHELVES (rows of book cards)
   ------------------------------------------------------------------------- */

function buildBookCard(book) {
  const card = el("div", "book-card");
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Open ${book.title}`);

  const frame = buildCoverEl(book);

  const badge = el("div", "play-badge");
  badge.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" fill="rgba(10,12,16,0.55)" stroke="rgba(255,255,255,0.6)"/><path d="M10 8l6 4-6 4V8z" fill="#f4f0e6"/></svg>';
  frame.appendChild(badge);

  const meta = el("div", "book-card-meta");
  meta.appendChild(el("p", "book-card-title", book.title));
  meta.appendChild(el("p", "book-card-author", book.author));

  card.appendChild(frame);
  card.appendChild(meta);

  card.addEventListener("click", () => openDetail(book));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openDetail(book);
    }
  });

  return card;
}

function renderShelves() {
  const container = document.getElementById("shelves");
  container.innerHTML = "";

  CATEGORIES.forEach((cat) => {
    const books = BOOKS.filter((b) => b.category === cat);
    if (!books.length) return;

    const shelf = el("section", "shelf");
    shelf.id = `shelf-${slugify(cat)}`;

    const header = el("div", "shelf-header");
    header.appendChild(el("h2", "shelf-title", cat));
    header.appendChild(el("span", "shelf-count", `${books.length} book${books.length > 1 ? "s" : ""}`));

    const track = el("div", "shelf-track");
    books.forEach((book) => track.appendChild(buildBookCard(book)));

    shelf.appendChild(header);
    shelf.appendChild(track);
    container.appendChild(shelf);
  });

  observeShelves();
}

// Fade/slide each shelf in as it scrolls into view.
function observeShelves() {
  const shelves = document.querySelectorAll(".shelf");
  if (!("IntersectionObserver" in window)) {
    shelves.forEach((s) => s.classList.add("in-view"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  shelves.forEach((s) => io.observe(s));
}

/* -------------------------------------------------------------------------
   5. SEARCH
   ------------------------------------------------------------------------- */

function initSearch() {
  const input = document.getElementById("searchInput");
  let debounceTimer;

  input.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => runSearch(input.value.trim()), 120);
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      input.value = "";
      hideSearchResults();
      input.blur();
    }
  });
}

function runSearch(query) {
  const main = document.getElementById("mainContent");
  const resultsSection = document.getElementById("searchResults");
  const grid = document.getElementById("searchResultsGrid");
  const label = document.getElementById("searchResultsLabel");

  if (!query) {
    hideSearchResults();
    return;
  }

  const q = query.toLowerCase();
  const matches = BOOKS.filter(
    (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
  );

  main.hidden = true;
  resultsSection.hidden = false;

  label.innerHTML = matches.length
    ? `${matches.length} result${matches.length > 1 ? "s" : ""} for "<strong>${escapeHtml(query)}</strong>"`
    : `No results for "<strong>${escapeHtml(query)}</strong>"`;

  grid.innerHTML = "";
  if (!matches.length) {
    grid.appendChild(el("p", "no-results", "Try a different title or author."));
    return;
  }
  matches.forEach((book) => grid.appendChild(buildBookCard(book)));
}

function hideSearchResults() {
  document.getElementById("mainContent").hidden = false;
  document.getElementById("searchResults").hidden = true;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* -------------------------------------------------------------------------
   6. DETAIL MODAL + PDF READER MODAL
   ------------------------------------------------------------------------- */

let lastFocusedEl = null;

function openDetail(book) {
  lastFocusedEl = document.activeElement;

  const overlay = document.getElementById("detailOverlay");
  const coverImg = document.getElementById("detailCoverImg");

  coverImg.src = book.cover;
  coverImg.alt = `Cover of ${book.title}`;
  coverImg.onerror = () => {
    const [c1, c2] = gradientFor(book.id);
    coverImg.style.background = `linear-gradient(155deg, ${c1}, ${c2})`;
    coverImg.removeAttribute("src");
  };

  document.getElementById("detailCategory").textContent = book.category;
  document.getElementById("detailTitle").textContent = book.title;
  document.getElementById("detailMeta").textContent = `${book.author}${book.year ? " · " + book.year : ""}`;
  document.getElementById("detailDesc").textContent = book.description;

  document.getElementById("detailReadBtn").onclick = () => {
    closeDetail();
    openReader(book);
  };
  document.getElementById("detailNewTabBtn").href = book.pdf;

  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("detailClose").focus();
}

function closeDetail() {
  document.getElementById("detailOverlay").hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedEl) lastFocusedEl.focus();
}

function openReader(book) {
  lastFocusedEl = document.activeElement;

  const overlay = document.getElementById("readerOverlay");
  document.getElementById("readerTitle").textContent = book.title;
  document.getElementById("readerNewTabBtn").href = book.pdf;
  // #toolbar=1 keeps the browser's native PDF controls (zoom, page nav, download)
  document.getElementById("readerFrame").src = `${book.pdf}#toolbar=1`;

  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("readerClose").focus();
}

function closeReader() {
  document.getElementById("readerOverlay").hidden = true;
  document.getElementById("readerFrame").src = ""; // stop playback / free memory
  document.body.style.overflow = "";
  if (lastFocusedEl) lastFocusedEl.focus();
}

function initModals() {
  document.getElementById("detailClose").addEventListener("click", closeDetail);
  document.getElementById("readerClose").addEventListener("click", closeReader);

  document.getElementById("detailOverlay").addEventListener("click", (e) => {
    if (e.target.id === "detailOverlay") closeDetail();
  });
  document.getElementById("readerOverlay").addEventListener("click", (e) => {
    if (e.target.id === "readerOverlay") closeReader();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!document.getElementById("readerOverlay").hidden) closeReader();
    else if (!document.getElementById("detailOverlay").hidden) closeDetail();
  });
}

/* -------------------------------------------------------------------------
   7. INIT
   ------------------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  renderCategoryNav();
  initHeaderScrollShadow();
  renderHero();
  renderShelves();
  initSearch();
  initModals();
});
