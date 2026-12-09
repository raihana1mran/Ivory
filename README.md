# IVORY — Premium Dental Implantology

Static one-page website (HTML, CSS, vanilla JS, GSAP + ScrollTrigger from cdnjs). No build step.

```
index.html
css/style.css
js/main.js
assets/implant.png
.github/workflows/pages.yml
```

## Deploy on GitHub Pages
1. Create a repository and push these files to the `main` branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push again (or run the workflow from the **Actions** tab). The site goes live at `https://<user>.github.io/<repo>/`.

Without Actions: set **Source** to **Deploy from a branch** → `main` / `(root)`.

## Local preview
`python3 -m http.server 8000` then open http://localhost:8000

## Notes
- All asset paths are relative, so it works under a repo sub-path.
- Animations respect `prefers-reduced-motion`.
- GSAP is loaded from cdnjs at 3.12.5.
