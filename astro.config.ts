import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    site: "https://example.com",
    build: {
        inlineStylesheets: "always",
    },
    redirects: {
        "/": "/salah",
    },
    vite: {
        plugins: [tailwindcss()],
    },
});
