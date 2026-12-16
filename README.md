# Orbital Dispatch

An independent space magazine built with [Astro](https://astro.build) as a static site. It costs nothing to host.

- **Hosting:** GitHub Pages (free) at https://orbitaldispatch.github.io
- **Editing:** [Pages CMS](https://pagescms.org) (free; editors sign in with GitHub)
- **Search:** [Pagefind](https://pagefind.app), built into the site with no server
- **Newsletter:** any service with a signup form URL, such as MailerLite or Buttondown

**Writers:** see **[WRITING.md](WRITING.md)** for how to write and publish articles and add photos. **[UPLOAD-ARTICLE.md](UPLOAD-ARTICLE.md)** is the step-by-step checklist for uploading a finished article (author, section, tags, checks).

## Run it on your computer

```bash
npm install
npm run dev        # live preview at http://localhost:4321 (search won't work in this mode)
npm run build      # build the finished site into dist/ and the search index
npm run preview    # preview the built site, including search
```

## Where things live

| What | Where |
|---|---|
| Articles | `src/content/articles/*.md` |
| Journalists | `src/content/authors/*.md` (the file name is the author ID) |
| Launch calendar | `src/data/launches.json` (times in UTC) |
| Site settings (name, newsletter, emails) | `src/data/site.json` |
| Sections | `src/lib/sections.ts` |
| Design (colours, type, layout) | `src/styles/global.css` |
| Images (resized automatically when the site builds) | `src/assets/images/` |

Articles with `draft: true` show in `npm run dev` but are left out of the built site.

## Putting it online (one-time setup)

1. **GitHub repository:** the repo must be named `orbitaldispatch.github.io` and owned by the `orbitaldispatch` account or organization. Push this folder to it.
2. **Turn on Pages:** in the repo, go to Settings → Pages → Source and choose **GitHub Actions**. Every push to `main` rebuilds the site (`.github/workflows/deploy.yml`).
3. **Custom domain (optional):** add it under Settings → Pages → Custom domain, then set an Actions variable `SITE_URL` (e.g. `https://orbitaldispatch.ca`) under Settings → Secrets and variables → Actions → Variables.
4. **Editors:** go to https://app.pagescms.org, sign in with GitHub, and open the repository. Invite writers from there. Every save rebuilds the site automatically within a minute or two.

## Connecting the extras (in Site settings)

- **Newsletter:** create a free MailerLite or Buttondown account. Copy its embedded-form "action" URL into `newsletterFormAction`.
- **Supporter payments:** create a Stripe Payment Link or a Ko-fi page, and put the link in `supportUrl`.
- **Tip form:** a free Formspree form URL goes in `tipFormAction`. If you leave it empty, the site shows an email link instead.

## Before launch

The articles, journalists and launches included are **sample content**. Replace them, and fill in everything shown in [square brackets].

## Finding story leads: the latest launches

`npm run launches` looks up the 15 most recent launches (`npm run launches -- 25` for more) and saves them to `story-leads/latest-launches.md`, with launches that may have a Canadian angle marked 🇨🇦. Without a computer, open the repository's **Actions** tab, choose **Latest launches (story leads)** and press **Run workflow**; the list shows on the run's summary page. It also runs by itself every morning. The data is from [Launch Library 2](https://thespacedevs.com/llapi), which allows about 15 lookups an hour.
