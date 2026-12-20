# Responsive Internship Board

A responsive internship listing interface built with semantic HTML, CSS, and vanilla JavaScript. No frontend framework or build step is required.

## Features

- Responsive layout for mobile, tablet, and desktop.
- Internship cards rendered from reusable JSON data.
- Live keyword search across role, company, domain, and description.
- Domain and work-type filters, plus a clear-filters action.
- Accessible form labels, semantic landmarks, skip link, keyboard focus styles, and live status announcements.
- Empty-results state and data-loading error state.
- Reduced-motion preference support.

## Project structure

```text
responsive-internship-board/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── data/
│   └── internships.json
└── README.md
```

## Run locally

Because the page loads JSON with `fetch()`, open it through a local web server rather than directly as a `file://` page.

### Option 1: Python

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

### Option 2: VS Code

Install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

## Customize the internship data

Edit `data/internships.json`. Each record uses these fields:

- `id`
- `role`
- `company`
- `domain`
- `type` (`Remote`, `Hybrid`, or `On-site`)
- `duration`
- `stipend`
- `description`

The domain filter is generated from the data automatically.

## Deploy with GitHub Pages

1. Create a **public** repository on GitHub, for example `responsive-internship-board`.
2. Upload all project files and folders, keeping the same structure.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. Copy the public URL shown in the Pages section.
7. Open that URL in a private/incognito browser window and test search, filters, and mobile layout.

## Submission checklist

- [ ] Public GitHub repository contains the complete source code.
- [ ] Deployed preview URL opens without signing in.
- [ ] Search works for role, company, and keyword.
- [ ] Domain and work-type filters work together.
- [ ] Clear filters restores all listings.
- [ ] A search with no matches shows the empty state.
- [ ] Keyboard users can reach and operate all controls.
- [ ] Layout works at phone, tablet, and desktop widths.
- [ ] Add screenshots of the running website to this repository (for example, `screenshots/desktop.png` and `screenshots/mobile.png`) and link them here if your task evaluator requires README screenshots.

## Important

The included internship listings are fictional sample data for demonstrating the interface. Replace them with any records or API data required by your official project brief before final submission.
