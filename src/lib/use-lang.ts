import type { TLang, TText } from "@/lib/i18n";
import { createContext, useContext } from "react";

export const LangContext = createContext<TLang>("en");

export const useLang = () => useContext(LangContext);

export const usePick = () => {
    const lang = useLang();
    return (text: TText) => (typeof text === "string" ? text : text[lang]);
};
