# Writing for Orbital Dispatch

This guide covers how to write an article, add photos, and publish it. There are two ways to do it:

- **[Pages CMS](#option-1-pages-cms-recommended)** (recommended): fill in a form in your browser. No code.
- **[Upload a file](#option-2-upload-a-file-to-github)**: write a text file and upload it to GitHub.

Either way, the site updates by itself **about a minute** after you save.

---

## Option 1: Pages CMS (recommended)

### Before your first article

Ask the site owner to invite you. Then go to **https://app.pagescms.org**, sign in with GitHub, and open **orbitaldispatch.github.io**.

### Write an article

1. In the left menu, click **Articles**, then **Add an entry**.
2. Fill in the form:

   | Field | What to put |
   |---|---|
   | **Headline** | The article's title. |
   | **Summary** | One sentence that appears under the headline and on the homepage. |
   | **Section** | Canada, Ottawa & Policy, Industry, Defence & Arctic, Science & Exploration, Environment, Quebec & Regions, World or Opinion. |
   | **Story type** | News, Feature, Analysis, Explainer or Opinion. |
   | **Author** | Pick yourself from the list. |
   | **Publish date** | The date shown on the article. Newest articles appear first. |
   | **Main image** | The photo at the top of the article. See [Photos](#photos). |
   | **Image description** | What the photo shows, for readers using screen readers. For example: *"A Falcon 9 lifting off at dusk."* |
   | **Image caption and credit** | Shown under the photo. For example: *"Starship on the pad at Starbase. Photo: SpaceX"* |
   | **Lead story on the homepage** | Tick this to make it the big story at the top of the homepage. Untick it on the old lead story. |
   | **Tags** | A few keywords, such as *Moon* or *Artemis*. |
   | **Draft** | Ticked means **hidden from the site**. New articles start as drafts. |
   | **Story** | The article itself. |

3. Write the article in the **Story** box. The toolbar has headings, bold, italics, links, quotes, lists and images.
4. Click **Save**. Since it's still a draft, nothing appears on the site yet.

### Publish it

Untick **Draft** and click **Save**. The article goes live within about a minute.

To change a published article, open it, edit, and save again. To take it down, tick **Draft** and save.

---

## Photos

### The main photo (top of the article)

In the **Main image** field, click it and either **upload** a photo from your computer or **pick** one that's already been uploaded. Always fill in the **image description** and the **caption with credit**.

### Photos inside the article

In the **Story** box, put the cursor where the photo should go and click the **image** button in the toolbar. Upload or pick a photo the same way. To add a caption, type a line in *italics* right under the photo.

### Photo tips

- **Any size is fine.** Upload the full-size photo. The site makes small, fast versions automatically, so you don't need to resize anything.
- **Use JPG for photos and PNG for graphics.** WebP works too.
- **Give files clear names** before uploading, such as `artemis-3-rollout.jpg`, not `IMG_4821.jpg`. Avoid spaces in names.
- **Use landscape photos for main images.** They're cropped to fit the layout (wide at the top of an article, 4:3 in lists), so keep the important part near the middle.
- **Only use photos you're allowed to use.** Credit them every time. NASA, ESA and the Canadian Space Agency photos are generally free with credit. Company press kits usually are too.

---

## Option 2: Upload a file to GitHub

Use this if you'd rather write in your own text editor. For the full checklist (matching the author, picking tags, checks before upload), see [UPLOAD-ARTICLE.md](UPLOAD-ARTICLE.md).

### 1. Write the file

Each article is one text file ending in `.md` (Markdown). The **file name becomes the web address**: `artemis-3-delay.md` is published at `orbitaldispatch.github.io/articles/artemis-3-delay/`. Use lowercase letters, numbers and dashes only.

Copy this template:

```markdown
---
title: "Artemis III slips to 2028"
dek: "NASA says the crewed lunar landing needs more time for lander testing."
section: canada
type: News
author: benjamin-segobaetso
date: 2026-12-05
image: ../../assets/images/artemis-3-rollout.jpg
imageAlt: "The SLS rocket rolling out to the launch pad at night."
imageCaption: "SLS rolls out at Kennedy Space Center. Photo: NASA"
featured: false
tags:
  - Artemis
  - Moon
draft: false
---

The article starts here. Separate paragraphs with a blank line.

## A subheading

Write **bold** like this and *italics* like this. A link looks like
[this](https://www.nasa.gov).

> A quote looks like this.

![A description of the photo](../../assets/images/another-photo.jpg)
*Caption under the photo. Photo: ESA*
```

The part between the two `---` lines holds the article's details. Rules for it:

- **section** must be one of: `canada`, `ottawa-policy`, `industry`, `defence-arctic`, `science-exploration`, `environment`, `quebec-regions`, `world`, `opinion` (lowercase). Older stories that say `news`, `launches` or `science` still work: they show under World, Industry and Science & Exploration.
- **type** must be one of: `News`, `Feature`, `Analysis`, `Explainer`, `Opinion`.
- **author** is the author's ID: their file name in `src/content/authors/` without `.md`. An ID with no matching file stops the site from updating. Current authors: `benjamin-segobaetso`. They're listed in `src/content/authors/`.
- **date** is written year-month-day: `2026-12-05`.
- Leave out `image`, `imageAlt` and `imageCaption` if there's no photo. The site shows a graphic in its place.
- Put quotes around text containing a colon (`:`).

### 2. Upload photos first

1. On GitHub, open the repository and go to **src → assets → images**.
2. Click **Add file → Upload files**, drag your photos in, and click **Commit changes**.
3. Refer to each photo in the article as `../../assets/images/` followed by its exact file name, such as `../../assets/images/artemis-3-rollout.jpg`. Names are **case-sensitive**: `Photo.JPG` and `photo.jpg` are different files.

### 3. Upload the article

1. Go to **src → content → articles**.
2. Click **Add file → Upload files**, drag in your `.md` file, and click **Commit changes**.

The site updates within about a minute.

---

## Checking that it worked

- Open the article on the site after a minute or two. If it's not there, check that **Draft** is unticked (`draft: false`).
- Open the repository's **Actions** tab. A green tick means the site updated. A **red cross** means something in the article stopped the update, and the site stays as it was until it's fixed. Click the red cross to read the error. The most common causes are:
  - **A photo path that doesn't match a file.** Check the spelling and the capital letters.
  - **A section, type or author that isn't on the list above.**
  - **A date that isn't in `2026-12-05` format.**

Fix the article and save again. The site updates as soon as the error is gone.

## Journalists and the launch calendar

New journalists are added under **Journalists** in Pages CMS. Upload a square photo to the **Photo** field. Launches are added under **Launch calendar**, with times in UTC.
