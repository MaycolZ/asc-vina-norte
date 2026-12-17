// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },

  fonts: [
    {
      provider: fontProviders.local(),
      name: 'DM Sans',
      cssVariable: '--font-dm-sans',
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/DMSans-VariableFont.ttf'],
            weight: '100 1000',
            style: 'normal',
          },
          {
            src: ['./src/assets/fonts/DMSans-Italic-VariableFont.ttf'],
            weight: '100 1000',
            style: 'italic',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Lilita One',
      cssVariable: '--font-lilita-one',
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/LilitaOne-Regular.ttf'],
            weight: '100 1000',
            style: 'normal',
          },
        ],
      },
    },
  ],
});
