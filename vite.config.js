import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';

function remarkCodeMetastring() {
  return (tree) => {
    const visit = (node) => {
      if (node.type === 'code') {
        node.data = node.data || {};
        node.data.hProperties = node.data.hProperties || {};
        node.data.hProperties.metastring = node.meta || '';
      }
      if (Array.isArray(node.children)) node.children.forEach(visit);
    };
    visit(tree);
  };
}

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/lwy/' : '/',
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        providerImportSource: '@mdx-js/react',
        remarkPlugins: [remarkGfm, remarkCodeMetastring],
        rehypePlugins: [rehypeSlug],
      }),
    },
    react(),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          icons: ['lucide-react'],
          highlight: ['highlight.js/lib/core'],
        },
      },
    },
  },
});
