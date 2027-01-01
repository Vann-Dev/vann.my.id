---
title: "Markdown, motion, and a blog that stays simple"
description: "How this blog turns plain Markdown files into a fast, animated reading experience with Astro and GSAP."
pubDate: 2026-12-18
image: "/images/hero-3.jpg"
imageAlt: "The interior of a classic car seen through its windscreen"
tags:
  - Astro
  - GSAP
  - Notes
featured: false
draft: false
---

Writing should not require opening a page builder. For a personal site, the best publishing interface is usually a folder, a text file and a short list of metadata. This blog works that way: every post is a Markdown file inside `src/content/blog`.

The file name becomes the URL. The frontmatter supplies the title, description, date and tags. Everything else is ordinary Markdown.

```md
---
title: "A new note"
description: "A short summary for the index and search results."
pubDate: 2026-12-18
tags:
  - Astro
---

The post starts here.
```

## From file to route

Astro's content collections load the Markdown folder, validate each file against a schema and expose the entries to pages. A dynamic route creates one page per entry, so adding a file is enough to publish it.

The schema is intentionally small. Required fields should be the ones that make a post useful in a list: a title, a description and a publication date. Optional fields such as tags, an update date and a draft flag can wait until they are needed.

| Field | Purpose |
| --- | --- |
| `title` | The main label in the index and article header |
| `description` | Summary and metadata |
| `pubDate` | Sorting and publication metadata |
| `draft` | Keep work-in-progress posts out of production |

## Motion as progressive enhancement

The static HTML comes first. Headings have their real order, links work, and the article is readable even if JavaScript never loads. GSAP is only responsible for timing and response.

On the index, each post is a full-width row. Hovering or focusing it fills the row with ink, shifts the copy and sends the arrow forward. The list is also revealed as the page enters, so the first interaction feels connected to the page transition.

On an article, headings, paragraphs and code blocks enter when they approach the viewport. The table of contents watches the current section and moves its small indicator to match. Nothing loops forever. Nothing moves while the reader is trying to read it.

```js
const media = gsap.matchMedia();

media.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('[data-reveal]', {
    y: 20,
    autoAlpha: 0,
    stagger: 0.06,
    clearProps: 'transform,opacity,visibility',
  });
});
```

## Why not make it heavier?

A blog does not need a client-side framework to feel polished. It needs a fast document, a clear type scale and a few interactions with good timing. Keeping the content as files also means the writing can outlive the design. If the layout changes later, the posts are still there.

That balance is the point: a publishing workflow simple enough to stay out of the way, with an interface that still feels made by a person.
