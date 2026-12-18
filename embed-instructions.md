# Embedding forum topics on symbolclick.com

The forum at https://forum.symbolclick.com holds one topic per source page. Each page
embeds its topic as the full Discourse app inside an `<iframe>`.

## One-time forum setup

1. Admin > Settings > Embedding: enable `embed_full_app` so the iframe renders
   the full app instead of the trimmed comments view.
2. Allow your origins to frame the forum. In Admin > Customize > Embedding add
   an embedding host for each origin; a host is also added to the CSP
   frame-ancestors allow-list:
   - `https://symbolclick.com`
   - `http://localhost:<port>` (e.g. `http://localhost:3000`)
   Origins exported here: http://localhost:<port>, https://symbolclick.com.
3. Local-development alternative: enable `embed_any_origin` to accept any
   origin. Never leave it enabled in production.

`content_security_policy_frame_ancestors` (on by default) keeps the
frame-ancestors allow-list enforced; only disable it deliberately.

## How it works

The iframe points at the embed route with the topic id:

`https://forum.symbolclick.com/embed/comments?topic_id=<id>&full_app=true`

Discourse redirects to the topic in full-app mode. Do NOT add an `embed_url`
parameter: when present, Discourse resolves the topic from its `topic_embeds`
table (which is only populated by the auto-embed script) and, finding nothing,
serves a "Loading Discussion…" page that hangs forever.

## Topics

| Page | Title | topic_id | Topic URL |
| --- | --- | --- | --- |
| `/index.htm` | XML Marker | 18 | https://forum.symbolclick.com/t/18 |
| `/numericbase/spreadsheet.htm` | NumericBase Spreadsheet | 19 | https://forum.symbolclick.com/t/19 |
| `/products.htm` | Products | 20 | https://forum.symbolclick.com/t/20 |
| `/xmlmarker2_whats_new.htm` | XML Marker 2.0 change log | 21 | https://forum.symbolclick.com/t/21 |
| `/limitations_-_please_read.htm` | XML Marker Limitations | 22 | https://forum.symbolclick.com/t/22 |
| `/numericbase/functions.htm` | NumericBase Functions | 23 | https://forum.symbolclick.com/t/23 |

## Iframes

### https://symbolclick.com/index.htm

```html
<iframe id="discourse-embed-frame" src="https://forum.symbolclick.com/embed/comments?topic_id=18&full_app=true" title="XML Marker" width="100%" height="600" frameborder="0" scrolling="yes" loading="lazy" style="border:0"></iframe>
```

### https://symbolclick.com/numericbase/spreadsheet.htm

```html
<iframe id="discourse-embed-frame" src="https://forum.symbolclick.com/embed/comments?topic_id=19&full_app=true" title="NumericBase Spreadsheet" width="100%" height="600" frameborder="0" scrolling="yes" loading="lazy" style="border:0"></iframe>
```

### https://symbolclick.com/products.htm

```html
<iframe id="discourse-embed-frame" src="https://forum.symbolclick.com/embed/comments?topic_id=20&full_app=true" title="Products" width="100%" height="600" frameborder="0" scrolling="yes" loading="lazy" style="border:0"></iframe>
```

### https://symbolclick.com/xmlmarker2_whats_new.htm

```html
<iframe id="discourse-embed-frame" src="https://forum.symbolclick.com/embed/comments?topic_id=21&full_app=true" title="XML Marker 2.0 change log" width="100%" height="600" frameborder="0" scrolling="yes" loading="lazy" style="border:0"></iframe>
```

### https://symbolclick.com/limitations_-_please_read.htm

```html
<iframe id="discourse-embed-frame" src="https://forum.symbolclick.com/embed/comments?topic_id=22&full_app=true" title="XML Marker Limitations" width="100%" height="600" frameborder="0" scrolling="yes" loading="lazy" style="border:0"></iframe>
```

### https://symbolclick.com/numericbase/functions.htm

```html
<iframe id="discourse-embed-frame" src="https://forum.symbolclick.com/embed/comments?topic_id=23&full_app=true" title="NumericBase Functions" width="100%" height="600" frameborder="0" scrolling="yes" loading="lazy" style="border:0"></iframe>
```
