import type { TL, TLang } from "@/lib/i18n";
import { t, withLang } from "@/lib/i18n";

export const langPaths = () => [undefined, "en", "bn"].map((lang) => ({ params: { lang } }));

const abs = (site: URL, lang: TLang, path: string) => new URL(withLang(lang, path), site).href;

export const breadcrumb = (site: URL, lang: TLang, name: TL, path: string) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        {
            "@type": "ListItem",
            position: 1,
            name: t("Salah Guide")[lang],
            item: abs(site, lang, "/"),
        },
        { "@type": "ListItem", position: 2, name: name[lang], item: abs(site, lang, path) },
    ],
});
