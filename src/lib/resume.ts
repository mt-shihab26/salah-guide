import { pick } from "@/lib/lang";

type TResume = { id: string; step: string; label: { en: string; bn: string } };

const CONTINUE = { en: "Continue", bn: "চালিয়ে যান" };
const REVIEW = { en: "Review from the start", bn: "শুরু থেকে আবার দেখুন" };
const START = { en: "Start learning", bn: "শেখা শুরু করুন" };

/** Turn the hero's "Start learning" button into "Continue: <next item>". */
export const initContinue = () => {
    const link = document.querySelector<HTMLAnchorElement>("[data-continue]");
    const label = link?.querySelector<HTMLElement>("[data-continue-label]");
    if (!link || !label) return;
    const items: TResume[] = JSON.parse(link.dataset.continue || "[]");

    const render = () => {
        let done = new Set<string>();
        try {
            done = new Set(JSON.parse(localStorage.getItem("salah:checklist") || "{}").ids ?? []);
        } catch {}
        const next = items.find((it) => !done.has(it.id));
        const first = items[0]?.step ?? "";
        if (!done.size) {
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
};
