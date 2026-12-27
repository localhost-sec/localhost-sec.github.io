# MZ.SEC — Cybersecurity Portfolio

Personal portfolio for Michał / `localhost.exe`, published with GitHub Pages.

## Features

- Terminal-inspired responsive layout with accessible mobile navigation.
- English / Polish interface toggle.
- Curated project cards and a live, read-only public GitHub repository explorer.
- Public repository metrics (repository count, stars and forks), search and language/type filters.
- Interactive skill-category explorer; it displays tools and learning areas rather than self-assigned proficiency scores.
- TryHackMe live badge and linked CTF / learning profiles.
- Learning roadmap and research library linked to published OSINT and penetration-testing study repositories.
- Scroll progress, active navigation, reduced-motion-aware reveal effects and keyboard focus states.

## Live GitHub data

The repository browser calls the unauthenticated public GitHub REST endpoint:

`https://api.github.com/users/localhost-sec/repos?per_page=100&sort=updated&type=owner`

It sends no personal access token and only displays public repository metadata. GitHub's unauthenticated API rate limits apply. If the API is unavailable, the page provides a direct link to the public repository profile.

## Local preview

Open `index.html` in a browser, or serve the repository with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

The TryHackMe badge is loaded directly from TryHackMe and requires an internet connection. No build step is required.

## Deployment

GitHub Pages serves the static site from the configured repository branch.
