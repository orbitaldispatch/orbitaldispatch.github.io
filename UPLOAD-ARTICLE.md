# Upload an article

These are the steps to follow when someone says **"upload the article"**, whether a person wrote the article or an AI did. Follow them in order. Stop at any step that says **stop**.

The short version: the article becomes one Markdown file in `src/content/articles/`. The site finds every `.md` file in that folder by itself, so once the file is on `main` the article is live within a minute or two. Nothing else needs to be registered anywhere.

---

## Step 1. Check the article is ready

Before anything else, make sure you have:

- a **headline**,
- a **summary** of one sentence (it shows under the headline and on the homepage),
- the **article text**,
- the **author's name**.

If any of these is missing, stop and ask for it. You may suggest a headline or summary, but ask before using it.

## Step 2. Match the author (required)

Every article must be linked to a real journalist from the author list.

**Author IDs.** Each journalist is one file in `src/content/authors/`. The file name without `.md` is that journalist's **author ID**. The article links to the journalist by putting that ID in its `author:` field.

| Author ID | Name | Role |
|---|---|---|
| `benjamin-segobaetso` | Dr. Benjamin Segobaetso | Founder and Space Ethicist |

The folder `src/content/authors/` is the real list. Check it each time, because the table above can fall behind.

**Match the author named for the article** against the `name:` in each author file. Ignore titles such as "Dr." and differences in capital letters.

- **One match:** use that author ID.
- **No author named, no match, or more than one possible match: stop. Cancel the upload.** Don't create the file. Reply with the current list of authors (ID and name) and ask which one wrote the article, or whether a new journalist should be added first.
- **Never make up an author or add one on your own.** A new journalist is only added when the site owner asks. To add one, create `src/content/authors/<first-last>.md` with at least:

  ```markdown
  ---
  name: Full Name
  role: Senior reporter, Industry
  ---
  A short bio.
  ```

  The file name (`first-last`, lowercase, dashes) becomes their author ID. Add them to the table above too.

The site checks this as well: if an article names an author ID that has no file, the build stops with an "Unknown author" error and the site stays as it was.

## Step 3. Pick the section (which page it appears on)

The `section:` decides which section page lists the article. Use exactly one of these IDs:

| Section ID | Shows on |
|---|---|
| `canada` | Canada |
| `ottawa-policy` | Ottawa & Policy |
| `industry` | Industry |
| `defence-arctic` | Defence & Arctic |
| `science-exploration` | Science & Exploration |
| `environment` | Environment |
| `quebec-regions` | Quebec & Regions |
| `world` | World |
| `opinion` | Opinion |

Pick the one the story is mainly about. Opinion pieces always go in `opinion`. If two fit equally, pick one and say which one you picked when you report back. The list lives in `src/lib/sections.ts`.

Also pick the **story type**: `News`, `Feature`, `Analysis`, `Explainer` or `Opinion`.

## Step 4. Add tags (links the story to related pages)

Give every article **2 to 5 tags**. Tags link the story to other pages:

- The tag **`Launches`** puts the article on the **Launches** page (`/launches/`). Add it to any story about a specific launch.
- Every tag is shown on the article as a link that finds other stories with the same tag.

Rules for tags:

- Use the names of the things the story is about: missions, companies, agencies, places, topics. For example `CHORUS`, `MDA Space`, `Earth observation`, `Canadian Space Agency`, `Artemis`, `Moon`.
- **Reuse existing tags** with the same spelling and capitals. To see them, run `grep -rh -A10 '^tags:' src/content/articles | grep '^  - ' | sort | uniq -c`.
- Don't repeat the section name as a tag (the section already covers that).

## Step 5. Choose the file name

The file name becomes the web address: `chorus-data-access.md` is published at `/articles/chorus-data-access/`.

- Lowercase letters, numbers and dashes only. No spaces or accents.
- Short, from the headline: `artemis-3-delay.md`, not `the-latest-news-about-artemis-iii-being-delayed.md`.
- **It must not already exist** in `src/content/articles/`. If it does, check whether this is the same story (see step 7). If it's a different story, add a word to make it unique.

## Step 6. Write the file

Create `src/content/articles/<file-name>.md` with this layout:

```markdown
---
title: "Artemis III slips to 2028"
dek: "NASA says the crewed lunar landing needs more time for lander testing."
section: science-exploration
type: News
author: benjamin-segobaetso
date: 2026-12-05
featured: false
tags:
  - Artemis
  - Moon
  - NASA
draft: false
---

The article starts here. Separate paragraphs with a blank line.

## A subheading

More text.
```

Rules:

- **title** and **dek** go in double quotes. If the text has a double quote in it, use curly quotes (“ ”) instead.
- **date** is the publish date, written `YYYY-MM-DD`. Use today's date unless told otherwise.
- **featured: true** makes it the lead story at the top of the homepage. Only set it when asked, and then set the old lead story back to `false`.
- **draft: false** publishes it. Use `draft: true` only when asked to upload it without publishing.
- Don't repeat the headline as a `#` heading in the text; the site shows the title already. Use `##` for subheadings.
- **Bilingual articles** (English and French): start with `[Français](#francais)`, put the English text, then the French headline as `<h2 id="francais" lang="fr">Titre en français</h2>` followed by the French text, as `canadarm3-public-investment.md` does.

**Photos (optional).** Put the photo file in `src/assets/images/` with a clear lowercase name, then add to the details at the top:

```yaml
image: ../../assets/images/artemis-3-rollout.jpg
imageAlt: "The SLS rocket rolling out to the launch pad at night."
imageCaption: "SLS rolls out at Kennedy Space Center. Photo: NASA"
```

Only use photos the site is allowed to use, and always credit them. With no photo, leave all three lines out.

## Step 7. Check before uploading

- **Not a duplicate.** Search `src/content/articles/` for the same headline or the same main subject from the last few days. If it's the same story, stop and ask whether to update the existing article instead.
- **Facts hold up** (especially for articles an AI wrote). Names, dates, numbers and quotes must come from a real source. Never invent quotes. If a claim can't be checked, stop and point it out rather than uploading it.
- **It builds.** Run `npm run build`. It must finish with no errors. Errors here usually mean an author, section or type that isn't on the lists above, a date in the wrong format, or a photo path that doesn't match a file.

## Step 8. Upload it

1. Create a branch, add the article file (and any photo or new author file), and commit with a message like `Publish "<headline>" by <author name>`.
2. Push the branch and open a pull request to `main`.
3. The **Check the site builds** check runs on the pull request. When it passes, merge the pull request (the site owner has said to merge without asking once checks pass). If it fails, read the error, fix the file and push again.
4. Merging to `main` starts **Deploy to GitHub Pages**. The article is live a minute or two after it finishes.

People without the command line can instead upload the file on GitHub under **src → content → articles → Add file → Upload files** (see [WRITING.md](WRITING.md)), or use Pages CMS, which picks the author from the list for you.

## Step 9. Confirm and report back

Open `https://orbitaldispatch.github.io/articles/<file-name>/` and check the article is there with the right author. Then report:

- the link to the article,
- the author, section and tags you used (and why, if you had to choose),
- anything you weren't sure about.
