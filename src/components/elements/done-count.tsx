import { num } from "@/lib/i18n";

import { island } from "@/lib/island";

import { useMemorizedCount } from "@/lib/memorized";

import { T } from "@/components/elements/t";

type TProps = {
    ids: string[];
};

export const DoneCount = island(({ ids }: TProps) => <T t={num(useMemorizedCount(ids))} />);
