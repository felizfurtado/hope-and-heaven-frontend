# Hope & Heaven — Frontend

Christian faith web app (hopeandheaven.com). People choose how they feel and receive Bible verses, a reflection, a saint, a song and a prayer. Tone: warm, gentle, Christ-centred. Built gradually: prefer small, safe changes over rewrites.

## Stack
- React 19 + Vite + Tailwind CSS v4. Served under `/app/` (Vite `base: "/app/"`).
- No router: `src/App.jsx` switches screens with a `currentPage` state and `onNavigate(page)`.
- Auth: Google sign-in → backend returns JWT `access` + `refresh`, stored in localStorage (`access`, `refresh`, `user`).
- API: `src/services/api.js`
  - `apiUrl(path)` builds the URL from `VITE_API_BASE_URL` (default `http://127.0.0.1:8000/api`).
  - `apiFetch(path, options)` adds the Bearer token and refreshes it on 401. **Always use `apiFetch` for logged-in calls**, never plain `fetch` with a manual token.
- Icons: Font Awesome via CDN in `index.html`. Fonts: Playfair Display (headings), DM Sans (body).

## Screens (src/pages)
| Page | Purpose | Data |
|---|---|---|
| HomePage | Greeting, hero banner, emotion picker, verse of the day, quick actions, "Saved · N" pill | `bible/random-verse/`, `saved-verses/`, `feelings/` |
| ExplorePage | All emotions | `feelings/` |
| SubtopicPage | Situations for an emotion | local `src/data/emotionData.json` |
| QuestionsPage | Pick the question that fits | local `src/data/emotionData.json` |
| BibleVersePage | "Reflection": verses, reflection, journal, saint, hymn, prayer | **hardcoded, same for every question (needs backend)** |
| SavedPage | Saved verses | `saved-verses/` GET/DELETE |
| NotificationsPage | Notifications | mock data |
| CommunityPage | Community spaces | static ("Coming soon") |
| ProfilePage | Profile + sign out | local user |

Main tabs (bottom nav): Home, Explore, Community, Profile. Inner pages (with back button): Subtopic, Questions, Reflection, Saved, Notifications.

## Layout rules (important)
- **Phones (< 600px) are the real design. Do not change the mobile look unless asked.**
- From 600px up, the same phone design is shown as a centred 430px column with rounded corners on a plain background, and the bottom nav sits inside the column. All of this lives in one block at the end of `src/index.css`, inside `@media (min-width: 600px)`, and only targets `hh-*` hook classes.
- `hh-*` classes in JSX (`hh-page`, `hh-nav`, `hh-list`, etc.) are layout hooks for that CSS. Keep them when editing pages.
- Every page root has `hh-page`; inner pages use `InnerPageHeader` (back button + centred logo); main tabs use `Header`.
- New pages must follow the same pattern: root `<main className="hh-page ... max-w-[430px] ...">`, `BottomNav` with the right `activePage`, and `pb-[112px]` so content clears the nav.

## Recent changes
- Larger screens: centred app column (no sidebar, no side panels).
- Saved page: now uses `InnerPageHeader` (back button) and highlights Home in the nav.
- Notifications: filter chips stay on one row; matching background glow added to Notifications and Reflection.
- Home "Saved" counter refreshes when a verse is saved or removed (`VerseCard` calls `onSavedChange`, Home refetches with `apiFetch`).

## Known issues / next steps
1. **Critical:** Reflection page is hardcoded. Needs a backend endpoint (emotion + situation + question → verses, reflection, saint, song, prayer) and the page wired to it.
2. Situations and questions come from `emotionData.json` and are matched to API feelings **by name**. Move them to the backend.
3. Paid AI chat: `src/components/home/AiAssistant.jsx` exists but is not used anywhere.
4. Home quick actions point to `prayer` and `bible` pages that don't exist (they fall back to Home).
5. Nothing listens for the `auth:expired` event that `apiFetch` fires; the UI stays "logged in" after tokens are cleared.
6. Saint image on the Reflection page is hotlinked from Unsplash; move it into `public/`.
7. ESLint has 6 existing errors (none from recent changes).

## Landing page
- `landing/index.html` is a static marketing page (not part of the React app). All CTAs go to `/app/login`.
- It uses image slots: put images in `landing/images/` with the names listed in `landing/images/README.txt`. Missing images show a labelled placeholder.

## Commands
```bash
npm install
npm run dev      # http://localhost:5173/app/
npm run build
npx eslint src
```
