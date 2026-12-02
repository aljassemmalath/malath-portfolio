# Portfolio

A framework-free, responsive personal portfolio with English/Arabic content, RTL/LTR layout, light/dark theme, hash routing, quick jump, image preview, project filters, and case-study pages.

## Project structure

```text
malath-portfolio/
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   ├── style.css       Base styles, tokens, layout, components, pages, animations
│   │   └── responsive.css  Breakpoints and reduced-motion behavior
│   ├── images/             Existing logos, project images, and SVG assets
│   └── js/
│       ├── translations.js Portfolio content, image map, and English/Arabic data
│       ├── components.js   Reusable renderers, page builders, and case-study markup
│       ├── theme.js        Theme persistence and switching
│       └── main.js         State, rendering, events, dialogs, filters, navigation
├── storage/                Existing separate legacy page; unchanged except for its moved JS reference
├── scss/                   Existing Sass sources; not used by the refactored root page
├── css/                    Existing compiled styles for the legacy page
└── assets/js/storage-main.js Existing legacy page script, moved out of the root main.js name
```

The requested root project name is `portfolio/`; this checkout keeps its existing directory name.

## Run

No build step, package manager, framework, or server-side code is required. Serve the project directory over HTTP and open `index.html`:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Refactor notes

- Embedded `<style>` CSS moved to `assets/css/style.css` and `assets/css/responsive.css`.
- Embedded inline `<script>` JavaScript moved to `assets/js/*.js`.
- `translations.js` contains content/data only.
- `components.js` contains rendering helpers and page/component builders.
- `theme.js` contains only theme restore/switch behavior.
- `main.js` preserves original rendering order, language/theme state, event listeners, quick-jump behavior, filters, previews, and `render()` initialization.
- Classic scripts load in order: `translations.js`, `components.js`, `theme.js`, `main.js`.
- Existing page content, semantic markup, accessibility attributes, links, images, Arabic/English text, RTL/LTR behavior, animations, and responsive rules are preserved.
- Previously uploaded Arabic logo variants are used in Arabic mode: `logo-on-light-arabic.svg` and `logo-on-dark-arabic.svg`.
- The existing legacy `storage/index.html` script reference was updated because the root `assets/js/main.js` name now belongs to the refactored portfolio. Its original script is `assets/js/storage-main.js`.

## Validation

Run syntax checks with Node:

```sh
node --check assets/js/translations.js
node --check assets/js/components.js
node --check assets/js/theme.js
node --check assets/js/main.js
```
