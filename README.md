# MZ.SEC — Cybersecurity Portfolio

Personal portfolio for Michał / `localhost.exe`, published with GitHub Pages.

## Features

- Terminal-inspired responsive layout with accessible mobile navigation.
- English / Polish interface toggle.
- Selected security-lab and learning project summaries.
- Interactive skill-category explorer; it displays tools and learning areas rather than self-assigned proficiency scores.
- TryHackMe live badge linked to the `32bit.me` profile and other CTF / learning profiles.
- Learning roadmap with Pre Security, Cyber Security 101 and Advent of Cyber 2026 milestones.
- A single direct link to the public GitHub profile; individual repositories and repository feeds are intentionally not embedded in the portfolio.
- Scroll progress, active navigation, reduced-motion-aware reveal effects and keyboard focus states.


## Certificates

The portfolio includes three TryHackMe credentials, with issuer verification links:

| Credential | Type | Date | Duration |
|---|---|---:|---:|
| [Cyber Security 101](https://tryhackme.com/certificate/THM-XRYLKOI6GX) | Learning Path | 24 June 2026 | 45 h 23 min |
| [Pre Security](https://tryhackme.com/certificate/THM-WQSI8U7YQA) | Learning Path | 22 October 2025 | 7 h 38 min |
| [Advent of Cyber 2026](https://tryhackme.com/certificate/THM-UOJX8ERWZA) | Certificate of Completion | 1 January 2027 | Not stated |


## Local preview

Open `index.html` in a browser, or serve the repository with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

The TryHackMe badge is loaded directly from TryHackMe and requires an internet connection. No build step is required.

## Deployment

GitHub Pages serves the static site from the configured repository branch.
