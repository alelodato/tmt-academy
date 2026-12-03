/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // Qui andranno i redirect 301 dagli URL del vecchio sito WordPress, ad esempio:
    // { source: "/vecchia-pagina", destination: "/nuova-pagina", permanent: true },
    return [];
  },
};

module.exports = nextConfig;
