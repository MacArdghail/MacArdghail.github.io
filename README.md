# macardghail.github.io

My personal site: who I am, what I'm working on, and the projects I've built.

**Live:** [macardghail.github.io](https://macardghail.github.io)

## Stack

- **Angular 20**, standalone components and signals
- **Prerendered to static HTML** with `@angular/ssr` (`outputMode: "static"`). Every route ships as real HTML, so it loads fast and search engines can read it without running JavaScript.
- **GitHub Pages**, deployed by a GitHub Actions workflow on every push to `main`

## Running locally

```bash
npm install
npm start        # dev server at http://localhost:4200
npm run build    # static build into docs/browser
```

## Project structure

```
src/app/
  home/          landing page: intro and project list
  about/         about page
  data/          project entries (title, description, links, tags)
public/          images, fonts and font licences
```

To add a project, add an entry to `src/app/data/projects.ts`.

## Fonts

All three typefaces are licensed under the SIL Open Font License 1.1. Their licence files are in `public/`.

- [Newsreader](https://github.com/productiontype/Newsreader) by Production Type
- [Hanken Grotesk](https://github.com/marcologous/hanken-grotesk) by Alfredo Marco Pradil
- [Inter](https://github.com/rsms/inter) by Rasmus Andersson
