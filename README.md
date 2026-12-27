# MZ.SEC — Cybersecurity Portfolio

Personal portfolio for Michał / `localhost.exe`, published with GitHub Pages.

## Features

- Terminal-inspired responsive layout with accessible mobile navigation.
- English / Polish interface toggle.
- Curated showcase cards for original public projects and a live, read-only GitHub repository explorer.
- The live explorer excludes all forked repositories and supports repository search and language filtering.
- Public metrics count original public repositories, their stars and forks created from those original repositories.
- Interactive skill-category explorer; it displays tools and learning areas rather than self-assigned proficiency scores.
- TryHackMe live badge linked to the 32bit.me profile and other CTF / learning profiles.
- Learning roadmap with Pre Security and Cyber Security 101 marked complete.
- Research library featuring original Magcubic HY300 Pro firmware/recovery documentation and LeadCompass project material.
- Scroll progress, active navigation, reduced-motion-aware reveal effects and keyboard focus states.

## Live GitHub data

The repository browser calls the unauthenticated public GitHub REST endpoint:

`https://api.github.com/users/localhost-sec/repos?per_page=100&sort=updated&type=owner`

It sends no personal access token. The browser filters the API response to repositories with `fork: false`, so forks of other people's projects are never presented as original work. GitHub's unauthenticated API rate limits apply. If the API is unavailable, the page provides a direct link to the public repository profile.

## Local preview

Open `index.html` in a browser, or serve the repository with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

The TryHackMe badge is loaded directly from TryHackMe and requires an internet connection. No build step is required.

## Deployment

GitHub Pages serves the static site from the configured repository branch.
