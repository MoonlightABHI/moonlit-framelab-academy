# Deployment

## Static deployment

Build the app:

```bash
npm install
npm run build
```

Deploy the `dist/` directory.

## Vercel

1. Import the project.
2. Framework preset: Vite.
3. Build command: `npm run build`.
4. Output directory: `dist`.

## Netlify

1. Connect repo or drag/drop `dist`.
2. Build command: `npm run build`.
3. Publish directory: `dist`.

## Cloudflare Pages

1. Build command: `npm run build`.
2. Output directory: `dist`.

## GitHub Pages

1. Run `npm run build`.
2. Publish the `dist` folder using your preferred GitHub Pages workflow.
3. If deploying under a subpath, configure Vite `base` in `vite.config.ts`.

## Notes

The app is local-first. Browser storage is device/browser-specific. Export your progress JSON from Settings before clearing browser data or switching devices.
