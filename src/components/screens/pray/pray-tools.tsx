import { tipEnd } from "@/lib/ui";

import { SlidersIcon } from "@/components/icons/sliders-icon";

import { PracticeButton } from "@/components/elements/practice-button";

import { SettingsButton } from "@/components/elements/settings-button";

const tool = `relative ${tipEnd} grid size-9 flex-none cursor-pointer place-items-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-pressed:bg-primary/10 aria-pressed:text-primary`;

export const PrayTools = () => (
    <div className="flex flex-none items-center gap-1">
        <PracticeButton className={tool} />
        <SettingsButton className={tool}>
            <SlidersIcon size={18} />
        </SettingsButton>
    </div>
);
