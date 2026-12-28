# Odunayo is 20

The digital edition of the printed magazine. A private, static site (React, Vite, TypeScript, Tailwind, Motion, Lucide).

## Run it

```
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build into dist/
```

Deploy on Vercel by importing the folder or repo. It is detected as Vite with no settings to change.
`vercel.json` adds a `noindex` header. `index.html` has `noindex` meta tags and `public/robots.txt` blocks crawlers. There are no analytics.

## Where things go

| What | Where |
| --- | --- |
| All text, names, captions, file paths and links | `src/content.ts` |
| Friends' written messages (shown exactly as written) | `src/messages.ts` |
| Photos (WebP) | `public/photos/` |
| Friends' photos for the messages section | `public/photos/friends/` |
| Videos (MP4, H.264) | `public/videos/` |
| Voice notes (M4A or MP3) | `public/voices/` |

Missing files show a labelled placeholder block, so gaps are easy to spot. A friend in `messages.ts` with no photo (or a missing photo file) gets the text-only layout.

## Media tips for a fast phone experience

- Photos: WebP, about 1600px on the long edge, quality around 80. Aim for under 300 KB each. https://squoosh.app works well.
- Videos: MP4 (H.264 + AAC), 720p or 1080p. Your main video should ideally stay under about 40 MB.
- Voice notes: M4A (AAC) or MP3. Both play in iPhone Safari and Android Chrome. OGG/OPUS does not play reliably on older iPhones.
- If you use different file names or formats, change the paths in `src/content.ts`.

## Behaviour notes

- Passcode is set in `content.passcode.code` (default `3112`). It is a playful gate, not real security: anyone with the link and some patience can get in.
- Progress is saved in the browser (localStorage), so her passcode, video, voice notes and skip choice are remembered on the same phone. If storage is blocked, the site still works for that visit.
- The final surprise unlocks after she plays your video and at least one voice note. A voice note in the friends' messages section also counts. "Skip to the surprise" is always available.
- To reset progress while testing, clear site data in the browser, or run `localStorage.clear()` in the console.
