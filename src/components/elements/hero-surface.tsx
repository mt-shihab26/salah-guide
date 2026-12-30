import type { ReactNode } from "react";

type TProps = {
    labelledby: string;
    children: ReactNode;
};

export const HeroSurface = ({ labelledby, children }: TProps) => {
    return (
        <section
            className="relative isolate mt-5 mb-2 overflow-hidden bg-[linear-gradient(135deg,oklch(0.43_0.09_166)_0%,oklch(0.3_0.06_170)_100%)] px-5 pt-9 pb-7 text-white shadow-lg ring-1 ring-black/5 lg:mt-6 lg:px-12 lg:pt-12 lg:pb-10 dark:bg-[linear-gradient(135deg,oklch(0.33_0.07_166)_0%,oklch(0.2_0.04_170)_100%)] dark:ring-white/10"
            aria-labelledby={labelledby}
        >
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-white/10 bg-pattern"></div>
            <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 -z-10 size-80 bg-[radial-gradient(circle,oklch(0.83_0.16_85/0.35),transparent_70%)] motion-safe:animate-glow-drift print:animate-none"
            ></div>
            {children}
        </section>
    );
};
