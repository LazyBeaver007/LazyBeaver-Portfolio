# LazyBeaver Portfolio

Source for Aditya Harshit's interactive AI/ML engineering portfolio.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The existing public deployment is at <https://lazybeaver-portfolio.vercel.app>. Local changes are not automatically deployed.

## Project structure

- `src/app.js` - content, case-file interactions, and navigation
- `src/new.css` - responsive visual system
- `public/assets/` - original game-inspired imagery and characters

`src/recovered-app.js` and `src/styles.css` remain as an archive of the previous version. The page now loads `app.js` and `new.css`.

