# MZ.SEC — Cybersecurity Portfolio

Personal portfolio for Michał / `localhost.exe`, published with GitHub Pages.

## Features

- Terminal-inspired responsive layout with accessible mobile navigation.
- English / Polish interface toggle.
- Selected security-lab and learning project summaries.
- Interactive skill-category explorer; it displays tools and learning areas rather than self-assigned proficiency scores.
- TryHackMe live badge linked to the `32bit.me` profile and other CTF / learning profiles.
- Learning roadmap with Pre Security and Cyber Security 101 marked complete.
- A single direct link to the public GitHub profile; individual repositories and repository feeds are intentionally not embedded in the portfolio.
- Scroll progress, active navigation, reduced-motion-aware reveal effects and keyboard focus states.

## Local preview

Open `index.html` in a browser, or serve the repository with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

The TryHackMe badge is loaded directly from TryHackMe and requires an internet connection. No build step is required.

## Deployment

GitHub Pages serves the static site from the configured repository branch.
