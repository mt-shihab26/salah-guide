import { t } from "@/lib/i18n";

import { T } from "@/components/elements";

import { CheckIcon, DownloadIcon, EyeOffIcon, HistoryIcon } from "@/components/icons";

import { island } from "@/lib/island";

const features = [
    {
        icon: CheckIcon,
        title: t("Tick what you know"),
        text: t("Mark each part once you can recite it from memory and see how far you have come."),
    },
    {
        icon: HistoryIcon,
        title: t("Review before you forget"),
        text: t(
            "Memorized items come back after 1, 3, 7, 14, 30 and 60 days so you don't forget them.",
        ),
    },
    {
        icon: EyeOffIcon,
        title: t("Test yourself"),
        text: t(
            "Practice mode hides the text until you tap, so you can recite first and check after.",
        ),
    },
    {
        icon: DownloadIcon,
        title: t("Use it offline"),
        text: t(
            "Open the site once and it is saved on your device. You can install it as an app too.",
        ),
    },
];

export const HomeFeatures = island(() => {
    return (
        <section className="mt-12" aria-labelledby="home-features-title">
            <h2
                id="home-features-title"
                className="text-[clamp(1.4rem,5vw,1.875rem)] font-bold tracking-tight"
            >
                <T t={t("Memorize it and keep it")} />
            </h2>
            <ul className="mt-5 grid list-none gap-x-10 gap-y-6 p-0 sm:grid-cols-2">
                {features.map((f) => (
                    <li key={f.title.en} className="flex gap-3.5">
                        <f.icon size={20} className="mt-1 flex-none text-primary" />
                        <div>
                            <h3 className="font-semibold">
                                <T t={f.title} />
                            </h3>
                            <p className="mt-0.5 text-[0.93rem] text-muted-foreground">
                                <T t={f.text} />
                            </p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
});
