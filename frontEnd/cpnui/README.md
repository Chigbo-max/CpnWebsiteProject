# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## SEO build output

`npm run build` generates `dist/sitemap.xml` and `dist/robots.txt`, then prerenders each concrete public route declared in `src/router/routePaths.js` to static HTML. Install Puppeteer's Chrome when it is not downloaded during dependency installation:

```sh
npx puppeteer browsers install chrome
```

Parameterized blog and event routes are not included in the sitemap or prerender output because they need concrete slugs and IDs. Add those records to the build-time route source when they are available.
