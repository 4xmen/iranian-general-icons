# iranian-general-icons

Icon font for Iranian brands and digital services.

## Build

Requirements: Node.js 20+, npm, and Inkscape CLI (needed only for SVGs that contain strokes).

```sh
npm install
npm run build
```

Source SVGs live in `icons/`. The source of truth for icon metadata is `metadata/icons.jsonc`; `metadata/icons.schema.json` validates it. The build generates WOFF2, WOFF, TTF, CSS, and machine-readable `icons.json` in `dist/`.

```html
<link rel="stylesheet" href="./dist/iranian-general-icons.css">
<i class="igi-bale" aria-hidden="true"></i>
<i class="igi-bale-bold" aria-hidden="true"></i>
```

Original SVGs are never modified. Build-time stroke conversion is performed on temporary copies only.

## Attribution

Metadata and build scaffolding generated with assistance from OpenAI.

## Trademark notice

Brand names and logos belong to their respective owners. Inclusion does not imply affiliation, endorsement, or permission to use a brand's marks. The project's MIT license does not grant trademark or third-party logo rights.
