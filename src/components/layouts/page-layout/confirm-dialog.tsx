import { useEffect, useRef } from "react";
import { answerConfirm, confirmStore } from "@/lib/confirm";
import { closeOnBackdrop } from "@/lib/dialogs";
import { t } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { btnOutline, btnPrimary, sheet } from "@/lib/ui";
import { cn } from "@/lib/utils";
import { island } from "@/components/elements/island";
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
            className={cn(sheet, "p-6")}
        >
            <form method="dialog">
                <h2
                    id="confirm-title"
                    className="text-lg font-semibold tracking-tight text-balance"
                >
                    {shown && <T t={shown.title} />}
                </h2>
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <button value="cancel" className={cn(btnOutline, "min-h-11")}>
                        <T t={t("Cancel")} />
                    </button>
                    <button value="ok" className={cn(btnPrimary, "min-h-11")}>
                        {shown && <T t={shown.action} />}
                    </button>
                </div>
            </form>
        </dialog>
    );
});
