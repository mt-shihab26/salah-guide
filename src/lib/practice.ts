const KEY = "salah:practice";
const root = document.documentElement;

const sync = () => {
    const on = root.hasAttribute("data-practice");
    document
        .querySelectorAll<HTMLElement>("[data-practice-toggle]")
        .forEach((b) => b.setAttribute("aria-pressed", String(on)));
};

export const setPractice = (on: boolean) => {
    root.toggleAttribute("data-practice", on);
    document.querySelectorAll<HTMLElement>("[data-rec][data-revealed]").forEach((rec) => {
        rec.removeAttribute("data-revealed");
        rec.querySelector("[data-reveal]")?.setAttribute("aria-pressed", "false");
    });
    try {
        localStorage.setItem(KEY, on ? "1" : "0");
    } catch {}
    sync();
};

const toggle = () => setPractice(!root.hasAttribute("data-practice"));

export const initPractice = () => {
    sync();
    document.addEventListener("click", (e) => {
        if ((e.target as HTMLElement).closest("[data-practice-toggle]")) toggle();
    });
    document.addEventListener("keydown", (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.key.toLowerCase() !== "p") return;
        const target = e.target as HTMLElement;
        if (target.closest("input, textarea, select, dialog[open], [contenteditable]")) return;
        toggle();
    });
};
