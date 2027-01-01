import type { TLang } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { setLang } from "@/lib/lang";
import { useLang, usePick } from "@/lib/use-lang";
import { island } from "@/components/elements/island";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const langs = [
    { id: "en", name: t("English").en, short: "EN" },
    { id: "bn", name: t("Bangla").bn, short: t("Bangla").bn },
] as const;

export const LangSelect = island(() => {
    const lang = useLang();
    const pick = usePick();
    const current = langs.find((x) => x.id === lang)!;

    return (
        <Select<TLang> value={lang} modal={false} onValueChange={(id) => id && setLang(id)}>
            <SelectTrigger
                aria-label={`${pick(t("Interface language"))}: ${current.name}`}
                className="h-11 flex-none px-2 font-semibold text-primary hover:bg-accent max-[22rem]:gap-0.5 max-[22rem]:px-0.5"
            >
                <SelectValue>
                    <span className="sm:hidden">{current.short}</span>
                    <span className="max-sm:hidden">{current.name}</span>
                </SelectValue>
            </SelectTrigger>
            <SelectContent>
                {langs.map((x) => (
                    <SelectItem key={x.id} value={x.id} lang={x.id}>
                        {x.name}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
});
