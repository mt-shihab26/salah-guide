import { useEffect } from "react";

import { hasModifier, isTyping } from "@/lib/hotkeys";

import { togglePractice } from "@/lib/practice";

export const KeyboardNav = () => {
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (hasModifier(e) || isTyping(e) || document.querySelector("dialog[open]")) return;
            if (e.key.toLowerCase() === "p") togglePractice();
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, []);

    return null;
};
