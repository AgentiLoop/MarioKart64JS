import { defineConfig } from 'vite';

// `vite build --mode web` (npm run build:web) is the hosted copy at mk64js.gokart.games/play/: it lands in
// website/public/play so `wrangler deploy` ships it with the site's static assets. Every texture tier goes online
// (same resolutions as the desktop apps); tools/build-web-assets.mjs copies public/mk64, mk64-hd, wii and title3d.
export default defineConfig(({ mode }) => mode === 'web'
  ? { plugins: [{ name: 'webp', transformIndexHtml: { order: 'post', handler: html => html.replace(/(src="\/play\/(?:mk64|title3d)[^"]*)\.png"/g, '$1.webp"') } }],
      base: '/play/', build: { outDir: 'website/public/play', emptyOutDir: true, copyPublicDir: false } }
  : { server: { watch: { ignored: ['**/.agent/**', '**/website/**'] } } });
