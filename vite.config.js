import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from GitHub Pages at /el-ghawy-maritime-demo/ .
// Keep this base path so the public URL does not change.
export default defineConfig({
  plugins: [react()],
  base: '/el-ghawy-maritime-demo/',
});
