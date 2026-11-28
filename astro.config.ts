import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    site: "https://salah-guide.developershihab.com",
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
