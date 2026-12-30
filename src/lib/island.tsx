import type { ComponentType } from "react";

import type { TLang, TText } from "@/lib/i18n";

import { createContext, useContext } from "react";

const LangContext = createContext<TLang>("en");

export const useLang = () => useContext(LangContext);

export const usePick = () => {
    const lang = useLang();
    return (text: TText) => (typeof text === "string" ? text : text[lang]);
};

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
