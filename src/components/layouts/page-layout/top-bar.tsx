import type { MouseEvent } from "react";

import type { TL } from "@/lib/i18n";

import { cx } from "@/lib/cx";

import { contentsOpenStore } from "@/lib/dialogs";

import { goBack } from "@/lib/go-back";

import { t, withLang } from "@/lib/i18n";

import { island, useLang, usePick } from "@/lib/island";

import { setLang } from "@/lib/lang";

import { iconBtn, pageWidth } from "@/lib/ui";

import { ChevronLeftIcon } from "@/components/icons/chevron-left-icon";

import { MenuIcon } from "@/components/icons/menu-icon";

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
            <div className={`mx-auto flex h-14 items-center gap-1 px-4 ${pageWidth.wide}`}>
                <button
                    type="button"
                    onClick={() => contentsOpenStore.set(true)}
                    aria-haspopup="dialog"
                    aria-label={pick(t("Contents"))}
                    className={`${iconBtn} -ml-2.5`}
                >
                    <MenuIcon size={22} />
                </button>
                {back && (
                    <a
                        href={withLang(lang, back.href)}
                        onClick={onBack}
                        aria-label={pick(t("Back"))}
                        className={`${iconBtn} -mx-1.5`}
                    >
                        <ChevronLeftIcon size={24} />
                    </a>
                )}
                <a
                    href={withLang(lang, "/")}
                    aria-label={pick(t("Salah Guide, home"))}
                    className="flex-none rounded-lg"
                >
                    <Logo size={30} />
                </a>
                {(back || heading) && (
                    <span
                        className="flex-none pl-1.5 text-lg text-muted-foreground/60"
                        aria-hidden="true"
                    >
                        /
                    </span>
                )}
                <div className="min-w-0 flex-1 pl-1.5">
                    {back && (
                        <p className="truncate text-sm font-semibold text-muted-foreground">
                            <T t={back.label} />
                        </p>
                    )}
                    {!back && heading && (
                        <h1 className="truncate text-xl font-bold tracking-tight">
                            <T t={heading} />
                        </h1>
                    )}
                    {!back && !heading && (
                        <p className="truncate text-lg font-bold tracking-tight">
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
                        className={cx(
                            "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-primary no-underline hover:bg-accent",
                            heading && "max-[24rem]:hidden",
                        )}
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
