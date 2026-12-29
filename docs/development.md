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

The text of the home page is in `src/content.js`, except the introductions, which are in `src/App.jsx`. To add a project, edit `src/projects-content.js` and put its screenshot in `src/assets/`.

## Branches

- `master` is what is published.
- Each change gets a short branch from `master`: `feat/…`, `fix/…`, `content/…` or `chore/…`.
- The branch is merged to `master` through a pull request, then deleted.
- Each release is tagged on `master`: `v1.0.0`, `v1.1.0`…

## Publishing

Run `npm run build` on `master` and upload the contents of `dist/` to the public folder of the hosting.
