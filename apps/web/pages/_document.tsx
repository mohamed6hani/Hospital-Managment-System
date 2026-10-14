import { Html, Head, Main, NextScript } from "next/document";

// Runs before first paint so the stored/preferred theme is applied with no
// flash of the wrong colors. Kept dependency-free and wrapped in try/catch so a
// blocked localStorage (private mode) can never break the page. The storage key
// must match THEME_KEY in lib/theme.ts.
const themeInitScript = `(function () {
  try {
    var stored = window.localStorage.getItem("hms_theme_v1");
    var theme =
      stored === "light" || stored === "dark"
        ? stored
        : window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
})();`;

export default function Document() {
  return (
    <Html>
      <Head>
        <meta name="theme-color" content="#f3f5f8" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
