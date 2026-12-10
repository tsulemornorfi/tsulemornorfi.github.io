# Personal portfolio

A minimal, responsive portfolio using React, TypeScript, Vite, and Tailwind CSS.

## Portfolio setup

Run `npm install` and `npm run dev` to start locally.

- Edit `src/data/portfolio.ts` to update the introduction, projects, experience,
  education, skills, and contact details adapted from the resume.
- Set `email` to display a working contact link.
- Replace `public/resume.pdf` to update the resume downloaded from the introduction.
- Add an optional `url` to each project to display its “View project” link.
- Update each project's `technologies` list to change its technology tags.
- Add `src/assets/profile.jpg` for the introduction photo. The page automatically
  imports `profile.jpg`, `profile.jpeg`, `profile.png`, `profile.webp`, or
  `profile.avif`; keep just one of these files. Initials appear until a photo is added.
- Edit `src/App.tsx` for page structure and `src/assets/index.css` for styling.
- Update the title and description in `index.html` when personalizing the site.

Run `npm run lint` to check the code, `npm run build` to produce `dist/`, and
`npm run preview` to preview the production build.

## Publish to GitHub Pages

The workflow in `.github/workflows/deploy.yml` installs dependencies with `npm ci`,
lints and builds the site, then publishes `dist/` to GitHub Pages on every push to
`master`. You can also start it manually from the repository's Actions tab.

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Commit and push the portfolio and workflow to `master`.

After a successful deployment, the site will be available at
<https://tsulemornorfi.github.io/>. The default Vite base path (`/`) is correct for
this repository. No deployment secret is needed; the workflow uses GitHub's
built-in token.

See the [Vite GitHub Pages deployment guide](https://vite.dev/guide/static-deploy.html#github-pages).

## Original template notes

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
