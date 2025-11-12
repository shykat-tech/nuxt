// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/main.scss"],

  runtimeConfig: {
    apiBase: "https://cms.mavi.co.design",
  },

  components: {
    dirs: [
      {
        path: "~/components/pages",
        global: true,
      },
      {
        path: "~/components/blocks",
        global: true,
      },
      {
        path: "~/components/ui",
        global: true,
      },
      "~/components",
    ],
  },

  modules: ["@nuxt/image", "@nuxt/fonts"],
  fonts: {
    families: [
      {
        name: "Manrope",
        provider: "google",
        weights: ["400", "500", "600", "700", "800"],
        styles: ["normal"],
        subsets: ["latin"],
      },
      {
        name: "Gloock",
        provider: "google",
        weights: ["400"],
        styles: ["normal"],
        subsets: ["latin"],
      },
    ],
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData:
            ' @use "@/assets/_variables.scss" as *; @use "@/assets/_mixins.scss" as *;',
        },
      },
    },
  },
});
