import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The client bundle is only the small progressive-enhancement script (theme toggle,
// copy-email) plus CSS. Pages are rendered to static HTML at build time by
// src/entry-server.tsx + scripts/prerender.mjs. In `npm run dev` the app is rendered
// in the browser instead (see src/main.ts), so editing feels like a normal React app.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    // Images are imported by the page components, which only the SSR build sees.
    // Emit them there too; prerender.mjs copies them into dist/assets.
    ssrEmitAssets: true,
  },
});
