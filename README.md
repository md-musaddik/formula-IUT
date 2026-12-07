# Formula IUT

A one-page editorial introduction to Formula IUT, the student motorsport team of the Islamic University of Technology in Bangladesh. The 2026 refresh leads with the team's ISRAR 1 campaign at Formula Student Combustion China (FSCC), while documenting earlier competition milestones and the first car.

## Features

- Cinematic FSCC 2026 hero, oversized motorsport typography and responsive navigation.
- Dark-backed opening navigation and high-contrast photo captions for legibility over imagery.
- Team background, the 2026 car's published engineering work, and the first car's separately labeled specifications.
- An expanded, dated competition timeline and a sourced explanation of the FSCC 2026 technical milestones.
- The 2026 team group photo, published with the team's return-home post, featured in the About section.
- Gallery chapters for FSCC 2026, Formula Student China 2025, build and design archive, and Formula Bharat 2023.
- Keyboard-operable image viewer, scroll progress, scroll-triggered reveals and pointer-responsive image tilt.
- Lightweight canvas particles and CSS 3D geometric motion; both are decorative and respect reduced-motion settings.
- Fourteen local WebP assets: eleven team/event photographs, two early car design renders and one IUT result graphic.
- Minimum 14px declared text sizes across the CSS; the display system and layouts remain readable without JavaScript.

## Technologies and libraries

- HTML5, CSS3 and vanilla JavaScript.
- No framework, bundler, backend, database or runtime JavaScript library.
- Google Fonts (Barlow Condensed and DM Sans) are optional web fonts; system fallbacks are included.
- CSS 3D transforms and the Canvas 2D API provide the geometric and particle effects without a Three.js or other JavaScript CDN dependency.

## Open the website

Simply open `index.html` in a modern browser. It is designed to work directly from the `file://` protocol and does not require a local server, terminal command or npm installation.

The local CSS, JavaScript and images use relative paths. Google Fonts load only when an internet connection is available; fallback fonts preserve the layout offline. Social links and the email link need an internet connection or a mail application when followed.

## Project structure

```text
index.html
README.md
assets/
  images/                  Fourteen optimized local WebP assets
css/
  style.css                Colors, typography, sections and gallery layouts
  animations.css           Hero, reveal, CSS 3D and reduced-motion rules
  responsive.css           Tablet and mobile composition
js/
  main.js                  Navigation, scroll progress, reveals and photo viewer
  effects.js               Lightweight canvas particles and pointer tilt
docs/
  content-sources.md       Research notes, claims and source links
  asset-inventory.md       Image provenance, descriptions and intended uses
```

## Content and asset sourcing

The 2026 timeline and gallery are based on public Formula IUT posts supplied for this project, including publicly viewable photos from the team's event posts. Earlier results and first-car details are cross-checked against IUT, the IUT Alumni Association and published reporting. The Formula IUT photos are stored locally rather than loaded from Facebook. Each image's source and placement are listed in [`docs/asset-inventory.md`](docs/asset-inventory.md); claim-by-claim notes are in [`docs/content-sources.md`](docs/content-sources.md).

Images were resized to a maximum 2,000-pixel dimension and converted to WebP for local use. The collection has eleven authentic team or event photographs, two early design renders and one official university result graphic. Before republication beyond this assignment, confirm reuse rights with the credited rights holder or source publication.

## External services

- Google Fonts is the only external runtime asset service. If it is unavailable, system font fallbacks are used.
- Facebook, LinkedIn and the Formula IUT website are external links. They open in a new tab where applicable.
- The site has no remote image host, script library or API dependency.

## Known limitations

- The FSCC 2026 “first Bangladeshi team” milestone and static-test sticker details are attributed to Formula IUT's own posts; they are not presented as independently audited results.
- Two static test stickers were not attempted because of rain and time constraints, according to the team's 10 November co-post; the page does not imply a complete 10/10 result or an overall competition placing.
- The Facebook Photos tab requested sign-in during research. Only images visible from public posts/photo viewers were used, without signing in or bypassing access controls.
- No current recruitment window or deadline was verified. Interested students are directed to Formula IUT's official page for updates.

## Browser compatibility

The page targets current Chrome, Edge, Firefox and Safari versions. The image viewer uses the native HTML `<dialog>` element when available and has a basic open/close fallback. Scroll reveals fall back to visible content when Intersection Observer is unavailable. The site remains readable if JavaScript, Canvas 2D, Google Fonts or particle rendering is unavailable; the 3D and particles are enhancements, not content dependencies.
