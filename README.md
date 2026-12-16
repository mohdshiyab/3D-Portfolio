# Shiyab — interactive portfolio

A React and Three.js portfolio for Mohammad Shiyabuddeen. The project runs from the directory containing package.json. The seven positions on the bottom timeline are Home, About, Engineering, Work, Experience, Awards and Contact.

## Run locally

Use Node 22 or 24 and npm. This package was built with Node 24.24.0. In the extracted folder, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/). Use the local server so that module imports, image URLs and the chat endpoint resolve.

For a production check run

```sh
npm run build
npm run preview
```

Vite writes static files to dist. Preview serves the client only. The local dev server includes the chat API middleware. Production uses the Vercel function in api/chat.js. Keep the project root, the API directory and vercel.json together when connecting this code to an existing Vercel project. The build leaves your current deployment untouched.

## Keep the integrations connected

Restore your existing private .env.local in the project root, or copy .env.example to .env.local and fill in your values. Restart the dev server after a change.

- GEMINI_API_KEY belongs on the server. Do not add a VITE_ prefix. The assistant sends requests to /api/chat and uses the local portfolio knowledge base if the service is unreachable. The handler allows the supplied Vercel domain and localhost development origins. Update the allowed origins if you change the domain.
- Use the six VITE_FIREBASE_ variables listed in .env.example for your existing Firebase web app. Rebuild after changing them. The form writes to the contacts collection when configured. The included firestore.rules describes the expected access and validation. Keep your own project settings and review those rules before deploying them.
- Without Firebase, the form opens an email draft. The visitor finishes sending it from the email app. The direct email, résumé and social links work independently.
- Keep local environment files out of version control. This archive excludes credentials and dependency folders.

## Explore

| Where | Interaction |
| --- | --- |
| Home | Move the pointer left or right to turn the portrait and shift the camera. Scroll, tap the timeline or open the menu to navigate. |
| About | Wheel down or swipe up to turn. Reverse to return. Drag the bottom strip or tap a thumbnail to select a project. Stop to hold the pose. Open the title to see its case study. |
| About with a keyboard | Focus the thumbnail strip. Use arrows for one frame, Home for 01 and End for 61. Enter opens the active project. |
| Work | Drag horizontally and release for momentum. The vertical wheel advances through the nine covers. Choose a number or use left and right arrows. Click the central artwork or View project. Escape or browser Back closes a case study. |
| Engineering | Select one of five layers and run the ETL example with fictional data. |
| Experience and Awards | Select a date, open a document, or zoom the award photo. |
| Anywhere | Use the bottom chapter control, the header, Page Up and Page Down, or the menu. Search opens with / or Control/Command + K. Recruiter view gives a readable text summary. |

Open the menu to turn motion off. The site also respects the system motion preference. Append ?flat to the local address to preview image-based fallbacks. Portrait phones stack the About layout with a horizontal thumbnail strip. Narrow landscape screens retain the split.

## Implementation

| Location | Purpose |
| --- | --- |
| src/data/portfolioData.js | Personal details, projects, employment, education, links and achievements from the original portfolio |
| src/App.jsx and src/exhibition.css | Header, timeline, chapters, project details and responsive layout |
| src/experience/control.js | Shared chapter state, wheel and pointer handling, progress damping, velocity, frame loop and keyboard actions |
| src/experience/World.js | Persistent WebGL renderer, dot transition, intermediate targets, resizing, measured quality adjustments and context recovery |
| src/experience/stage.js, glyphs.js and surface.js | Perspective grid, physical plinth, extruded letter meshes, lighting, depth relief, registered portrait points and materials |
| src/ShiyabTurn.jsx and public/shiyab | Adaptation of the supplied scroll component. All 61 sequence files and 16 separate poses are included. The player decodes a moving window of frames and holds the last decoded frame while the next arrives. |
| src/experience/film.js and editions.js | Adjacent subdivided surfaces, optical shader, original project-specific lettering, thumbnail strip and case-study expansion |
| src/experience/objects.js | Procedural models of a workstation, campus, database equipment and award display |
| src/components and src/services | Chatbot, menu, case studies, recruiter information, ETL example, Firebase contact flow and AI client |

One progress value from 0 to 1 drives the portrait frame, thumbnail position and About project title. The supplied poses cover a forward view through a right profile. The stage uses 16 poses with an estimated depth field and a mirrored left turn. The physical plinth and glyphs are real geometry. The portrait is a photographic relief with limited parallax. Its source has no unseen rear view. The gallery uses the nine existing project images. The small index, photo relief and individual covers have independent text or image fallbacks.

The controller pauses the scene behind open dialogs and hidden tabs. It limits device pixel ratio, precompiles the film and transition shaders during startup, and reduces render resolution, samples and shadow work on slower frames. The About canvas is always 620 by 620 pixels. The frame cache is separate from WebGL quality settings.

## Checks and assets

The optional browser checks use Python, Playwright and Chromium. With the dev server already running, in a second terminal run

```sh
python -m pip install playwright
python -m playwright install chromium
python qa/smoke.py
```

The smoke test uses a simulated chat response and an offline request, opens the contact form without sending it, and checks mouse, keyboard, emulated phone touch, reduced motion and WebGL context recovery. The test accepts SITE and CHROMIUM environment variables for alternate local setups. Screenshots and inspection notes are in qa.

Project photos, résumé, WebPs, contact details and integration code come from the supplied materials. The reference recordings guided the interaction design. They are excluded from the package. See licenses and src/assets/skills/Devicon-LICENSE.txt for bundled typeface and library notices. Package versions are pinned in package-lock.json.
