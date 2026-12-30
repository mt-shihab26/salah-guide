import { t } from "@/lib/i18n";

import { setTheme, settingsStore } from "@/lib/settings";

import { useStore } from "@/lib/store";

import { CheckIcon } from "@/components/icons/check-icon";

import { MonitorIcon } from "@/components/icons/monitor-icon";

import { MoonIcon } from "@/components/icons/moon-icon";

import { SunIcon } from "@/components/icons/sun-icon";

import { T } from "@/components/elements/t";

import { Menu } from "@/components/layouts/page-layout/menu";

type TProps = {
    className?: string;
    listId?: string;
    align?: "start" | "end";
    wide?: boolean;
};

const themes = [
    { id: "system", label: t("System"), Icon: MonitorIcon },
    { id: "light", label: t("Light"), Icon: SunIcon },
    { id: "dark", label: t("Dark"), Icon: MoonIcon },
] as const;

export const ThemeMenu = ({
    className,
    listId = "theme-menu-list",
    align = "end",
    wide = false,
}: TProps) => {
    const theme = useStore(settingsStore, (s) => s.theme);
    return (
        <Menu
            label={t("Theme")}
            listId={listId}
            align={align}
            className={className}
            buttonClass={wide ? "w-full gap-2 px-2.5" : "gap-1 px-2"}
            listClass="min-w-40"
            trigger={
                <>
                    <MonitorIcon size={18} className="hidden in-data-[theme=system]:block" />
                    <SunIcon size={18} className="hidden in-data-[theme=light]:block" />
                    <MoonIcon size={18} className="hidden in-data-[theme=dark]:block" />
                    {wide && (
                        <span className="flex-1 text-left">
                            <T t={t("Theme")} />
                        </span>
                    )}
                </>
            }
        >
            {(close) =>
                themes.map(({ id, label, Icon }) => (
                    <li key={id}>
                        <button
                            type="button"
                            data-menu-option
                            aria-current={theme === id ? "true" : undefined}
                            onClick={() => {
                                close();
                                setTheme(id);
                            }}
                            className="group/opt flex min-h-10 w-full cursor-pointer items-center gap-2.5 px-2.5 text-sm font-medium text-foreground hover:bg-accent focus-visible:bg-accent aria-[current]:text-primary"
                        >
                            <Icon size={18} />
                            <span className="flex-1 text-left">
                                <T t={label} />
                            </span>
                            <CheckIcon
                                size={16}
                                strokeWidth={2.5}
                                className="invisible group-aria-[current]/opt:visible"
                            />
                        </button>
                    </li>
                ))
            }
        </Menu>
    );
};
