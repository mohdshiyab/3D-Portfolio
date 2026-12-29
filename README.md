# Shiyab · The Turntable

Open Shiyab-Turntable.html directly for an offline preview. For editing, use Node 22 with npm. In this folder run npm ci and then npm run dev. The terminal shows your local URL.

Run npm run build to generate dist, npm run preview to serve it, or npm run offline to regenerate the standalone file.

Drag the name on Home. Scroll or drag the About strip to turn the portrait. Use the arrow keys in Work. All seven sections appear on the timeline. The menu also opens all 19 credentials, recruiter view, theme and motion settings. Ctrl+K opens search.

The WebGL stage is in src/experience/turntable.js. The fallback uses 21 rendered views of the same geometry. The opening cutout was generated from the selected design and portrait. The original 61 About frames remain in public/shiyab. Edit src/data/publicData.js to change profile content.

The default chat answers from local portfolio data. To enable the optional server route on Vercel, set GEMINI_API_KEY server-side and VITE_ENABLE_CHAT_API=true at build time. Contact opens an email draft unless you supply your own Firebase web configuration via the VITE_FIREBASE_* variables in src/lib/firebase.js. Keep private keys out of source control.
