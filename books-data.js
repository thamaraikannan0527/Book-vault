/* =========================================================================
   BOOKS-DATA.JS
   -------------------------------------------------------------------------
   This is the ONLY file you need to touch to add new PDFs to your library.

   HOW TO ADD A NEW BOOK
   1. Drop your PDF file into:      library/pdfs/
   2. Drop your cover image into:   library/covers/   (jpg/png/webp, any size
      close to 2:3 portrait works best, e.g. 500x750)
   3. Copy one of the objects below and edit its fields.
   4. Save the file — no build step, just refresh the page.

   If a cover image is missing or fails to load, the app automatically draws
   a nice gradient placeholder with the book's initials, so you can add the
   PDF first and the artwork later.

   FIELDS
   id          - unique slug, no spaces (used internally, e.g. as a key)
   title       - shown on the card and in the reader
   author      - shown under the title
   category    - must match one of the CATEGORIES below (case-sensitive)
   cover       - path to the cover image, relative to index.html
   pdf         - path to the PDF file, relative to index.html
   description - one or two sentences, shown in the hero / detail view
   year        - publication year (optional, shown as a small tag)
   featured    - true/false — featured books can appear in the hero banner
   ========================================================================= */

// The row order on the homepage follows this list.
// Add or rename categories freely — book "category" fields must match.
const CATEGORIES = [
  "Manga",
];

const BOOKS = [
  { id: "vagabond-v01", title: "Vagabond Vol. 01", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v01.webp", pdf: "library/pdfs/Vagabond v01.pdf" },
  { id: "vagabond-v02", title: "Vagabond Vol. 02", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v02.webp", pdf: "library/pdfs/Vagabond v02.pdf" },
  { id: "vagabond-v03", title: "Vagabond Vol. 03", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v03.webp", pdf: "library/pdfs/Vagabond v03.pdf" },
  { id: "vagabond-v04", title: "Vagabond Vol. 04", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v04.webp", pdf: "library/pdfs/Vagabond v04.pdf" },
  { id: "vagabond-v05", title: "Vagabond Vol. 05", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v05.webp", pdf: "library/pdfs/Vagabond v05.pdf" },
  { id: "vagabond-v06", title: "Vagabond Vol. 06", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v06.webp", pdf: "library/pdfs/Vagabond v06.pdf" },
  { id: "vagabond-v07", title: "Vagabond Vol. 07", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v07.webp", pdf: "library/pdfs/Vagabond v07.pdf" },
  { id: "vagabond-v08", title: "Vagabond Vol. 08", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v08.webp", pdf: "library/pdfs/Vagabond v08.pdf" },
  { id: "vagabond-v09", title: "Vagabond Vol. 09", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v09.webp", pdf: "library/pdfs/Vagabond v09.pdf" },
  { id: "vagabond-v10", title: "Vagabond Vol. 10", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v10.webp", pdf: "library/pdfs/Vagabond v10.pdf" },
  { id: "vagabond-v11", title: "Vagabond Vol. 11", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v11.webp", pdf: "library/pdfs/Vagabond v11.pdf" },
  { id: "vagabond-v12", title: "Vagabond Vol. 12", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v12.webp", pdf: "library/pdfs/Vagabond v12.pdf" },
  { id: "vagabond-v13", title: "Vagabond Vol. 13", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v13.webp", pdf: "library/pdfs/Vagabond v13.pdf" },
  { id: "vagabond-v14", title: "Vagabond Vol. 14", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v14.webp", pdf: "library/pdfs/Vagabond v14.pdf" },
  { id: "vagabond-v15", title: "Vagabond Vol. 15", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v15.webp", pdf: "library/pdfs/Vagabond v15.pdf" },
  { id: "vagabond-v16", title: "Vagabond Vol. 16", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v16.webp", pdf: "library/pdfs/Vagabond v16.pdf" },
  { id: "vagabond-v17", title: "Vagabond Vol. 17", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v17.webp", pdf: "library/pdfs/Vagabond v17.pdf" },
  { id: "vagabond-v18", title: "Vagabond Vol. 18", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v18.webp", pdf: "library/pdfs/Vagabond v18.pdf" },
  { id: "vagabond-v19", title: "Vagabond Vol. 19", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v19.webp", pdf: "library/pdfs/Vagabond v19.pdf" },
  { id: "vagabond-v20", title: "Vagabond Vol. 20", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v20.webp", pdf: "library/pdfs/Vagabond v20.pdf" },
  { id: "vagabond-v21", title: "Vagabond Vol. 21", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v21.webp", pdf: "library/pdfs/Vagabond v21.pdf" },
  { id: "vagabond-v22", title: "Vagabond Vol. 22", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v22.webp", pdf: "library/pdfs/Vagabond v22.pdf" },
  { id: "vagabond-v23", title: "Vagabond Vol. 23", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v23.webp", pdf: "library/pdfs/Vagabond v23.pdf" },
  { id: "vagabond-v24", title: "Vagabond Vol. 24", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v24.webp", pdf: "library/pdfs/Vagabond v24.pdf" },
  { id: "vagabond-v25", title: "Vagabond Vol. 25", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v25.webp", pdf: "library/pdfs/Vagabond v25.pdf" },
  { id: "vagabond-v26", title: "Vagabond Vol. 26", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v26.webp", pdf: "library/pdfs/Vagabond v26.pdf" },
  { id: "vagabond-v27", title: "Vagabond Vol. 27", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v27.webp", pdf: "library/pdfs/Vagabond v27.pdf" },
  { id: "vagabond-v28", title: "Vagabond Vol. 28", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v28.webp", pdf: "library/pdfs/Vagabond v28.pdf" },
  { id: "vagabond-v29", title: "Vagabond Vol. 29", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v29.webp", pdf: "library/pdfs/Vagabond v29.pdf" },
  { id: "vagabond-v30", title: "Vagabond Vol. 30", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v30.webp", pdf: "library/pdfs/Vagabond v30.pdf" },
  { id: "vagabond-v31", title: "Vagabond Vol. 31", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v31.webp", pdf: "library/pdfs/Vagabond v31.pdf" },
  { id: "vagabond-v32", title: "Vagabond Vol. 32", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v32.webp", pdf: "library/pdfs/Vagabond v32.pdf" },
  { id: "vagabond-v33", title: "Vagabond Vol. 33", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v33.webp", pdf: "library/pdfs/Vagabond v33.pdf" },
  { id: "vagabond-v34", title: "Vagabond Vol. 34", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v34.webp", pdf: "library/pdfs/Vagabond v34.pdf" },
  { id: "vagabond-v35", title: "Vagabond Vol. 35", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v35.webp", pdf: "library/pdfs/Vagabond v35.pdf" },
  { id: "vagabond-v36", title: "Vagabond Vol. 36", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v36.webp", pdf: "library/pdfs/Vagabond v36.pdf" },
  { id: "vagabond-v37", title: "Vagabond Vol. 37", author: "Takehiko Inoue", category: "Manga", description: "Vagabond manga volume", year: 1998, featured: false, cover: "library/covers/Vagabond v37.webp", pdf: "library/pdfs/Vagabond v37.pdf" },
];``