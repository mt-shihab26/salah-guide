import { useEffect } from "react";

import { closeDrawer, drawerStore } from "@/lib/drawer";

import { useStore } from "@/lib/store";

export const DrawerBackdrop = () => {
    const open = useStore(drawerStore, (id) => id !== null);

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeDrawer();
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [open]);

    if (!open) return null;
    return (
        <div
            onClick={() => closeDrawer()}
            className="fixed inset-0 z-40 bg-black/50 transition-opacity starting:opacity-0"
        />
    );
};
