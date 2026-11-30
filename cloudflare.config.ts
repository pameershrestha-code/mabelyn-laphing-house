import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'mabelyn-laphing-house',
    compatibilityDate: '2026-11-29',
    assets: {
      notFoundHandling: 'single-page-application',
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
})
