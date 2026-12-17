import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt'

export default defineConfig({
  site: 'https://taklaciguvercin5203.github.io/elektro',
  base: '/elektro/',
  head: [
  {
    tag: 'link',
    attrs: {
      rel: 'alternate',
      type: 'text/plain',
      href: '/elektro/llms.txt',
      title: 'llms.txt',
    },
  },
],
  integrations: [starlight({
    title: 'Elektronik',
    plugins: [starlightLlmsTxt()],
    favicon: '/houston.ico',
    defaultLocale: 'root',
    locales: {
      root: {
        label: 'Türkçe',
        lang: 'tr',
      },
    },
    tableOfContents: false,
    customCss: [
      './src/styles/custom.css',
    ],
    components: {
      Header: './src/components/Header.astro',
      PageTitle: './src/components/PageTitle.astro',
      Sidebar: './src/components/Sidebar.astro',
    },
    
    expressiveCode: {
      themes: ['github-dark', 'github-light'],
      styleOverrides: {
        borderRadius: '0.7rem',
        frames: {
          shadowColor: 'rgb(190, 55, 20)',
        },
      },
    },
  })],
});
