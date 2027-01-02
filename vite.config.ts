import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { buildRobotsTxt, buildSitemapXml } from './src/seo/site.ts';

/** Emits robots.txt and sitemap.xml from the canonical SITE_URL at build time. */
function seoFilesPlugin(): Plugin {
  return {
    name: 'rss-seo-files',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: buildRobotsTxt() });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemapXml() });
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFilesPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
});
