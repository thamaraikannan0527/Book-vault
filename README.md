# Stacks — a Netflix-style PDF library

A dark, glassmorphic personal library for your PDF books. Pure HTML, CSS and
vanilla JavaScript — no frameworks, no build step, no backend. Works on
GitHub Pages out of the box.

## Folder structure

```
index.html
css/
  style.css
js/
  script.js          ← rendering logic, search, modals
  books-data.js       ← ⭐ THE ONLY FILE YOU EDIT TO ADD BOOKS
library/
  pdfs/                ← put your .pdf files here
  covers/              ← put your cover images here (jpg/png/webp)
```

## Adding a new book (3 steps)

1. Copy your PDF into `library/pdfs/` and your cover image into
   `library/covers/`.
2. Open `js/books-data.js` and copy one of the existing objects in the
   `BOOKS` array. Update `title`, `author`, `category`, `cover`, `pdf`,
   `description`, `year`, and `featured`.
3. Save and refresh — that's it, no build step.

If you forget the cover image (or the path is wrong), the app automatically
draws a nice gradient placeholder with the book's initials, so nothing ever
looks broken.

Categories shown in the header/rows come from the `CATEGORIES` array at the
top of `books-data.js` — add, remove, or reorder freely as long as each
book's `category` field matches one exactly.

## Running locally

Because the reader loads PDFs via `fetch`-like `<iframe>` requests, open the
site through a local server rather than double-clicking `index.html`
(browsers block local file loading for security). Any of these work:

```bash
# Python
python3 -m http.server 8000

# Node (if you have it)
npx serve .
```

Then visit `http://localhost:8000`.

## Deploying to GitHub Pages

1. Create a new GitHub repository and push this whole folder to it.
2. In the repo, go to **Settings → Pages**.
3. Under **Source**, choose the `main` branch and `/ (root)` folder, then
   save.
4. GitHub gives you a URL like `https://your-username.github.io/repo-name/`
   within a minute or two.

That's the whole deployment — no build pipeline required.

## How the pieces fit together

- **`index.html`** is the page skeleton: header, hero, an empty `<div id="shelves">`
  that JavaScript fills in, and two `<div>` modals (book detail, PDF reader).
- **`css/style.css`** holds the design tokens at the top (`:root { --bg: ...; }`)
  — change a handful of variables to re-theme colors, type, and radii
  everywhere at once.
- **`js/books-data.js`** is your data file — just objects and arrays.
- **`js/script.js`** reads that data and builds the DOM: category nav, hero,
  shelves of book cards, live search, and the two modals. Every function has
  a comment explaining what it does.

## Notes on the PDF reader

Clicking a book opens a detail panel with a **Read now** button, which opens
the PDF inside an `<iframe>` using the browser's own built-in PDF viewer
(Chrome, Edge, and Firefox all support this natively — no library needed).
There's always an **Open in new tab** link too, in case a visitor's browser
doesn't render PDFs inline (some mobile browsers download instead).
