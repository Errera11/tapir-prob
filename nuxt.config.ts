import { AppRoutes } from './src/shared/constants/app-routes'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxtjs/i18n', '@pinia/nuxt', '@peterbud/nuxt-query', '@vueuse/nuxt'],
  ssr: true,

  components: {
    dirs: [
      {
        path: '@/',
        pattern: [
          'app/**/*.vue',
          'entities/**/*.vue',
          'features/**/*.vue',
          'shared/**/*.vue',
          'widgets/**/*.vue'
        ],
        pathPrefix: false
      }
    ]
  },

  imports: {
    dirs: [
      'app/**/*.ts',
      'entities/**/*.ts',
      'features/**/*.ts',
      'shared/**/*.ts',
      'widgets/**/*.ts'
    ]
  },

  devtools: { enabled: false },

  app: {
    head: {
      htmlAttrs: {
        'data-theme': 'default'
      }
    }
  },

  css: ['@/app/styles/index.scss'],

  runtimeConfig: {
    public: {
      apiUrl: ''
    }
  },

  dir: {
    layouts: 'app/layouts/ui',
    pages: 'pages'
  },

  srcDir: 'src/',

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData:
            '@use "@/app/styles/_colors.scss" as *; \
          @use "@/app/styles/_media.scss" as *; \
          @use "@/app/styles/_layouts.scss" as *; \
          @use "@/app/styles/fonts.scss" as *; \
          @use "@/app/styles/vars.scss" as *;'
        }
      }
    }
  },

  typescript: {
    typeCheck: true
  },

  i18n: {
    vueI18n: '@/shared/i18n/i18n.config.ts'
  },

  nuxtQuery: {
    autoImports: ['useQuery', 'useMutation', 'useQueryClient', 'useInfiniteQuery']
  },

  routeRules: {
    [AppRoutes.catalog]: { swr: true, prerender: true }
  }
})
