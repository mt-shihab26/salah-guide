import type { TLang, TText } from "@/lib/i18n";

import { mini } from "@/data/format";
import { useLang } from "@/lib/use-lang";

type TProps = {
    t: TText;
    md?: boolean;
    lang?: TLang;
};

export const T = ({ t, md, lang: given }: TProps) => {
    const outer = useLang();
    const lang = given ?? outer;
    const text = typeof t === "string" ? t : t[lang];
    const langAttr = typeof t !== "string" && lang === "bn" ? "bn" : undefined;
    if (md) return <span lang={langAttr} dangerouslySetInnerHTML={{ __html: mini(text) }} />;
    return typeof t === "string" ? text : <span lang={langAttr}>{text}</span>;
};
