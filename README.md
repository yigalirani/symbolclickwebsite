# SymbolClick static site

The content of symbolclick.com, stored as markdown, and a small static site
generator that rebuilds the original pages (same URLs, titles, meta tags,
images and downloads).

## Layout

```
content/xmlmarker.md      all XML Marker pages
content/numericbase.md    all Numericbase pages
content/pages.md          everything else (products, about, buy, pricing, licenses...)
content/nav.json          sidebar (toc box) trees, generated from the old site
content/site.json         site settings and the top menu (easy to edit)
assets/                    all images, css and binary downloads
scripts/build.ts           markdown -> static HTML (the main build script)
scripts/convert.ts         one-time importer: crawled HTML -> the 3 markdown files
scripts/serve.ts           tiny static file server for previewing dist/
tools/                     crawl/analysis helpers used during the conversion
dist/                      generated output (git-ignored)
```

## Build and preview

```
npm install
npm run build      # writes dist/
npm run serve      # http://localhost:3000
```

`npm run build` reads the three markdown files, renders each page to
`dist/<same-url>` and copies `assets/` next to the pages, so every existing
URL keeps working (for example `/index.htm`, `/numericbase/spreadsheet.htm`,
`/download.htm`). Absolute `symbolclick.com` links to assets and downloads are
rewritten to local paths.

## Editing content

Each file contains many pages. A page starts with a level-2 markdown heading,
followed by a ```meta block and then the body:

```
## Quick start

```meta
url: /quick_start.htm
title: XML Marker Free XML Editor and Json Editor - Quick start
description: ...
keywords: ...
section: /index.htm
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /the_tree_view.htm
next_label: The Tree View
```

Page body in markdown...
```

Meta keys:

| key          | meaning                                                        |
| ------------ | -------------------------------------------------------------- |
| `url`        | output path (mirrors the original URL)                         |
| `title`      | `<title>`                                                      |
| `description`| `<meta name="Description">` (optional)                         |
| `keywords`   | `<meta name="keywords">` (optional)                            |
| `section`    | key in `content/nav.json` for the sidebar, or omit for none    |
| `wrap`       | content wrapper class from the old site (`textile` / `buy`); drives table & block styling |
| `logo`       | header page-logo image (optional)                              |
| `logo_style` | inline style for the page logo (optional)                      |
| `next` / `next_label` | "next page" link shown at the bottom (optional)        |

Raw HTML is allowed in the body (tables, image maps, code blocks), so complex
layouts are preserved verbatim.

### Top menu

Edit `content/site.json`:

```json
"top_menu": [
  { "label": "XML Marker", "href": "/index.htm" },
  { "label": "Forum", "href": "https://forum.symbolclick.com" },
  { "label": "blog",  "href": "https://forum.symbolclick.com/c/blog" }
]
```

Add or remove entries to change the header menu.

## Notes

- Page comments (the "Login to post comments" threads) are intentionally not
  converted.
- Cart/login (`/mc2/cart.php`, `/mc2/user.php`) are dynamic on the old site and
  are not part of the static build; the menu/header links are kept in
  `content/site.json` so they can be repointed later.
- A handful of links were already broken on the old site (for example
  `indicator.gif`, `Receipt2.gif`, `chk/toc.hhc`); they remain broken here too.

## Re-importing from the old site

`npm run convert` re-reads the crawled HTML in `.cache/assets` (produced by
`tools/crawl.mjs`) and regenerates `content/*.md`, `content/nav.json` and
`assets/`. You normally do not need to run it.
