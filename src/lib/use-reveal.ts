import { useEffect, useState } from "react";

import { practiceStore } from "@/lib/practice";

import { useStore } from "@/lib/store";

export const useReveal = () => {
    const practice = useStore(practiceStore);
    const [revealed, setRevealed] = useState(false);
    useEffect(() => setRevealed(false), [practice]);
    return { revealed, toggle: () => setRevealed((on) => !on) };
};
