# Blog posts

Each `.md` file in this folder becomes a blog post at `/blog/<file-name>`. Folders inside this directory are supported too: `notes/hello.md` becomes `/blog/notes/hello`.

```md
---
title: "A clear, specific title"
description: "One or two sentences used on the blog index and in search results."
pubDate: 2026-12-30
updatedDate: 2027-01-04
image: "/images/my-cover.webp"
imageAlt: "A short description of the cover photo"
tags:
  - Astro
  - Design
featured: false
draft: false
---

Your post starts here. Use normal Markdown for headings, lists, links, quotes, code blocks and images.
```

| Field | Required | Description |
| --- | --- | --- |
| `title` | yes | Post title shown in the index, page heading and metadata. |
| `description` | yes | Short summary for the index, meta description and social cards. |
| `pubDate` | yes | Publication date in `YYYY-MM-DD` format. Posts are sorted newest first. |
| `updatedDate` | no | Optional revision date shown in the article metadata. |
| `image` | no | Cover photo path from `public/`, for example `/images/my-cover.webp`. Shown on the blog index and article page. |
| `imageAlt` | no | Alternative text for the cover photo. Use an empty string only when the image is purely decorative. |
| `tags` | no | List of topics. Defaults to an empty list. |
| `featured` | no | Shows a featured label on the index. Defaults to `false`. |
| `draft` | no | Drafts are visible in local development and excluded from production builds. |

The file name controls the slug, so use lowercase words separated by hyphens. This README is excluded by the content loader.

You can also place photos directly inside the Markdown body with normal Markdown syntax:

```md
![A descriptive caption](/images/photo.webp)
```

Images are responsive by default. Prefer `.webp` files in `public/images/` and always add useful alt text.
