import { useEffect, useState } from "react";
import { t } from "@/lib/i18n";
import { btnPrimary } from "@/lib/ui";
import { cn } from "@/lib/utils";
import { DownloadIcon } from "@/components/icons/download-icon";
import { island } from "@/components/elements/island";
import { T } from "@/components/elements/t";

type TInstallPrompt = Event & { prompt: () => Promise<void> };

const isIos = () =>
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

const isStandalone = () =>
    matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;

export const AppSection = island(() => {
    const [ready, setReady] = useState(false);
    const [iosHint, setIosHint] = useState(false);
    const [installPrompt, setInstallPrompt] = useState<TInstallPrompt | null>(null);

    useEffect(() => {
        navigator.serviceWorker?.ready.then(() => setReady(true));
        setIosHint(!isStandalone() && isIos());
        setInstallPrompt(
            (window as Window & { installPrompt?: TInstallPrompt }).installPrompt ?? null,
        );
        const onPrompt = (e: Event) => {
            e.preventDefault();
            setInstallPrompt(e as TInstallPrompt);
        };
        const onInstalled = () => setInstallPrompt(null);
        addEventListener("beforeinstallprompt", onPrompt);
        addEventListener("appinstalled", onInstalled);
        return () => {
            removeEventListener("beforeinstallprompt", onPrompt);
            removeEventListener("appinstalled", onInstalled);
        };
    }, []);

    const install = async () => {
        await installPrompt?.prompt();
        setInstallPrompt(null);
    };

    return (
        <>
            <p className="flex items-center gap-2 text-sm" aria-live="polite">
                <span
                    className={cn(
                        "size-2 flex-none",
                        ready ? "bg-primary" : "bg-muted-foreground/40",
                    )}
                    aria-hidden="true"
                />
                <T
                    t={
                        ready
                            ? t("Saved on this device — works without internet.")
                            : t("Open the site once online to save it for offline use.")
                    }
                />
            </p>
            {installPrompt && (
                <button type="button" onClick={install} className={cn(btnPrimary, "mt-3 w-full")}>
                    <DownloadIcon size={18} />
                    <T t={t("Install app")} />
                </button>
            )}
            {iosHint && (
                <p className="mt-3 text-[0.82rem] text-muted-foreground">
                    <T
                        md
                        t={t(
                            "To install on iPhone or iPad: tap **Share**, then **Add to Home Screen**.",
                        )}
                    />
                </p>
            )}
        </>
    );
});
