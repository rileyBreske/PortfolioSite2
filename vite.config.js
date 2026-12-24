import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = dirname(fileURLToPath(import.meta.url));

// Each page is its own HTML file, so deep links work on static hosting
// (Netlify) without redirect rules, and every page has its own metadata.
// dev/ is left out on purpose: it holds development tools that never ship.
const pages = {
  home: "index.html",
  poolShark: "work/pool-shark/index.html",
  rosterboss: "work/rosterboss/index.html",
  notFound: "404.html",
};

// Tags shared by every page, kept in one place. The inline script applies the
// saved theme before first paint so the page never flashes the wrong theme.
const sharedHead = `
    <meta name="color-scheme" content="dark light" />
    <meta name="theme-color" content="#0b0b0b" />
    <script>
      (function () {
        var t = null;
        try { t = localStorage.getItem("rb-theme"); } catch (e) {}
        var theme = t === "light" ? "light" : "dark";
        document.documentElement.dataset.theme = theme;
        document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#ececec" : "#0b0b0b";
      })();
    </script>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="preload" href="/fonts/space-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/plex-sans-latin.woff2" as="font" type="font/woff2" crossorigin />
    <meta property="og:site_name" content="Riley Breske" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="https://rileybreske.dev/og.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />`;

function sharedHeadPlugin() {
  return {
    name: "shared-head",
    transformIndexHtml: {
      order: "pre",
      handler: (html) => html.replace("<!-- shared-head -->", sharedHead.trim()),
    },
  };
}

export default defineConfig({
  plugins: [react(), sharedHeadPlugin()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(Object.entries(pages).map(([name, file]) => [name, resolve(root, file)])),
    },
  },
});
