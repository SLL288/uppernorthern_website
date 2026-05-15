# Upper Northern Minerals, Inc. Website

Professional corporate website for Upper Northern Minerals, Inc., built with React, Vite, and Tailwind CSS.

## Features

- Responsive one-page corporate website
- Sections for Home, About, Operations & Capabilities, Projects, Responsible Mining, and Contact
- Mining-industry tone focused on operational experience, geomatics, project support, and partnerships
- Replaceable logo and image asset folder at `public/assets`
- Static contact form ready for a form provider or backend endpoint

## Run Locally

```bash
npm install
npm run dev
```

Vite will print a local development URL, usually `http://localhost:5173/`.

## Build

```bash
npm run build
```

The production build is generated in `dist/`.

## Preview Production Build

```bash
npm run preview
```

## Deploy to Vercel

1. Push the project to a GitHub repository.
2. In Vercel, choose **Add New Project** and import the repository.
3. Use the default Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

## Deploy to GitHub Pages

1. Install the GitHub Pages helper:

```bash
npm install -D gh-pages
```

2. Add these scripts to `package.json`:

```json
{
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. If deploying to a repository subpath, set the Vite base path in `vite.config.js`:

```js
export default defineConfig({
  plugins: [react()],
  base: '/your-repository-name/',
})
```

4. Run:

```bash
npm run deploy
```

## Replacing Assets

Use `public/assets` for final logo files, project photos, maps, or document images. The current site uses remote professional field-operation imagery as placeholders so the visual tone is credible while final company-owned assets are prepared.

Suggested final assets:

- `public/assets/company-logo.png`
- `public/assets/hero-field-operation.jpg`
- `public/assets/west-africa-operation.jpg`
- `public/assets/exploration-mapping.jpg`

After adding final images, update the image URLs in `src/App.jsx`.
