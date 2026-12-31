import type { MouseEvent } from "react";

import type { TL } from "@/lib/i18n";

import { goBack } from "@/lib/go-back";

import { t, withLang } from "@/lib/i18n";

import { island, useLang, usePick } from "@/lib/island";

import { setLang } from "@/lib/lang";

import { iconBtn } from "@/lib/ui";

import { ChevronLeftIcon } from "@/components/icons/chevron-left-icon";

import { SlidersIcon } from "@/components/icons/sliders-icon";

import { Logo } from "@/components/elements/logo";

import { SettingsButton } from "@/components/elements/settings-button";

import { T } from "@/components/elements/t";

type TProps = {
    path: string;
    heading?: TL;
    back?: { href: string; label: TL };
};

export const TopBar = island(({ path, heading, back }: TProps) => {
    const lang = useLang();
    const pick = usePick();
    const other = lang === "bn" ? "en" : "bn";

    const onBack = (e: MouseEvent<HTMLAnchorElement>) => {
        if (goBack(e.currentTarget.href)) e.preventDefault();
    };

    return (
        <header className="sticky top-0 z-20 bg-background/90 pt-[env(safe-area-inset-top)] backdrop-blur-lg in-data-[bar=focus]:hidden print:hidden">
            <div className="mx-auto flex h-14 max-w-2xl items-center gap-1 px-4 lg:max-w-5xl xl:max-w-6xl">
                {back ? (
                    <a
                        href={withLang(lang, back.href)}
                        onClick={onBack}
                        aria-label={pick(t("Back"))}
                        className={`${iconBtn} -ml-3`}
                    >
                        <ChevronLeftIcon size={24} />
                    </a>
                ) : (
                    !heading && <Logo size={32} />
                )}
                <div className="min-w-0 flex-1">
                    {back && (
                        <p className="truncate text-sm font-semibold text-muted-foreground">
                            <T t={back.label} />
                        </p>
                    )}
                    {!back && heading && (
                        <h1 className="truncate text-2xl font-bold tracking-tight">
                            <T t={heading} />
                        </h1>
                    )}
                    {!back && !heading && (
                        <p className="truncate pl-2 text-lg font-bold tracking-tight">
                            <T t={t("Salah Guide")} />
                        </p>
                    )}
                </div>
                {!back && (
                    <a
                        href={withLang(other, path)}
                        hrefLang={other}
                        lang={other}
                        onClick={(e) => {
                            e.preventDefault();
                            setLang(other);
                        }}
                        className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-primary no-underline hover:bg-accent"
                    >
                        {other === "bn" ? t("Bangla").bn : t("English").en}
                    </a>
                )}
                <SettingsButton className={`${iconBtn} -mr-2.5`}>
                    <SlidersIcon size={20} />
                </SettingsButton>
            </div>
        </header>
    );
});
