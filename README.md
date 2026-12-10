# Yahir Perez-Berrelleza — IT Portfolio

My personal portfolio website: who I am, my education and experience, the IT projects I've built, and the certifications I've earned.

**Live site:** _add your Netlify link here once it's published_

Built by hand with plain **HTML, CSS and JavaScript**. There's no framework and no build step.

## Features

- Responsive layout, designed for phones first, then tablet and desktop
- Animated network-mesh background (it pauses when the tab is hidden and stays still for visitors with reduced motion on)
- Hero terminal that types out an intro
- Education and Experience progress lines
- Certificate viewer popup with PDF preview and Credly / LinkedIn links
- Contact form (via Formspree)
- Keyboard and screen-reader friendly: skip link, focus styles, ARIA labels

## Project structure

```
├── index.html            Main page (all sections)
├── privacy.html          Privacy Policy
├── terms.html            Terms of Service
├── favicon.ico           Tab icon at the default address browsers check
├── contact/
│   └── contact.html      Contact page
├── projects/             One write-up page per project
│   ├── home-lab-network.html
│   ├── pc-rebuild.html
│   └── security-lab.html
├── assets/
│   ├── css/style.css     All styles
│   ├── js/script.js      All behavior
│   ├── icons/            Favicon, app icons, web manifest
│   ├── images/           Link-preview image (og-image.png)
│   └── certificates/     Certificate PDFs shown in the popup
└── docs/
    └── DOCUMENTATION.md  Full guide to every file, section and style
```

## Run it locally

Open `index.html` in a browser. That's all you need.

Some features, like the PDF check in the certificate popup, only behave exactly as they do online when the site runs from a local web server:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Publishing

The code lives on **GitHub**. **Netlify** hosts the live site and updates it automatically every time a change is pushed to GitHub.

### 1. Put the files on GitHub

1. Create a new repository on GitHub, for example `portfolio`. Don't add a README; this folder already has one.
2. Upload this folder's contents. The easiest way is **GitHub Desktop**: *File → Add local repository* → choose this folder → *Publish repository*.
3. The repository's front page should show `index.html`, `assets/`, `projects/` and this README. If everything is inside an extra folder, it was uploaded one level too deep.

### 2. Connect Netlify

1. On netlify.com, choose **Add new site → Import an existing project → GitHub**, then pick the repository.
2. Use these build settings. There's nothing to build: it's plain HTML.
   - **Branch to deploy:** `main`
   - **Base directory:** *(leave empty)*
   - **Build command:** *(leave empty)*
   - **Publish directory:** *(leave empty, or `.`)*
   - The `netlify.toml` file in this folder sets these automatically and overrides the dashboard, so even if Netlify pre-fills something like `dist` or `public`, the right folder is still published.
3. Click **Deploy**. After a minute the site is live at `https://<random-name>.netlify.app`.
4. Under **Site configuration → Change site name**, pick a better name, for example `yahir-perez-berrelleza`. The address becomes `https://yahir-perez-berrelleza.netlify.app`.

### 3. After the first deploy

- Every page's `og:image` tag must contain the site's real address (currently `https://yahirpb-it-portfolio.netlify.app/`), so shared links show the preview image. If the address ever changes, find and replace it across all files (VS Code: Ctrl+Shift+H).
- Paste the address into the **Live site** line at the top of this README.

### Updating the site

Edit the files, then commit and push to GitHub (in GitHub Desktop: *Commit to main* → *Push origin*). Netlify notices the push and republishes the site within a minute or so.

## Editing

See [`docs/DOCUMENTATION.md`](docs/DOCUMENTATION.md) for what every section, CSS block and script does, and step-by-step recipes for adding projects, certifications, schools and jobs.
