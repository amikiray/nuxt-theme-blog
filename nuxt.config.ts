import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-27',
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: {
        lang: 'zh-CN',
      },
      meta: [
        { name: 'theme-color', content: '#FFEEEE' },
      ],
    },
  },
  content: {
    experimental: {
      sqliteConnector: 'native',
    },
    build: {
      markdown: {
        toc: {
          depth: 5,
          searchDepth: 5,
        },
        highlight: {
          theme: 'github-light',
          langs: [
            'js',
            'jsx',
            'json',
            'ts',
            'tsx',
            'vue',
            'css',
            'scss',
            'html',
            'bash',
            'shell',
            'md',
            'mdc',
            'yaml',
            'toml',
            'c',
            'cpp',
            'python',
            'go',
            'rust',
            'sql',
            'dockerfile',
            'nginx',
            'diff',
            'latex',
          ],
        },
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
})
