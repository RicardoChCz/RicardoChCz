# Development

The site is a static page built with [Vite](https://vite.dev/) and React. It needs Node 22 or later.

```sh
npm install
npm run dev      # local server with live reload
npm test         # tests of the topology code
npm run build    # writes the site to dist/
npm run preview  # serves dist/ locally
```

There are two pages: the home page (`index.html`) and the projects page (`projects/index.html`).

The text of the home page is in `src/content.js`, except the introductions, which are in `src/App.jsx`. To add a project, edit `src/projects-content.js` and put its screenshot in `src/assets/`. To update the resume, replace `public/Ricardo-Chavez-Resume.pdf` and keep the file name.

## Branches

- `master` is what is published.
- Each change gets a short branch from `master`: `feat/…`, `fix/…`, `content/…` or `chore/…`.
- The branch is merged to `master` through a pull request, then deleted.
- Each release is tagged on `master`: `v1.0.0`, `v1.1.0`…

## Publishing

The site is hosted at Rogohosting. Publish from `master`, after merging:

```sh
git switch master && git pull
npm ci && npm test && npm run build
cd dist && zip -r ../site.zip . && cd ..
```

1. In the hosting panel, open the file manager and find the public folder of ricardochcz.com (in cPanel it is usually `public_html`).
2. Download a backup of that folder.
3. Upload `site.zip` there and extract it. `index.html` must sit directly in the public folder, not in `dist/`.
4. Delete `site.zip` and what is left of the previous build. Keep every folder that belongs to `blog.ricardochcz.com` or `demo.ricardochcz.com`, and hidden files such as `.htaccess`.
5. Open the site in a private window. Check the home page, `/projects/` and the resume.

To go back, restore the backup.
