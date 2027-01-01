import type { MouseEvent } from "react";
import type { TL } from "@/lib/i18n";
import { contentsOpenStore } from "@/lib/dialogs";
import { t, withLang } from "@/lib/i18n";
import { useLang, usePick } from "@/lib/use-lang";
import { ChevronLeftIcon } from "@/components/icons/chevron-left-icon";
import { MenuIcon } from "@/components/icons/menu-icon";
import { SlidersIcon } from "@/components/icons/sliders-icon";
import { island } from "@/components/elements/island";
import { LangSelect } from "@/components/elements/lang-select";
import { Logo } from "@/components/elements/logo";
import { SettingsButton } from "@/components/elements/settings-button";
import { T } from "@/components/elements/t";
import { Button, buttonVariants } from "@/components/ui/button";

type TNavigation = {
    currentEntry: { index: number } | null;
    entries: () => { url: string | null }[];
};

const goBack = (href: string) => {
    const { navigation } = window as Window & { navigation?: TNavigation };
    const index = navigation?.currentEntry?.index ?? 0;
    const url = navigation?.entries()[index - 1]?.url;
    if (!url || new URL(url).pathname !== new URL(href).pathname) return false;
    history.back();
    return true;
};

type TProps = {
    heading?: TL;
    back?: { href: string; label: TL };
};

export const TopBar = island(({ heading, back }: TProps) => {
    const lang = useLang();
    const pick = usePick();

    const onBack = (e: MouseEvent<HTMLAnchorElement>) => {
        if (goBack(e.currentTarget.href)) e.preventDefault();
    };

    return (
        <header className="sticky top-0 z-20 bg-background/90 pt-[env(safe-area-inset-top)] backdrop-blur-lg in-data-[bar=focus]:hidden print:hidden">
            <div className="mx-auto flex h-14 max-w-2xl items-center gap-1 px-4 lg:max-w-5xl xl:max-w-6xl">
                <Button
                    type="button"
                    onClick={() => contentsOpenStore.set(true)}
                    aria-haspopup="dialog"
                    aria-label={pick(t("Contents"))}
                    variant="icon"
                    className="-ml-2.5"
                >
                    <MenuIcon size={22} />
                </Button>
                {back && (
                    <a
                        href={withLang(lang, back.href)}
                        onClick={onBack}
                        aria-label={pick(t("Back"))}
                        className={buttonVariants({ variant: "icon", className: "-mx-1.5" })}
                    >
                        <ChevronLeftIcon size={24} />
                    </a>
                )}
                <a
                    href={withLang(lang, "/")}
                    aria-label={pick(t("Salah Guide, home"))}
                    className="flex-none"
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
                        <h1 className="truncate text-xl font-bold tracking-tight max-[22rem]:text-sm max-[22rem]:leading-tight max-[22rem]:whitespace-normal">
                            <T t={heading} />
                        </h1>
                    )}
                    {!back && !heading && (
                        <p className="truncate text-lg font-bold tracking-tight">
                            <T t={t("Salah Guide")} />
                        </p>
                    )}
                </div>
                <LangSelect />
                <SettingsButton
                    className={buttonVariants({ variant: "icon", className: "-mr-2.5" })}
                >
                    <SlidersIcon size={20} />
                </SettingsButton>
            </div>
        </header>
    );
});
