import { defineConfig } from 'vitepress'

export default defineConfig({
  base: process.env.DOCS_BASE || '/',
  title: 'torbox-cleaner',
  description: 'Bulk-delete cloud items from your TorBox account.',
  cleanUrls: true,
  transformHtml: html => html.replace('<html ', '<html data-product="torbox-cleaner" '),
  head: [
    ['link', { rel: 'stylesheet', href: 'https://appz4fun.xbmc4lyfe.com/oxide/oxide.css' }],
    ['link', { rel: 'icon', href: 'https://appz4fun.xbmc4lyfe.com/assets/glyphs/torbox-cleaner.svg' }],
  ],
  themeConfig: {
    logo: { light: 'https://appz4fun.xbmc4lyfe.com/assets/glyphs/torbox-cleaner.svg', dark: 'https://appz4fun.xbmc4lyfe.com/assets/glyphs/torbox-cleaner-dark.svg' },
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'CLI reference', link: '/reference/cli' },
      { text: 'TorBox API', link: 'https://api-docs.torbox.app/' },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting started', link: '/guide/getting-started' },
          { text: 'Filtering', link: '/guide/filtering' },
          { text: 'Safety', link: '/guide/safety' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'CLI', link: '/reference/cli' },
          { text: 'API endpoints', link: '/reference/api' },
        ],
      },
    ],
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'On this page' },
  },
})
