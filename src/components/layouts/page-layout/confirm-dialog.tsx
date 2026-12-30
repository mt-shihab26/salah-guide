import { useEffect, useRef } from "react";

import { answerConfirm, confirmStore } from "@/lib/confirm";

import { closeOnBackdrop } from "@/lib/dialogs";

import { t } from "@/lib/i18n";

import { island } from "@/lib/island";

import { useStore } from "@/lib/store";

import { btnOutline, btnPrimary } from "@/lib/ui";

import { T } from "@/components/elements/t";

export const ConfirmDialog = island(() => {
    const request = useStore(confirmStore);
    const dialog = useRef<HTMLDialogElement>(null);
    const last = useRef(request);
    if (request) last.current = request;
    const shown = last.current;

    useEffect(() => {
        const el = dialog.current;
        if (!request || !el || el.open) return;
        el.returnValue = "";
        el.showModal();
    }, [request]);

    return (
        <dialog
            ref={dialog}
            id="confirm"
            role="alertdialog"
            aria-labelledby="confirm-title"
            onKeyDown={(e) => e.stopPropagation()}
            onClick={closeOnBackdrop}
            onClose={(e) => answerConfirm(e.currentTarget.returnValue === "ok")}
            className="m-auto w-[min(24rem,calc(100vw-2rem))] border bg-popover p-5 text-popover-foreground shadow-lg not-open:opacity-0 backdrop:bg-black/50 motion-safe:transition-[opacity,overlay,display] motion-safe:transition-discrete motion-safe:duration-150 starting:open:opacity-0 print:hidden"
        >
            <form method="dialog">
                <h2
                    id="confirm-title"
                    className="text-lg font-semibold tracking-tight text-balance"
                >
                    {shown && <T t={shown.title} />}
                </h2>
                <div className="mt-5 flex flex-wrap justify-end gap-2.5">
                    <button value="cancel" className={`${btnOutline} min-h-11`}>
                        <T t={t("Cancel")} />
                    </button>
                    <button value="ok" className={`${btnPrimary} min-h-11`}>
                        {shown && <T t={shown.action} />}
                    </button>
                </div>
            </form>
        </dialog>
    );
});
