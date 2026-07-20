import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  plugins: [pluginReact()],
  html: {
    title: 'Vantix — Your Success Partner in the Digital Era',
    meta: {
      description:
        'Vantix low code digital transformation platform — RPA, AI and computer vision powered enterprise solutions.',
    },
  },
  source: {
    entry: { index: './src/index.jsx' },
  },
});
