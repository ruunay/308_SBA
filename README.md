# Dog Gallery Explorer — SBA 308A

Single-page app exploring the Dog API. Features: breed dropdown, paginated gallery, image modal, and "favorite" POST demo (sent to JSONPlaceholder).

Quick start
1. Open a terminal in the project folder containing `index.html` (folder: `sba/dog-gallery`).
2. Start a static server (recommended) and open http://localhost:8000 in a modern browser.

Python 3:
```bash
python -m http.server 8000
```

npx http-server:
```bash
npx http-server -p 8000
```

No build step is required; the app uses native ES modules (`type="module"`).

Features
- Breed selection: loads available breeds from the Dog API.
- Paginated gallery: client-side pagination of images (page size 12).
- Image modal: larger preview with a "Favorite" action.
- Favorite demo: POST to JSONPlaceholder (and persisted locally to `localStorage`).
- Loading indicators and graceful error messages.

Tech / Implementation
- `src/api.js` — fetch wrappers for Dog API and POST demo.
- `src/state.js` — application state and request-token logic to avoid race conditions.
- `src/ui.js` — DOM rendering and small UI helpers (loading spinner, modal controls).
- `src/main.js` — bootstraps the app, binds events, coordinates async flows.

Rubric mapping
- External API: uses `fetch` to call Dog API endpoints (`/breeds/list/all`, `/breed/{breed}/images`).
- Async handling: all network calls use `async/await` with `try/catch`.
- Event-loop correctness: request-token pattern prevents out-of-order renders when users change breeds rapidly.
- User interactions: dropdown, pagination, gallery, modal, favorite POST.
- Modules: four ES modules demonstrate proper imports/exports.

Testing checklist for grader
- Load app and confirm breeds populate.
- Select a breed and ensure images render.
- Rapidly switch breeds — images should not flash from previous selection.
- Use Prev/Next to navigate pages.
- Open an image and click Favorite — `#favStatus` should show saved response id and `localStorage` should contain the favorite.

Notes for grading
- JSONPlaceholder is used to demonstrate a POST (it does not persist data). Local persistence is implemented via `localStorage` for demo purposes.

Further improvements (if time allows)
- Add an on-screen favorites viewer with delete/export.
- Use The Cat API or a server-backed favorites endpoint for real persistence and user accounts.

See `REFLECTION.md` for the reflection answers submitted with this SBA.

