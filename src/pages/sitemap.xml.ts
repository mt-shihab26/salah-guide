import type { APIRoute } from "astro";

import { legalPages } from "@/data/legal";
import { withLang } from "@/lib/i18n";

const paths = ["/", "/salah", "/surahs", "/times", "/pray", ...legalPages.map((p) => p.href)];

export const GET: APIRoute = ({ site }) => {
    const url = (p: string) => new URL(p, site).href;
    const links = (p: string) =>
        [
            `<xhtml:link rel="alternate" hreflang="en" href="${url(p)}"/>`,
            `<xhtml:link rel="alternate" hreflang="bn" href="${url(withLang("bn", p))}"/>`,
            `<xhtml:link rel="alternate" hreflang="x-default" href="${url(p)}"/>`,
        ].join("");
    const entries = paths.flatMap((p) =>
        [p, withLang("bn", p)].map((loc) => `<url><loc>${url(loc)}</loc>${links(p)}</url>`),
    );
    const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join("")}</urlset>`;
    return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
