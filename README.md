# Shiyab · Portfolio V5

A React and Vite portfolio with seven interactive chapters. The 3D stage and project film share a Three.js renderer. The archive opens independently at `#certifications`. The working tree is based on main at `fc8ff33a`, compared against the supplied `03098fa` archive.

## Run locally

Use a current Node.js version compatible with Vite 6. The packaged project was checked with Node 24 and npm 11. Unzip, open a terminal in the folder containing package.json, then run

```sh
npm ci
npm run dev
```

Open the localhost address printed by Vite. Use this mode for the local API middleware. To check the production client, run

```sh
npm run build
npm run preview
```

The preview server serves the compiled front end. It does not run Vercel serverless functions. The static site and assistant also work without credentials using local answers and email drafts.

To create a standalone demo with all portraits and the résumé embedded, run `node offline.mjs`. It writes `Shiyab-V5.html` one directory above the source folder. Open this file directly in a modern browser. It uses the local assistant and email fallback. Its external links still need a connection.

## Service configuration

The uploaded environment settings, Git history, local dependencies and build output are excluded. For a connected instance, keep the existing Vercel project settings or copy `.env.example` to an untracked `.env.local` and supply your own matching values. Restart Vite after changes.

- The serverless `api/chat.js` route reads `GEMINI_API_KEY` on the server only. Never prefix this key with VITE. The client falls back to a local professional knowledge base when the route is unavailable. Credential lists use exact local records.
- The Firebase web client reads the six VITE_FIREBASE values in the template. The contact service validates entries, writes to the contacts collection and applies a cooldown. Keep the corresponding Firestore rules in place. Without configuration, the form offers an email draft and does not mark it as sent.
- The included Vercel configuration keeps the API route separate from the Vite SPA. No deployment or external writes were performed.

## Navigation and content editing

Scroll, use the bottom timeline, use arrow keys or open the menu. Ctrl+K, Cmd+K or / opens commands outside text fields. Escape closes the active dialog. Use the menu for motion settings and the header for theme, résumé and recruiter actions. Append `?flat` before a hash to explicitly try the fallback.

- `src/data/publicData.js` contains the public biography, contacts, jobs, education, awards, projects, testimonial, benchmark and recruiter technologies. `src/data/portfolioData.js` resolves image keys for Vite. The server imports the text-only module.
- `src/data/credentials.js` contains 19 records. Keep slugs unique and permanent. Preserve IDs as strings. Only add a verification link after obtaining it from the issuer. Issuer colors and initials are in `src/components/Archive.jsx`. The curved plates use CSS perspective and physical side faces to avoid a second WebGL context.
- `src/data/skillCatalog.js` contains the 44 individual skills used by the rotating toolkit and assistant.
- `public/shiyab` contains the original 61 turn frames and 16 poses. The player keeps a bounded decoded window. Scroll, drag the strip or focus it and use arrows, Home and End. The WebGL hero uses a portrait relief and registered points. It is not a full head scan.
- `src/experience` contains the shared clock and controls, stage, mesh constructors, film shaders and type artwork. The cups are symbolic. Original event photographs are available under Award Documents and Event gallery.
- `src/components/common/DataEngineeringWidget.jsx` simulates six illustrative readings. The timing bars show the supplied historical numbers, separate from the browser animation.
- `src/services/aiSystemPrompt.js` and `src/data/chatbotKnowledge.js` provide server and local assistant context. Keep all content safe for public use.
- `public/resume` contains the supplied PDF. It uses “Data Engineering Intern”. The site uses “Trainee (QA / Software Testing)” and describes the data engineering work separately. Confirm the intended wording before making a public release.

## QA

The screenshot sets are in `qa/before` and `qa/after`. The baseline is the earlier 3D implementation, not the older two-dimensional design. See `qa/REVIEW.md` for scope and measurement limitations.

Run `node --experimental-vm-modules qa/services.mjs` to check the dataset, API handler and contact service with mocked external calls. For browser tests install Python Playwright and its Chromium runtime. Start the local production preview in one terminal. In a second terminal, set the SITE environment variable to its localhost root with trailing slash, then run

```sh
python qa/acceptance.py
python qa/motion.py
```

Set CHROME only to override the Playwright browser executable. The browser tests are designed for this local copy with the template environment empty. They do not submit real contact messages.
