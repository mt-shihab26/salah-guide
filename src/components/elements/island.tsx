import type { ComponentType } from "react";
import type { TLang } from "@/lib/i18n";
import { LangContext, useLang } from "@/lib/use-lang";

export const island = <P extends object>(Component: ComponentType<P>) => {
    const Island = ({ lang, ...props }: P & { lang?: TLang }) => {
        const outer = useLang();
        return (
            <LangContext value={lang ?? outer}>
                <Component {...(props as unknown as P)} />
            </LangContext>
        );
    };
    return Island;
};
