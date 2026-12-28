# Works

Each project is one JSON file in this folder. Adding a file adds the project to `/works` and creates a detail page at `/works/<file-name>`.

```json
{
	"title": "New project",
	"year": "2025",
	"image": "/images/new-project.webp",
	"featured": true,
	"order": 3,
	"summary": "One sentence that describes the project.",
	"role": "Design and front-end development",
	"stack": ["Astro", "TypeScript"],
	"description": [
		"First paragraph about the project.",
		"Second paragraph about the project."
	],
	"gallery": ["/images/new-project-detail-1.webp"],
	"links": [{ "label": "Live site", "href": "https://example.com" }]
}
```

| Field | Required | Description |
| --- | --- | --- |
| `title` | yes | Project name shown in the list |
| `year` | yes | Year shown in the first column |
| `image` | yes | Preview image path from `public/` |
| `featured` | no | `true` also lists the project on the homepage. Defaults to `false`, so new projects appear only on `/works` until marked |
| `archived` | no | `true` shows an archived badge on the project. Defaults to `false` |
| `order` | no | Sort order for projects with the same year. Defaults to `0` |
| `summary` | no | Short sentence below the project title on `/works/<slug>` |
| `role` | no | Your role on the project |
| `stack` | no | List of tools shown on the detail page |
| `description` | no | List of overview paragraphs |
| `gallery` | no | List of extra image paths shown in a two-column grid |
| `diagrams` | no | List of static diagram IDs from `src/data/workDiagrams.ts`; shown as images on the case study |
| `links` | no | List of `{ "label", "href" }` links, such as a live site or repository |

Works are sorted by year, newest first, then by `order`.

The file name becomes the URL, so `new-project.json` lives at `/works/new-project`.
