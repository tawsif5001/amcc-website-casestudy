# Army Medical College Chattogram: website (front end)

Static front end for the AMCC website. Plain HTML, CSS and JavaScript, with no framework, no build step and no back end. Open `index.html` in a browser, or serve the folder with any static web server.

## Folder structure

```
amcc-frontend/
├── index.html                 Entry point (loads CSS and JS in order)
├── assets/
│   ├── css/
│   │   ├── base.css           Design tokens (colours, type, spacing), reset
│   │   ├── layout.css         Top bar, header, navigation, hero
│   │   ├── components.css     Sections, cards, tables, news, footer, forms
│   │   ├── responsive.css     Tablet and mobile breakpoints
│   │   ├── modern.css         Modern visual layer (surfaces, cards, dropdowns)
│   │   └── pages/
│   │       ├── inner-pages.css
│   │       ├── home-departments.css
│   │       ├── admission-facilities.css
│   │       └── backgrounds.css
│   ├── js/
│   │   ├── data/              Content only: edit these to change text
│   │   │   ├── site.js        Settings, menu, pages, people, news, notices
│   │   │   ├── departments.js Department detail content
│   │   │   ├── facilities.js  Facility detail pages
│   │   │   └── pages.js       Page-to-layout assignments
│   │   ├── core/
│   │   │   ├── config.js      Shared references (site data, root element)
│   │   │   ├── helpers.js     Escaping, icons, links, dates
│   │   │   ├── router.js      Hash router (#/page, #/staff/id)
│   │   │   └── interactions.js Menus, dropdowns, start-up
│   │   ├── components/
│   │   │   ├── layout.js      Header, navigation, footer
│   │   │   └── blocks.js      Reusable cards, stats, galleries
│   │   ├── sections/
│   │   │   ├── segments.js         Inner-page section renderers
│   │   │   └── segments-modern.js  Modern renderers (override the base set)
│   │   └── pages/
│   │       └── pages.js       Home, inner page, staff profile and 404 templates
│   └── images/
│       ├── brand/  leadership/  departments/  campus/
│       ├── gallery/  news/  journal/  partners/  backgrounds/
├── tools/
│   └── build-single-file.py   Bundles everything into one HTML file
├── robots.txt
├── .editorconfig
└── .gitignore
```

## Load order

The scripts are classic `<script>` files, so the site also works when opened straight from disk (`file://`). Top-level `const` declarations are shared between them, so **the order in `index.html` matters**: data first, then config, helpers, components, sections, pages, router and interactions. Stylesheets also rely on cascade order: later files override earlier ones.

## Common tasks

| Task | Where |
|---|---|
| Change text, people, news, notices or menu | `assets/js/data/site.js` |
| Change a department's detail page | `assets/js/data/departments.js` |
| Change a facility page (photos, video, text) | `assets/js/data/facilities.js` |
| Change colours or fonts | `assets/css/base.css` (CSS variables) |
| Add an image | Put it in the matching `assets/images/<category>/` folder, use a kebab-case name, and reference it as `assets/images/...` |

## Single-file build

```
python tools/build-single-file.py
```

This writes `dist/amcc-website.html` with all CSS, JS and images inlined, for sharing as one file. A ready-built copy is committed in `dist/`; rebuild it after any change.

## Image guidelines

- JPEG for photos, PNG for logos. Keep content images under ~200 KB.
- Use lowercase kebab-case file names (`hospital-foundation-stone.jpg`).
- Every department photo carries its credit and licence in `site.js` (`imgCredit`).
