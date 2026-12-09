# FOLIO.STUDIO

Student portfolio maker: React, TypeScript, Vite, Three.js (React Three Fiber) and Motion.

## Run
    npm install
    npm run dev      # local
    npm run build    # output in dist/

## Push to GitHub
Needs Node 20.19+ and Git, signed in to GitHub.

    npm install
    npm run build
    npm run push -- https://github.com/<you>/<repo>.git

- Existing repo: the project goes to a new `redesign` branch. Your `main` is not touched.
  The old `src/` folder is replaced on that branch, and files with the same name (such as `package.json`)
  are overwritten. Check the diff before merging if your backend uses them.
- Empty repo: it goes straight to `main`.
- If git asks who you are: `git config --global user.name "Your Name"` and
  `git config --global user.email "you@example.com"`, then run the push again.

Vercel: import the repo (or let your existing project pick up the branch). Settings come from `vercel.json`.

## Resume generator link
Set `VITE_RESUME_URL` (see `.env.example`) and a "Resume" link appears in the navigation.

## Connect a backend
All saving and loading is in `src/lib/storage.ts`. Replace `loadDraft` and `saveDraft` with API calls
(they will become async, so update their callers in `Builder.tsx` and `Home.tsx`).
Right now drafts stay in the visitor's browser and share links hold the data in the URL (no photo).

## Samples
| Id | Type | Files |
| --- | --- | --- |
| mina | 3D | `src/samples/mina`, built from the design brief |
| orbit, terrain, skyline | 3D | `src/samples/classic` with one `*Scene.tsx` each |
| paper | 2D | `src/samples/classic` |

**Mina's pictures** load from the addresses in the brief (images.higgs.ai, figma.site, motionsites.ai).
If one fails, a local picture is shown instead; if the portrait fails, a 3D character built in code appears.
Make sure you are allowed to use those pictures before publishing.

Uploaded pictures stay in the browser and are left out of share links until a backend stores them.

## Add another sample
1. Build it in `src/samples/<id>/`.
2. Add an entry in `src/templates/registry.ts` (and its id to the type there) and return it from `PortfolioView.tsx`.
3. Add homepage cards in `src/lib/cards.ts` with 768x960 screenshots in `public/thumbs/`.
