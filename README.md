# ASBC Website (Multilingual)

This is a static website for **Association Santa Basketball Club (ASBC)**, ready to host on GitHub Pages.

## Structure

```
asbc-website-multilang-full/
├── index.html
├── css/style.css
├── js/main.js
├── assets/* (logo and images)
└── articles/*.html
```

## How to publish on GitHub Pages

1. Create a new GitHub repository (e.g. `asbc-website`).
2. Commit and push this project to the `main` branch.

### Option A — Serve from `main` branch (root)
- Go to repository **Settings > Pages**.
- Under **Build and deployment**, choose **Deploy from a branch**.
- Select **Branch: main** and **Folder: / (root)**.
- Save — GitHub will publish at `https://<username>.github.io/<repo-name>/`.

### Option B — Serve from `gh-pages` branch
- Install `git` and `gh-pages` deploy tools, or create a `gh-pages` branch and push built files there.
- In Settings > Pages, choose **Branch: gh-pages** and **Folder: / (root)**.

## Notes
- Replace placeholder images in `assets/` with real images (logo-asbc.jpg, news1.jpg...).
- If you want a custom domain, add a `CNAME` file and configure DNS.
- For contact form handling, use a service (Formspree, Netlify Forms) or add a backend.

## Local preview
Open `index.html` in your browser to preview locally.

---

Need help pushing to GitHub? Tell me your OS (Windows/macOS/Linux) and I'll give step-by-step commands.
# asbc-website
