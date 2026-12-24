# goit-js-hw-11 · Image Search

GoIT **JavaScript** homework #11: an image search app powered by the
[Pixabay API](https://pixabay.com/api/docs/).

**Live page:** https://vladyslav-humenskyi.github.io/goit-js-hw-11/

## Features

- Search images by keyword (photos only, horizontal orientation, safe search).
- Gallery of cards with a preview and stats: Likes, Views, Comments, Downloads.
- Full-size image viewer in a lightbox with looped navigation.
- "Loading images, please wait..." indicator while a request is running; the
  Search button stays disabled until the request finishes.
- Notifications:
  - a warning when the query is empty or contains only spaces;
  - an error when nothing matches the query;
  - an error with details when the API request fails.
- Responsive layout: 3 columns on desktop, fewer on narrower screens, down to
  320 px.

## Tech stack

| Purpose              | Tool                                                                      |
| -------------------- | ------------------------------------------------------------------------- |
| Build and dev server | [Vite](https://vite.dev/)                                                 |
| HTTP requests        | [axios](https://axios-http.com/)                                          |
| Lightbox             | [GLightbox](https://biati-digital.github.io/glightbox/)                   |
| Notifications        | [iziToast](https://izitoast.marcelodolza.com/)                            |
| Font                 | [Montserrat](https://fonts.google.com/specimen/Montserrat) (Google Fonts) |
| Deployment           | GitHub Pages via GitHub Actions                                           |

## Project structure

```
src/
├── index.html              # markup: search form, loader, gallery
├── main.js                 # form submit handling, iziToast notifications
├── js/
│   ├── pixabay-api.js      # getImagesByQuery(query): request to Pixabay
│   └── render-functions.js # createGallery, clearGallery, showLoader, hideLoader
├── css/
│   └── styles.css          # styles from the Figma mockup, iziToast overrides
└── img/                    # icons for the error notification
```

## Running locally

Requires [Node.js](https://nodejs.org/) (LTS).

```bash
npm install       # install dependencies
npm run dev       # start the dev server, usually http://localhost:5173
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## Deployment

Every push to `main` runs the
[`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) workflow, which
builds the project and publishes `dist/` to GitHub Pages. In the repository
settings, **Settings → Pages → Source** must be set to **GitHub Actions**.
