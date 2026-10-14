const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

module.exports = (phase) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  /** @type {import('next').NextConfig} */
  return {
    basePath: "/web",
    // Keep dev and prod artifacts separate so Fast Refresh never reuses a stale prod build.
    distDir: isDev ? ".next-dev" : ".next",
    i18n: {
      locales: ["en", "ar"],
      defaultLocale: "en",
      localeDetection: false,
    },
  };
};
