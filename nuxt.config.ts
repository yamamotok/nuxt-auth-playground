export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/test-utils', 'nuxt-auth-utils'],
  typescript: {
    typeCheck: true,
  },
  runtimeConfig: {
    oauth: {
      sample: {
        clientId: process.env.NUXT_OAUTH_SAMPLE_CLIENT_ID ?? '',
        clientSecret: process.env.NUXT_OAUTH_SAMPLE_CLIENT_SECRET ?? '',
        authorizationURL: process.env.NUXT_OAUTH_SAMPLE_AUTHORIZATION_URL ?? '',
        tokenURL: process.env.NUXT_OAUTH_SAMPLE_TOKEN_URL ?? '',
        userURL: process.env.NUXT_OAUTH_SAMPLE_USER_URL ?? '',
        redirectURL: process.env.NUXT_OAUTH_SAMPLE_REDIRECT_URL ?? '',
      },
    },
  },
})
