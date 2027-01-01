import { createSavedStore, isBrowser } from "@/lib/store";

export const practiceStore = createSavedStore<boolean>({
    key: "salah:practice",
    initial: false,
    parse: (raw) => raw === "1",
    format: (on) => (on ? "1" : "0"),
});

export const togglePractice = () => practiceStore.set(!practiceStore.get());

if (isBrowser) {
    const apply = () =>
        document.documentElement.toggleAttribute("data-practice", practiceStore.get());
    apply();
    practiceStore.subscribe(apply);
    document.addEventListener("astro:after-swap", apply);
}
