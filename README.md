# Linden Grove Consulting website - project folder

**The `site/` folder is the website.** Everything else documents and feeds it.

| Folder/file | Purpose |
|---|---|
| `site/index.html` | The one-page site |
| `site/css/tokens.css` | Colors, fonts, sizes, spacing. Single source of truth for the look |
| `site/css/styles.css` | Layout and components (uses tokens only) |
| `site/images/` | Web-ready copies of logos, photo, favicon, share image |
| `brand/brand-guide.md` | Human-readable brand rules (logo, colors, fonts, voice) |
| `content/` | Page text, one file per section, with sources and held-back items |
| `assets/logo/`, `assets/images/` | ORIGINAL logo and photo files. Never edit; make web copies from these |
| `docs/DEPLOY.md` | GitHub + Cloudflare Pages + domain steps, and rebuild-from-scratch |
| `docs/CHANGELOG.md` | What changed and when |
| `site-spec.md` | Domain, hosting, structure, decisions |

To change the look: edit `site/css/tokens.css`, then update `brand/brand-guide.md`.
To change the wording: edit `site/index.html`, then update `content/`.
