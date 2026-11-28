import type { TL, TLang } from "@/lib/i18n";

import { t, withLang } from "@/lib/i18n";

import type { TStep } from "@/types/salah";

export const langPaths = () => [{ params: { lang: undefined } }, { params: { lang: "bn" } }];

const abs = (site: URL, lang: TLang, path: string) => new URL(withLang(lang, path), site).href;

const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "$1");

export const breadcrumb = (site: URL, lang: TLang, name: TL, path: string) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        {
            "@type": "ListItem",
            position: 1,
            name: t("Salah Guide")[lang],
            item: abs(site, lang, "/salah"),
        },
        { "@type": "ListItem", position: 2, name: name[lang], item: abs(site, lang, path) },
    ],
});

export const howTo = (site: URL, lang: TLang, name: TL, description: TL, steps: TStep[]) => ({
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: name[lang],
    description: description[lang],
    inLanguage: lang,
    step: steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.title[lang],
        text: plain(s.intro?.map((x) => x[lang]).join(" ") ?? s.title[lang]),
        url: `${abs(site, lang, "/salah")}#${s.id}`,
    })),
});
