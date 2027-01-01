import type { TransitionBeforeSwapEvent } from "astro:transitions/client";
import { audioErrorStore, stopAudio } from "@/lib/audio";
import { answerConfirm } from "@/lib/confirm";
import { contentsOpenStore, reviewOpenStore, settingsOpenStore } from "@/lib/dialogs";
import { enPath } from "@/lib/i18n";
import { forgetBackClose } from "@/lib/use-back-close";
import { getParam, IN_PAGE_BACK } from "@/lib/url";
import "@/lib/practice";
import "@/lib/settings";

let page = location.pathname;

const closeEverything = () => {
    forgetBackClose();
    stopAudio();
    audioErrorStore.set(null);
    answerConfirm(false);
    settingsOpenStore.set(null);
    contentsOpenStore.set(false);
    reviewOpenStore.set(false);
};

const showOpenPrayer = () => {
    if (enPath(page.replace(/(.)\/$/, "$1")) !== "/pray" || getParam("pray") === null) return;
    document.documentElement.setAttribute("data-pray-open", "");
    document.body.dataset.bar = "focus";
};

window.addEventListener(
    "popstate",
    (e) => {
        if (!e.state?.inPage || location.pathname !== page) return;
        e.stopImmediatePropagation();
        dispatchEvent(new Event(IN_PAGE_BACK));
    },
    true,
);

document.addEventListener("astro:before-swap", (e) => {
    const { newDocument } = e as TransitionBeforeSwapEvent;
    newDocument.querySelectorAll("script[data-first-load]").forEach((script) => script.remove());
    closeEverything();
});

document.addEventListener("astro:after-swap", () => {
    page = location.pathname;
    showOpenPrayer();
});
