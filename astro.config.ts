import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { AstroPWAIntegration } from "@vite-pwa/astro";

export default defineConfig({
    site: "https://salah-guide.developershihab.com",
    prefetch: { prefetchAll: true },
    build: {
        inlineStylesheets: "auto",
    },
    integrations: [
        react(),
        AstroPWAIntegration({
            registerType: "autoUpdate",
            manifest: {
                name: "Salah Guide",
                short_name: "Salah Guide",
                description:
                    "Every recitation of Salah step by step — Arabic, Bangla & English pronunciation and meaning.",
                id: "/salah",
                start_url: "/",
                scope: "/",
                display: "standalone",
                background_color: "#f5f9f7",
                theme_color: "#f5f9f7",
                icons: [
                    { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
                    { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
                    {
                        src: "/icons/maskable-192.png",
                        sizes: "192x192",
                        type: "image/png",
                        purpose: "maskable",
                    },
                    {
                        src: "/icons/maskable-512.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "maskable",
                    },
                ],
                shortcuts: [
                    { name: "Salah Steps", url: "/learn/salah" },
                    { name: "Short Surahs", url: "/learn/surahs" },
                    { name: "Pray along", url: "/pray" },
                    { name: "Prayer times", url: "/times" },
                ],
            },
            generateSW: {
                globPatterns: ["**/*.{html,js,css,svg,png,woff2}"],
                globIgnores: [
                    "**/*-{cyrillic,cyrillic-ext,greek,greek-ext,vietnamese}-*.woff2",
                    "og/**",
                ],
                navigateFallback: "/404",
                navigateFallbackDenylist: [/^\/(?:sitemap\.xml|robots\.txt|og\/|icons\/)/],
                ignoreURLParametersMatching: [/./],
                runtimeCaching: [
                    {
                        urlPattern: /\/audio\/.+\.mp3$/,
                        handler: "StaleWhileRevalidate",
                        options: {
                            cacheName: "audio",
                            cacheableResponse: { statuses: [200] },
                            rangeRequests: true,
                        },
                    },
                ],
            },
            experimental: {
                directoryAndTrailingSlashHandler: true,
            },
        }),
    ],
    vite: {
        plugins: [tailwindcss()],
    },
});
