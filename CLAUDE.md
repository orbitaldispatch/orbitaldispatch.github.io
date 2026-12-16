# Notes for Claude

- When asked to **upload an article** (or publish/post one), follow [UPLOAD-ARTICLE.md](UPLOAD-ARTICLE.md) step by step. Cancel the upload and ask if the author doesn't match a file in `src/content/authors/`.
- Articles are `src/content/articles/<slug>.md`; journalists are `src/content/authors/<author-id>.md`. Don't put other `.md` files (such as a README) in those folders: the site would try to load them as articles or authors.
