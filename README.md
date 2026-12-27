# MZ.SEC — Cybersecurity Portfolio

Personal portfolio for Michał / `localhost.exe`, published with GitHub Pages.

## Features

- Responsive terminal-inspired layout with mobile navigation.
- English / Polish interface toggle.
- Filterable project cards linking to public repositories.
- TryHackMe profile badge embedded from TryHackMe.
- Scroll progress, active section navigation and reduced-motion-aware reveal effects.
- Keyboard skip link and visible focus states.

## Local preview

Open `index.html` in a browser, or serve the repository with any static HTTP server, for example:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

The TryHackMe badge is loaded from TryHackMe at runtime, so it requires an internet connection. No API key or build step is required.

## Deployment

GitHub Pages serves the static site from the configured repository branch.
