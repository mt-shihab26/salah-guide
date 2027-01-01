import type { ReactNode } from "react";
import type { TL } from "@/lib/i18n";
import type { TSettings } from "@/lib/settings";
import { useEffect, useRef } from "react";
import { layers } from "@/data/layers";
import { closeOnBackdrop, settingsOpenStore } from "@/lib/dialogs";
import { t } from "@/lib/i18n";
import { setLang } from "@/lib/lang";
import { LAYER_KEYS, layersOf, PRESETS, settingsStore } from "@/lib/settings";
import { practiceStore, togglePractice } from "@/lib/practice";
import { useStore } from "@/lib/store";
import { useLang, usePick } from "@/lib/use-lang";
import { CloseIcon } from "@/components/icons/close-icon";
import { island } from "@/components/elements/island";
import { T } from "@/components/elements/t";
import { Peek } from "@/components/elements/peek";
import { Segmented } from "@/components/elements/segmented";
import { SizeRange } from "@/components/layouts/page-layout/size-range";
import { SwitchRow } from "@/components/layouts/page-layout/switch-row";
import { Button } from "@/components/ui/button";

const updateSettings = (patch: Partial<TSettings>) =>
    settingsStore.set({ ...settingsStore.get(), ...patch });

const resetSettings = () => settingsStore.set(settingsStore.initial);

const setTheme = (theme: TSettings["theme"]) => updateSettings({ theme });

const setGender = (gender: TSettings["gender"]) => updateSettings({ gender });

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

const choice =
    "min-h-11 cursor-pointer  border border-input bg-card px-3 text-sm font-medium transition-colors hover:bg-accent aria-pressed:border-primary aria-pressed:bg-primary/12 aria-pressed:text-primary";

const Group = ({ title, children }: TGroupProps) => (
    <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className="mb-2 px-1 text-sm font-semibold text-muted-foreground">
            <T t={title} />
        </legend>
        {children}
    </fieldset>
);

export const Settings = island(() => {
    const lang = useLang();
    const pick = usePick();
    const settings = useStore(settingsStore);
    const practice = useStore(practiceStore);
    const request = useStore(settingsOpenStore);
    const dialog = useRef<HTMLDialogElement>(null);
    const shown = layersOf(settings, lang);
    const oneLayer = LAYER_KEYS.filter((k) => shown[k]).length === 1;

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
            className="m-0 ml-auto h-dvh max-h-none w-[min(25rem,92vw)] max-w-none flex-col border-0 bg-popover p-0 pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] text-popover-foreground shadow-2xl not-open:translate-x-full backdrop:bg-black/50 not-open:backdrop:opacity-0 open:flex motion-safe:transition-[translate,overlay,display] motion-safe:transition-discrete motion-safe:duration-250 motion-safe:ease-out motion-safe:backdrop:transition-[opacity,overlay,display] motion-safe:backdrop:transition-discrete motion-safe:backdrop:duration-200 starting:open:translate-x-full starting:open:backdrop:opacity-0 print:hidden"
            aria-labelledby="settings-title"
        >
            <form
                method="dialog"
                className="flex flex-none items-center justify-between gap-4 py-3 pr-3 pl-5"
            >
                <h2 id="settings-title" className="text-xl font-bold tracking-tight">
                    <T t={t("Settings")} />
                </h2>
                <Button variant="icon" value="close" aria-label={pick(t("Close settings"))}>
                    <CloseIcon size={22} />
                </Button>
            </form>
            <div className="scrollbar-slim min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <div className="grid gap-6 px-5 pt-1 pb-6">
                    <ul className="m-0 list-none overflow-hidden border p-0">
                        <SwitchRow
                            label={t("Practice mode")}
                            sub={t("Hides the text until you tap it")}
                            checked={practice}
                            onChange={togglePractice}
                        />
                    </ul>
                    <Group title={t("Show on each recitation")}>
                        <div
                            className="grid grid-cols-2 gap-2"
                            role="group"
                            aria-label={pick(t("Quick presets"))}
                        >
                            {presets.map((p) => (
                                <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => updateSettings({ layers: PRESETS[p.id] })}
                                    aria-pressed={LAYER_KEYS.every(
                                        (k) => PRESETS[p.id][k] === shown[k],
                                    )}
                                    className={choice}
                                >
                                    <T t={p.label} />
                                </button>
                            ))}
                        </div>
                    </Group>
                    <Group title={t("Text size")}>
                        {sizes.map(({ id, ...size }) => (
                            <SizeRange
                                key={id}
                                {...size}
                                id={`${id}-size`}
                                value={settings[id]}
                                onChange={(value) => updateSettings({ [id]: value })}
                            />
                        ))}
                    </Group>
                    <Group title={t("Show posture for")}>
                        <Segmented
                            name="gender"
                            value={settings.gender}
                            options={genders}
                            onChange={setGender}
                        />
                    </Group>
                    <Group title={t("Theme")}>
                        <Segmented
                            name="theme"
                            value={settings.theme}
                            options={themes}
                            onChange={setTheme}
                        />
                    </Group>
                    <Group title={t("Interface language")}>
                        <Segmented
                            name="ui-lang"
                            value={lang}
                            options={uiLangs}
                            onChange={setLang}
                        />
                    </Group>
                    <Peek title={t("More options")}>
                        <ul className="m-0 list-none divide-y p-0">
                            {layers.map((l) => {
                                const lastOne = oneLayer && shown[l.key];
                                return (
                                    <SwitchRow
                                        key={l.key}
                                        label={l.label}
                                        checked={shown[l.key]}
                                        disabled={lastOne}
                                        describedBy={lastOne ? "layer-hint" : undefined}
                                        onChange={(checked) =>
                                            updateSettings({
                                                layers: { ...shown, [l.key]: checked },
                                            })
                                        }
                                    />
                                );
                            })}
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
                        <p
                            className="text-sm text-primary empty:hidden"
                            id="layer-hint"
                            aria-live="polite"
                        >
                            {oneLayer && <T t={t("At least one layer must stay visible.")} />}
                        </p>
                        <Button
                            type="button"
                            variant="outline"
                            className="w-full"
                            onClick={resetSettings}
                        >
                            <T t={t("Reset to default")} />
                        </Button>
                    </Peek>
                </div>
            </div>
        </dialog>
    );
});
