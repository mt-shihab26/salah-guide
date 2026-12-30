import { legalPages, owner, ownerUrl } from "@/data/legal";

import { t, withLang } from "@/lib/i18n";

import { T } from "@/components/elements";

import { island, useLang, usePick } from "@/lib/island";

type TProps = {
    current: string;
};

export const Footer = island(({ current }: TProps) => {
    const lang = useLang();
    const pick = usePick();
    return (
        <footer className="border-t text-sm text-muted-foreground">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:px-6">
                <p>
                    <a
                        href={ownerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-foreground underline-offset-4 hover:underline"
                    >
                        {owner}
                        <span className="sr-only">
                            {" "}
                            (<T t={t("Opens in a new tab")} />)
                        </span>
                    </a>{" "}
                    · <T t={t("No rights reserved.")} />
                </p>
                <nav aria-label={pick(t("Legal"))} className="print:hidden">
                    <ul className="m-0 flex list-none flex-wrap gap-x-5 p-0">
                        {legalPages.map((p) => (
                            <li key={p.id}>
                                <a
                                    href={withLang(lang, p.href)}
                                    aria-current={current === p.id ? "page" : undefined}
                                    className="inline-block py-1.5 no-underline hover:text-foreground hover:underline aria-[current=page]:font-medium aria-[current=page]:text-foreground"
                                >
                                    <T t={p.footerLabel ?? p.label} />
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </footer>
    );
});
