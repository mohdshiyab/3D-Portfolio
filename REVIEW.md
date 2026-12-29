# Shiyab portfolio review
29 December 2026 · Concept A

## Findings and changes

- The timeline now has seven distinct destinations. Skills and Awards each have their own controls. Each phone control has an accessible name even when its number is all that is visible.
- The health project artwork now fits inside the available frame, preserving the text in the artwork. The gallery uses actual source image dimensions when available.
- On small screens the archive uses two rows of filters. The category selector and view toggle remain readable down to 320 px.
- The dark theme now uses the hero's red accent for Skills and Experience. Awards use gold. Shorter text transitions remove the initial blur. The homepage now includes the full name above the job title when space allows.
- Pointer movement requests only the needed turntable angle. Dragging can prefetch two neighbors. Static gallery, About and Skills backgrounds reuse their last rendered frame while idle. The career stage is constructed only when a stage section is visited.
- The assistant loads its answer bank when opened. Without a configured service, it uses local answers. The unconfigured contact form opens a draft in the visitor's email application.

## Production build comparison

| Metric | Previous | Revised |
| --- | ---: | ---: |
| Main JavaScript file | 169,897 bytes | 138,586 bytes |
| Main file plus JS module preloads | 399,995 bytes | 368,684 bytes |
| Same JS files compressed individually using gzip level 6 | 139,982 bytes | 128,952 bytes |
| Main CSS file | 104,440 bytes | 109,386 bytes |

File sizes are build outputs. They exclude the dynamically loaded 3D code, images and fonts. They do not measure page load time or frame rate. The single-file HTML includes its resources for offline use and does not receive the same download savings.

## Checks completed

- Compared desktop and phone views at 1440 × 900 and 390 × 844, and smaller layouts at 1280 × 630 and 320 × 568. Also checked the About section at 1024 × 768 and 768 × 1024. These were browser viewports.
- Checked navigation, portrait poses, skill groups and individual tools, project filters and details, award selection, certificate search controls, the 3D archive, contact layout, recruiter overview, dark and light themes and reduced motion. The Cloud filter returned two of the 19 credentials.
- Verified a local SQL and ETL answer, its Experience link and the Testing highlight.
- Checked 150 Three.js layout combinations at three animation times for valid camera and mesh transforms with test textures. The revised film shaders compiled and linked on a software OpenGL renderer. Production and standalone builds passed.

## Before a public launch

The browser preview used the fallback artwork. Test the interactive WebGL path on a physical phone and desktop GPU, including sustained dragging, orientation changes and battery usage. No Lighthouse score or live-device FPS was measured. No external messages were sent. Live external project destinations and résumé claims were not independently verified.
