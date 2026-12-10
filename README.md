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

Each file has **one** ```meta block at the top, then one page per `##` heading:

```
```meta
title_prefix: XML Marker Free XML Editor and Json Editor
description: A fast and easy source-level XML and Json Editor...
keywords: XML,XML Editor,shareware,...
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
base: /
root: /index.htm
wrap: textile
overrides:
  Version 2.0 change log:
    url: /xmlmarker2_whats_new.htm
  License agreement:
    url: /xmlmarker2_license.htm
    title: SymbolClick - License agreement
```

## XML Marker

Page body in markdown...

## Quick start

Page body in markdown...
```

Everything else is derived from the content:

| derived                    | from                                                       |
| -------------------------- | ---------------------------------------------------------- |
| URL                        | slug of the `##` title (`Quick start` -> `/quick_start.htm`); the first page uses `root` |
| `<title>`                  | `title_prefix` + ` - ` + `##` title                        |
| `description` / `keywords` | file header                                                |
| page logo                  | file header                                                |
| sidebar (toc box)          | `content/nav.json`, matched by URL                         |
| "Next" link                | next entry in the nav order (`content/nav.json`)           |

Header keys:

| key            | meaning                                                     |
| -------------- | ----------------------------------------------------------- |
| `title_prefix` | prefix used to build each page `<title>`                    |
| `description`  | `<meta name="Description">`                                 |
| `keywords`     | `<meta name="keywords">`                                    |
| `logo` / `logo_style` | header page-logo image and its inline style          |
| `base`         | URL directory for the pages of this file (e.g. `/numericbase/`) |
| `root`         | URL of the first page (the section landing page)            |
| `wrap`         | content wrapper class (`textile`/`buy`) for table styling   |
| `promo`        | reusable HTML block injected after each page `<h1>` (optional) |
| `promo_exclude`| page titles that should not show `promo` (optional)         |
| `overrides`    | per-page exceptions, keyed by the `##` title (optional)     |

The few pages whose URL/title do not follow the rule (for example the old
`index.htm`/`spreadsheet.htm` landing pages, the change-log pages and the
license pages) are listed in `overrides`. Raw HTML is allowed in the body
(tables, image maps, code blocks), so complex layouts are preserved verbatim.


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
