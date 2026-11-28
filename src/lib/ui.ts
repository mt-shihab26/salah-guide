export const btn =
    "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 whitespace-nowrap border px-4 text-sm font-medium no-underline shadow-xs transition-[color,background-color,border-color,scale] duration-150 active:scale-[0.97] motion-reduce:active:scale-100";
export const btnPrimary = `${btn} border-transparent bg-primary text-primary-foreground hover:bg-primary/90`;
export const btnOutline = `${btn} border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground`;
export const iconBtn =
    "inline-grid size-10 cursor-pointer place-items-center text-foreground transition-[color,background-color,scale] duration-150 hover:bg-accent hover:text-accent-foreground active:scale-90 motion-reduce:active:scale-100";
export const card = " border bg-card text-card-foreground shadow-xs";
export const hide = {
    ar: "[[data-hide~=ar]_&]:hidden",
    bnPron: "[[data-hide~=bnPron]_&]:hidden",
    enPron: "[[data-hide~=enPron]_&]:hidden",
    bnMean: "[[data-hide~=bnMean]_&]:hidden",
    enMean: "[[data-hide~=enMean]_&]:hidden",
    labels: "[[data-hide~=labels]_&]:hidden",
    instructions: "[[data-hide~=instructions]_&]:hidden",
    illustrations: "[[data-hide~=illustrations]_&]:hidden",
};
export const checkIcon = "M5 12.5l4.5 4.5L19 7.5";
