import { lang } from "@/lib/lang";

const timers = new WeakMap<HTMLElement, number>();

export const flashTip = (btn: HTMLElement, text: string, ok: boolean) => {
    clearTimeout(timers.get(btn));
    btn.toggleAttribute("data-copied", ok);
    btn.dataset.tip = text;
    btn.setAttribute("aria-label", text);
    timers.set(
        btn,
        window.setTimeout(() => {
            const bn = lang() === "bn";
            btn.removeAttribute("data-copied");
            btn.dataset.tip = (bn ? btn.dataset.tipBn : btn.dataset.tipEn) ?? "";
            btn.setAttribute("aria-label", (bn ? btn.dataset.ariaBn : btn.dataset.ariaEn) ?? "");
        }, 1500),
    );
};
