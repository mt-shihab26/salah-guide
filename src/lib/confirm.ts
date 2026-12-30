import type { TL } from "@/lib/i18n";

import { pick } from "@/lib/lang";

export const askConfirm = (title: TL, action: TL): Promise<boolean> => {
    const dialog = document.getElementById("confirm") as HTMLDialogElement;
    if (dialog.open) return Promise.resolve(false);
    dialog.querySelector<HTMLElement>("#confirm-title")!.textContent = pick(title);
    dialog.querySelector<HTMLElement>("[data-confirm-ok]")!.textContent = pick(action);
    dialog.returnValue = "";

    return new Promise((resolve) => {
        const events = new AbortController();
        const { signal } = events;
        dialog.addEventListener("keydown", (e) => e.stopPropagation(), { signal });
        dialog.addEventListener(
            "click",
            (e) => {
                if (e.target !== dialog) return;
                const box = dialog.getBoundingClientRect();
                const inside =
                    e.clientX >= box.left &&
                    e.clientX <= box.right &&
                    e.clientY >= box.top &&
                    e.clientY <= box.bottom;
                if (!inside) dialog.close("cancel");
            },
            { signal },
        );
        dialog.addEventListener(
            "close",
            () => {
                events.abort();
                resolve(dialog.returnValue === "ok");
            },
            { signal },
        );
        dialog.showModal();
    });
};
