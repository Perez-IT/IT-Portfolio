# Yahir Perez-Berrelleza — IT Portfolio

The source code for my personal IT portfolio. I'm a high school Information Technology student (Class of 2027), and the site covers my education, work experience, networking projects and certifications.

**Live site:** <https://yahirpb-it-portfolio.netlify.app/>

## About the site

The site is written by hand in plain **HTML, CSS and JavaScript**, with no framework, libraries or build step. **Netlify** hosts it.

### Features

- **Responsive layout:** built for phones first, then scaled up to tablet and desktop.
- **Animated network-mesh background:** pauses when the tab is hidden and stays still for visitors who prefer reduced motion.
- **Hero terminal:** types out a short introduction.
- **Education and Experience timelines**, plus a progress track for my IT program.
- **Certificate viewer:** a popup that shows each certificate's PDF, with Credly and LinkedIn links where available.
- **Project write-ups:** each project has its own page with a diagram, configuration examples and downloadable files.
- **Contact form:** handled by Formspree.
- **Accessibility:** skip link, visible focus styles, ARIA labels and full keyboard navigation.
- **Search-engine ready:** meta and Open Graph tags, `robots.txt` and `sitemap.xml`.

## Projects

| Project | Skills | Folder |
|---|---|---|
| Corporate Network | Cisco Packet Tracer, VLANs, inter-VLAN routing, 802.1Q trunking | [`projects/corporate-network`](projects/corporate-network) |

Each project folder contains its web page, its diagram, the original lab file and a README describing the build.

## Repository structure

```
├── index.html              Home page: about, education, experience, skills, projects, certifications
├── privacy.html            Privacy Policy
├── terms.html              Terms of Service
├── contact/
│   └── contact.html        Contact page and form
├── projects/
│   └── corporate-network/  Project page, diagram, Packet Tracer file and README
├── assets/
│   ├── css/style.css       All styles
│   ├── js/script.js        All interactive behavior
│   ├── icons/              Favicon, app icons and web manifest
│   ├── images/             Link-preview image
│   └── certificates/       Certificate PDFs shown in the viewer
├── favicon.ico
└── robots.txt              Crawler rules for search engines
```

## Running it locally

Clone the repository and open `index.html` in a browser.

The certificate viewer and project pages work best when the site runs from a local web server, the same way it does online:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Contact

Use the [contact page](https://yahirpb-it-portfolio.netlify.app/contact/contact.html) on the live site, or connect with me on [LinkedIn](https://www.linkedin.com/in/yahir-perez-berrelleza/).
