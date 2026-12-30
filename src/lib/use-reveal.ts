import { useContext, useEffect, useState } from "react";

import { PracticeContext } from "@/lib/cards";

import { practiceStore } from "@/lib/practice";

import { useStore } from "@/lib/store";

export const useReveal = () => {
    const practice = useStore(practiceStore);
    const forced = useContext(PracticeContext);
    const [revealed, setRevealed] = useState(false);
    useEffect(() => setRevealed(false), [practice]);
    return {
        revealed,
        concealed: (practice || forced) && !revealed,
        toggle: () => setRevealed((on) => !on),
    };
};
