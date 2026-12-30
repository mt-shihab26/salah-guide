import { t, withLang } from "@/lib/i18n";

import { useLang } from "@/lib/island";

import { setLang } from "@/lib/lang";

import { CheckIcon } from "@/components/icons/check-icon";

import { FlagBdIcon } from "@/components/icons/flag-bd-icon";

import { FlagUsIcon } from "@/components/icons/flag-us-icon";

import { Menu } from "@/components/layouts/page-layout/menu";

type TProps = {
    path: string;
    className?: string;
    listId?: string;
    align?: "start" | "end";
    wide?: boolean;
};

const langs = [
    { id: "en", label: "English", Flag: FlagUsIcon },
    { id: "bn", label: t("Bangla").bn, Flag: FlagBdIcon },
] as const;

export const LangMenu = ({
    path,
    className,
    listId = "lang-menu-list",
    align = "end",
    wide = false,
}: TProps) => {
    const lang = useLang();
    const current = langs.find((l) => l.id === lang)!;
    return (
        <Menu
            label={t("Interface language")}
            listId={listId}
            align={align}
            className={className}
            buttonClass={wide ? "w-full gap-2 px-2.5" : "gap-2 px-2.5"}
            listClass="min-w-44"
            trigger={
                <>
                    <current.Flag size={20} />
                    {wide && (
                        <span className="flex-1 text-left" lang={lang}>
                            {current.label}
                        </span>
                    )}
                </>
            }
        >
            {(close) =>
                langs.map(({ id, label, Flag }) => (
                    <li key={id}>
                        <a
                            href={withLang(id, path)}
                            hrefLang={id}
                            lang={id}
                            data-menu-option
                            aria-current={id === lang ? "true" : undefined}
                            onClick={(e) => {
                                e.preventDefault();
                                close();
                                setLang(id);
                            }}
                            className="flex min-h-10 items-center gap-2.5 px-2.5 text-sm font-medium text-foreground no-underline hover:bg-accent focus-visible:bg-accent aria-[current]:text-primary"
                        >
                            <Flag size={20} />
                            <span className="flex-1">{label}</span>
                            {id === lang && <CheckIcon size={16} strokeWidth={2.5} />}
                        </a>
                    </li>
                ))
            }
        </Menu>
    );
};
