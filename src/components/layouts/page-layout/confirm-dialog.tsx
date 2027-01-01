import { useEffect, useRef } from "react";
import { answerConfirm, confirmStore } from "@/lib/confirm";
import { closeOnBackdrop } from "@/lib/dialogs";
import { t } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { island } from "@/components/elements/island";
import { T } from "@/components/elements/t";
import { Button } from "@/components/ui/button";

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
            className="m-auto max-h-[88dvh] w-[min(28rem,calc(100vw-2rem))] max-w-none flex-col border-0 bg-popover p-6 text-popover-foreground shadow-2xl not-open:opacity-0 backdrop:bg-black/50 not-open:backdrop:opacity-0 open:flex motion-safe:transition-[opacity,translate,overlay,display] motion-safe:transition-discrete motion-safe:duration-250 motion-safe:ease-out motion-safe:backdrop:transition-[opacity,overlay,display] motion-safe:backdrop:transition-discrete motion-safe:backdrop:duration-200 max-sm:mb-0 max-sm:w-full max-sm:pb-[env(safe-area-inset-bottom)] max-sm:not-open:translate-y-full starting:open:opacity-0 starting:open:backdrop:opacity-0 max-sm:starting:open:translate-y-full print:hidden"
        >
            <form method="dialog">
                <h2
                    id="confirm-title"
                    className="text-lg font-semibold tracking-tight text-balance"
                >
                    {shown && <T t={shown.title} />}
                </h2>
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <Button value="cancel" variant="outline" className="min-h-11">
                        <T t={t("Cancel")} />
                    </Button>
                    <Button value="ok" className="min-h-11">
                        {shown && <T t={shown.action} />}
                    </Button>
                </div>
            </form>
        </dialog>
    );
});
