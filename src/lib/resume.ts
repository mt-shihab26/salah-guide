import { pick } from "@/lib/lang";

import { t } from "@/lib/i18n";

type TResume = { id: string; step: string; label: { en: string; bn: string } };

const CONTINUE = t("Continue");
const REVIEW = t("Review from the start");
const START = t("Start learning");

export const initContinue = () => {
    const link = document.querySelector<HTMLAnchorElement>("[data-continue]");
    const label = link?.querySelector<HTMLElement>("[data-continue-label]");
    if (!link || !label) return;
    const items: TResume[] = JSON.parse(link.dataset.continue || "[]");
    const first = link.getAttribute("href")!.slice(1);

    const render = () => {
        let done = new Set<string>();
        try {
            done = new Set(JSON.parse(localStorage.getItem("salah:checklist") || "{}").ids ?? []);
        } catch {}
        const next = items.find((it) => !done.has(it.id));
        if (!items.some((it) => done.has(it.id))) {
            link.href = `#${first}`;
            label.textContent = pick(START);
        } else if (next) {
            link.href = `#${next.step}`;
            label.textContent = `${pick(CONTINUE)}: ${pick(next.label)}`;
        } else {
            link.href = `#${first}`;
            label.textContent = pick(REVIEW);
        }
    };

    render();
    document.addEventListener("langchange", render);
    document.addEventListener("checklistchange", render);
};
