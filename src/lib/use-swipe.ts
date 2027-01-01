import type { TouchEvent as TReactTouch } from "react";
import { useRef } from "react";

const inScrollX = (el: Element | null, stop: Element) => {
    for (let node = el; node && node !== stop; node = node.parentElement) {
        const { overflowX } = getComputedStyle(node);
        if ((overflowX === "auto" || overflowX === "scroll") && node.scrollWidth > node.clientWidth)
            return true;
    }
    return false;
};

type TTouch = TouchEvent | TReactTouch<HTMLElement>;

export const useSwipe = (onSwipe: (delta: 1 | -1) => void) => {
    const start = useRef<{ x: number; y: number } | null>(null);

    return {
        onTouchStart: (e: TTouch) => {
            const { clientX: x, clientY: y } = e.touches[0];
            start.current = inScrollX(e.target as Element, e.currentTarget as Element)
                ? null
                : { x, y };
        },
        onTouchEnd: (e: TTouch) => {
            if (!start.current) return;
            const dx = e.changedTouches[0].clientX - start.current.x;
            const dy = e.changedTouches[0].clientY - start.current.y;
            if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
            onSwipe(dx < 0 ? 1 : -1);
        },
    };
};
