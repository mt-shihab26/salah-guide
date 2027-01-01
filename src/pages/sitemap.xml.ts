import type { APIRoute } from "astro";

import { sitePaths } from "@/data/pages";
import { withLang } from "@/lib/i18n";

export const GET: APIRoute = ({ site }) => {
    const url = (p: string) => new URL(p, site).href;

    const links = (p: string) =>
        [
            `<xhtml:link rel="alternate" hreflang="en" href="${url(withLang("en", p))}"/>`,
            `<xhtml:link rel="alternate" hreflang="bn" href="${url(withLang("bn", p))}"/>`,
            `<xhtml:link rel="alternate" hreflang="x-default" href="${url(withLang("en", p))}"/>`,
        ].join("");

    const entries = sitePaths.flatMap((p) =>
        [withLang("en", p), withLang("bn", p)].map(
            (loc) => `<url><loc>${url(loc)}</loc>${links(p)}</url>`,
        ),
    );
    const xml = [
        `<?xml version="1.0" encoding="UTF-8"?>`,
        `<urlset`,
        ` xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"`,
        ` xmlns:xhtml="http://www.w3.org/1999/xhtml"`,
        `>`,
        ...entries,
        `</urlset>`,
    ].join("");

    return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
