# The Press — a black & white retro-newspaper blog

A personal blog built with [Astro](https://astro.build), styled like a classic
broadsheet newspaper (black & white, boxy nav, serif headlines), with
[Decap CMS](https://decapcms.org) for browser-based writing and automatic
deployment to **GitHub Pages**.

- **Essays** — long-form pieces (front-page lead + archive)
- **Notes** — short posts
- **Newsletter** — issue archive + signup section
- Drop-cap prose, scroll-reveal animations, RSS feed, sitemap, SEO tags

---

## 1. One-time setup

### a. Personalise the brand
Open **`src/config.ts`** and edit the `SITE` object (name, motto, author,
city, social links). This is the single source of truth for your brand.

Then replace `your-username` with your real GitHub username in these files:

| File | What to change |
|------|----------------|
| `src/config.ts` | `githubUsername`, `url`, `social.github` |
| `astro.config.mjs` | `site:` URL |
| `public/admin/config.yml` | `repo:`, `site_url`, `display_url`, `base_url` |

> Tip: search-and-replace `your-username` across the project.

### b. Install & run locally
```bash
npm install
npm run dev        # http://localhost:4321
```

Edit content as Markdown files in `src/content/{essays,notes,newsletter}/`,
or use the CMS locally (see §3).

---

## 2. Deploy to GitHub Pages

Because this is a **user site**, the repo **must** be named
`your-username.github.io`.

1. Create that repo on GitHub.
2. Push this project to its `main` branch:
   ```bash
   git init
   git add -A
   git commit -m "Launch the press"
   git branch -M main
   git remote add origin https://github.com/your-username/your-username.github.io.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source = GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) builds and publishes on
   every push to `main`. Your site goes live at `https://your-username.github.io`.

---

## 3. Writing with Decap CMS

### Local editing (no setup, great for drafting)
In two terminals:
```bash
npm run cms     # starts the local Decap backend on :8081
npm run dev     # starts Astro
```
Visit **http://localhost:4321/admin/** — you can write and save straight to
local files. (Enabled by `local_backend: true` in `config.yml`.)

### Hosted editing on the live site (GitHub OAuth proxy)
GitHub Pages can't run the OAuth handshake Decap needs, so you host a tiny free
OAuth proxy. Easiest options:

**Option A — Cloudflare Worker (recommended, free):**
1. Create a **GitHub OAuth App**: GitHub → Settings → Developer settings →
   OAuth Apps → *New*.
   - Homepage URL: `https://your-username.github.io`
   - Authorization callback URL: `https://<worker>.<subdomain>.workers.dev/callback`
   - Note the **Client ID** and **Client Secret**.
2. Deploy a Decap-compatible OAuth worker — e.g.
   [`sterlingwes/decap-proxy`](https://github.com/sterlingwes/decap-proxy) or
   [`i40west/netlify-cms-oauth`](https://github.com/i40west/netlify-cms-oauth) —
   setting `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` as Worker secrets.
3. Put the Worker URL in `public/admin/config.yml` → `base_url`.

**Option B — Vercel/Netlify function:** any of the community
"netlify-cms-github-oauth-provider" deployments work the same way; just set
`base_url` to its URL.

Once deployed, visit `https://your-username.github.io/admin/`, click
**Login with GitHub**, and publish. With `editorial_workflow` on, drafts become
Pull Requests you can review before they go live.

> For local-only drafting you can skip the proxy entirely and use §3a.

---

## 4. Connect the newsletter signup
The signup box is markup-ready but not wired to a provider. Open
`src/components/Signup.astro` and set `action` to your list endpoint
(Buttondown, Mailchimp, ConvertKit, Formspree, etc.).

---

## 5. Project map
```
src/
  config.ts              ← your brand (edit this first)
  content.config.ts      ← content schemas
  content/               ← your writing (markdown)
  components/            ← Masthead, Nav, Footer, cards, signup
  layouts/              ← Base + Post templates
  pages/                ← routes (front page, sections, articles, rss, 404)
  styles/global.css     ← the newspaper design system
public/
  admin/                ← Decap CMS (index.html + config.yml)
  favicon.svg
.github/workflows/deploy.yml  ← GitHub Pages CI
```

## 6. Migrating later
All content is portable Markdown with frontmatter. Moving to Next.js/React means
rebuilding only the templates in `src/layouts` and `src/components` — your
writing in `src/content/` comes with you untouched.
