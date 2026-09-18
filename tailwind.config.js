export default defineConfig({
  css: {
    postcss: {
      plugins: {
        "@tailwindcss/postcss": {},
        autoprefixer: {},
      },
    },
  },
  // ...
})
