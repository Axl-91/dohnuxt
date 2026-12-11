import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],

  app: {
    head: {
      htmlAttrs: { lang: "en" },
      title: "D'ohNuxt · The Simpsons fan explorer",
      meta: [
        {
          name: "description",
          content:
            "A fan-made Simpsons explorer with characters, episodes, quotes and more.",
        },
        { name: "theme-color", content: "#0ea5e9" },
        { name: "format-detection", content: "telephone=no" },
      ],
    },
  },

  runtimeConfig: {
    // Server-only. Set NUXT_OMDB_API_KEY in .env to enable IMDb ratings.
    omdbApiKey: "",
    public: {
      apiBase: "https://thesimpsonsapi.com/api",
    },
  },

  image: {
    provider: "none",
    none: {},
    domains: ["cdn.thesimpsonsapi.com"],
  },

  routeRules: {
    "/**": {
      headers: {
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "SAMEORIGIN",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
      },
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  hooks: {
    // Vite 8.4 deprecates `css.devSourcemap` in favour of `dev.sourcemap.css`.
    // Nuxt still sets the old key, so migrate it before Vite resolves the config.
    "vite:extendConfig"(config) {
      const mutableConfig = config as {
        css?: { devSourcemap?: boolean };
        dev?: { sourcemap?: boolean | { js?: boolean; css?: boolean } };
      };

      if (
        !mutableConfig.css ||
        mutableConfig.css.devSourcemap === undefined
      ) {
        return;
      }

      const devSourcemap = mutableConfig.css.devSourcemap;
      mutableConfig.dev ??= {};

      const current = mutableConfig.dev.sourcemap;
      mutableConfig.dev.sourcemap =
        typeof current === "object" && current !== null
          ? { ...current, css: current.css ?? devSourcemap }
          : { js: current ?? true, css: devSourcemap };

      delete mutableConfig.css.devSourcemap;
    },
  },

  modules: ["@nuxt/eslint", "@nuxt/image", "@nuxt/test-utils", "@nuxt/ui"],
});
