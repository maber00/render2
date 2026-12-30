import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://www.render.com.co',
  output: 'static',
  devToolbar: { enabled: false },
  // Las fuentes se descargan al compilar y se sirven desde el propio sitio.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Raleway',
      cssVariable: '--fuente-titulos',
      weights: [400, 600, 900],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Arial', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Roboto',
      cssVariable: '--fuente-texto',
      weights: [300, 400, 500, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],
});
