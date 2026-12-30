import type { ReactNode } from "react";

import type { TL } from "@/lib/i18n";

import { useEffect, useRef } from "react";

import { layers } from "@/data/layers";

import { closeOnBackdrop, settingsOpenStore } from "@/lib/dialogs";

import { t } from "@/lib/i18n";

import { island, useLang, usePick } from "@/lib/island";

import { setLang } from "@/lib/lang";

import {
    LAYER_KEYS,
    PRESETS,
    resetSettings,
    setGender,
    settingsStore,
    setTheme,
    updateSettings,
} from "@/lib/settings";

import { useStore } from "@/lib/store";

import { btnOutline, btnPrimary, iconBtn } from "@/lib/ui";

import { CloseIcon } from "@/components/icons/close-icon";

import { T } from "@/components/elements/t";

import { AppSection } from "@/components/layouts/page-layout/app-section";

import { Segmented } from "@/components/layouts/page-layout/segmented";

import { SizeRange } from "@/components/layouts/page-layout/size-range";

import { SwitchRow } from "@/components/layouts/page-layout/switch-row";

type TProps = {
    cardKeys?: boolean;
};

type TGroupProps = {
    title: TL;
    children: ReactNode;
};

const presets = [
    { id: "all", label: t("Show all") },
    { id: "ar", label: t("Arabic only") },
    { id: "bn", label: t("Bangla") },
    { id: "en", label: t("English") },
];
const extras = [
    { id: "labels", label: t("Labels"), sub: t("“Arabic”, “Bangla pronunciation” …") },
    {
        id: "instructions",
        label: t("Instructions"),
        sub: t("“Say Allahu Akbar and bow down”"),
    },
    {
        id: "illustrations",
        label: t("Illustrations"),
        sub: t("A drawing of the posture on each step"),
    },
] as const;
const uiLangs = [
    { id: "en", label: "English", lang: "en" },
    { id: "bn", label: t("Bangla").bn, lang: "bn" },
] as const;
const genders = [
    { id: "both", label: t("Both") },
    { id: "men", label: t("Men") },
    { id: "women", label: t("Women") },
] as const;
const themes = [
    { id: "system", label: t("System") },
    { id: "light", label: t("Light") },
    { id: "dark", label: t("Dark") },
] as const;
const sizes = [
    { id: "ar", label: t("Arabic size"), min: 80, max: 180, step: 10 },
    { id: "pr", label: t("Pronunciation size"), min: 80, max: 160, step: 10 },
    { id: "tx", label: t("Reading text size"), min: 90, max: 140, step: 5 },
] as const;

const Key = ({ children }: { children: string }) => (
    <kbd className="border bg-muted px-1 font-sans">{children}</kbd>
);

const Group = ({ title, children }: TGroupProps) => (
    <fieldset className="m-0 border-0 border-b px-5 py-4">
        <legend className="float-left mb-3 w-full p-0 text-sm font-semibold [&+*]:clear-both">
            <T t={title} />
        </legend>
        {children}
    </fieldset>
);

export const Settings = island(({ cardKeys = false }: TProps) => {
    const lang = useLang();
    const pick = usePick();
    const settings = useStore(settingsStore);
    const request = useStore(settingsOpenStore);
    const dialog = useRef<HTMLDialogElement>(null);
    const oneLayer = LAYER_KEYS.filter((k) => settings.layers[k]).length === 1;

    useEffect(() => {
        if (request && !dialog.current?.open) dialog.current?.showModal();
    }, [request]);

    const onClose = () => {
        const opener = settingsOpenStore.get()?.opener;
        settingsOpenStore.set(null);
        opener?.focus();
    };

    return (
        <dialog
            ref={dialog}
            id="settings"
            onClick={closeOnBackdrop}
            onClose={onClose}
            className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(24rem,92vw)] max-w-none border-0 border-l border-sidebar-border bg-sidebar p-0 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-sidebar-foreground shadow-lg not-open:translate-x-full backdrop:bg-black/50 not-open:backdrop:opacity-0 motion-safe:transition-[opacity,translate,overlay,display] motion-safe:transition-discrete motion-safe:duration-250 motion-safe:ease-out motion-safe:backdrop:transition-[opacity,overlay,display] motion-safe:backdrop:transition-discrete motion-safe:backdrop:duration-200 motion-safe:backdrop:ease-out starting:open:translate-x-full starting:open:backdrop:opacity-0 print:hidden"
            aria-labelledby="settings-title"
        >
            <form method="dialog" className="scrollbar-slim flex h-full flex-col overflow-y-auto">
                <header className="sticky top-0 z-10 flex min-h-15 items-center justify-between gap-4 border-b border-sidebar-border bg-sidebar pr-2 pl-5">
                    <h2 id="settings-title" className="text-lg font-semibold tracking-tight">
                        <T t={t("Display settings")} />
                    </h2>
                    <button
                        className={iconBtn}
                        value="close"
                        aria-label={pick(t("Close settings"))}
                    >
                        <CloseIcon size={20} />
                    </button>
                </header>
                <p className="hidden border-b border-sidebar-border px-5 py-3 text-xs text-muted-foreground sm:block">
                    <T t={t("Shortcuts:")} />{" "}
                    {cardKeys && (
                        <>
                            <Key>J</Key> / <Key>K</Key> <T t={t("next / previous step ·")} />{" "}
                            <Key>Z</Key> <T t={t("zen mode")} /> ·{" "}
                        </>
                    )}
                    <Key>P</Key> <T t={t("practice mode")} />
                </p>

                <Group title={t("Interface language")}>
                    <Segmented name="ui-lang" value={lang} options={uiLangs} onChange={setLang} />
                </Group>

                <Group title={t("Show posture for")}>
                    <Segmented
                        name="gender"
                        value={settings.gender}
                        options={genders}
                        onChange={setGender}
                    />
                    <p className="mt-2 text-xs text-muted-foreground">
                        <T
                            t={t(
                                "Some postures differ for men and women. You can also change this on a card.",
                            )}
                        />
                    </p>
                </Group>

                <Group title={t("Show on each recitation")}>
                    <div
                        className="mb-3 flex flex-wrap gap-1.5"
                        role="group"
                        aria-label={pick(t("Quick presets"))}
                    >
                        {presets.map((p) => (
                            <button
                                key={p.id}
                                type="button"
                                onClick={() => updateSettings({ layers: PRESETS[p.id] })}
                                aria-pressed={LAYER_KEYS.every(
                                    (k) => PRESETS[p.id][k] === settings.layers[k],
                                )}
                                className="min-h-8 cursor-pointer border border-input bg-background px-3 text-[0.8rem] font-medium shadow-xs hover:bg-accent aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                            >
                                <T t={p.label} />
                            </button>
                        ))}
                    </div>
                    <ul className="m-0 list-none divide-y border p-0">
                        {layers.map((l) => {
                            const on = settings.layers[l.key];
                            const lastOne = oneLayer && on;
                            return (
                                <SwitchRow
                                    key={l.key}
                                    label={l.label}
                                    checked={on}
                                    disabled={lastOne}
                                    describedBy={lastOne ? "layer-hint" : undefined}
                                    onChange={(checked) =>
                                        updateSettings({
                                            layers: { ...settings.layers, [l.key]: checked },
                                        })
                                    }
                                />
                            );
                        })}
                    </ul>
                    <p
                        className="mt-2 text-[0.82rem] text-primary empty:mt-0"
                        id="layer-hint"
                        aria-live="polite"
                    >
                        {oneLayer && <T t={t("At least one layer must stay visible.")} />}
                    </p>
                </Group>

                <Group title={t("Extras")}>
                    <ul className="m-0 list-none divide-y border p-0">
                        {extras.map((x) => (
                            <SwitchRow
                                key={x.id}
                                label={x.label}
                                sub={x.sub}
                                checked={settings[x.id]}
                                onChange={(checked) => updateSettings({ [x.id]: checked })}
                            />
                        ))}
                    </ul>
                </Group>

                <Group title={t("Text size")}>
                    <div>
                        {sizes.map(({ id, ...size }) => (
                            <SizeRange
                                key={id}
                                {...size}
                                id={`${id}-size`}
                                value={settings[id]}
                                onChange={(value) => updateSettings({ [id]: value })}
                            />
                        ))}
                    </div>
                </Group>

                <Group title={t("Theme")}>
                    <Segmented
                        name="theme"
                        value={settings.theme}
                        options={themes}
                        onChange={setTheme}
                    />
                </Group>

                <Group title={t("App & offline")}>
                    <AppSection />
                </Group>

                <footer className="sticky bottom-0 flex justify-between gap-2.5 border-t border-sidebar-border bg-sidebar px-5 py-4">
                    <button type="button" className={btnOutline} onClick={resetSettings}>
                        <T t={t("Reset to default")} />
                    </button>
                    <button className={`${btnPrimary} max-w-48 flex-1`} value="done">
                        <T t={t("Done")} />
                    </button>
                </footer>
            </form>
        </dialog>
    );
});
