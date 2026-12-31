export const btn =
    "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border px-5 text-sm font-semibold no-underline transition-[color,background-color,border-color,scale] duration-150 active:scale-[0.97] motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-40";

export const btnPrimary = `${btn} border-transparent bg-primary text-primary-foreground hover:bg-primary/90`;

export const btnOutline = `${btn} border-input bg-card text-foreground hover:bg-accent hover:text-accent-foreground`;

export const iconBtn =
    "inline-grid size-11 flex-none cursor-pointer place-items-center rounded-full text-foreground transition-[color,background-color,scale] duration-150 hover:bg-accent hover:text-accent-foreground active:scale-90 aria-pressed:bg-primary/12 aria-pressed:text-primary motion-reduce:active:scale-100";

export const card = "rounded-2xl border bg-card text-card-foreground";

export const listRow =
    "flex min-h-14 w-full items-center gap-3.5 px-4 py-2.5 text-left text-foreground no-underline transition-colors hover:bg-accent active:bg-accent";

export const rowIcon =
    "grid size-10 flex-none place-items-center rounded-xl bg-primary/10 text-primary";

export const actionBar =
    "fixed inset-x-0 bottom-0 z-30 h-(--bar-h) border-t bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg print:hidden";

export const actionRow =
    "mx-auto flex h-full max-w-2xl lg:max-w-5xl xl:max-w-6xl items-center gap-2 px-4";

export const sheet =
    "m-auto max-h-[88dvh] w-[min(28rem,calc(100vw-2rem))] max-w-none flex-col rounded-3xl border-0 bg-popover p-0 text-popover-foreground shadow-2xl open:flex not-open:opacity-0 backdrop:bg-black/50 not-open:backdrop:opacity-0 max-sm:mb-0 max-sm:w-full max-sm:rounded-b-none max-sm:pb-[env(safe-area-inset-bottom)] max-sm:not-open:translate-y-full motion-safe:transition-[opacity,translate,overlay,display] motion-safe:transition-discrete motion-safe:duration-250 motion-safe:ease-out motion-safe:backdrop:transition-[opacity,overlay,display] motion-safe:backdrop:transition-discrete motion-safe:backdrop:duration-200 starting:open:opacity-0 starting:open:backdrop:opacity-0 max-sm:starting:open:translate-y-full print:hidden";

export const genderOnly = {
    men: "[[data-gender=women]_&]:hidden",
    women: "[[data-gender=men]_&]:hidden",
};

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

export const tip =
    "after:pointer-events-none after:invisible after:absolute after:top-[calc(100%+6px)] after:left-1/2 after:z-[2147483647] after:-translate-x-1/2 after:rounded-lg after:bg-foreground after:px-2.25 after:py-1.25 after:text-xs after:leading-tight after:font-medium after:whitespace-nowrap after:text-background after:opacity-0 after:content-[attr(data-tip)] hover:after:visible hover:after:opacity-100 focus-visible:after:visible focus-visible:after:opacity-100";

export const tipEnd = `${tip} after:right-0! after:left-auto! after:translate-x-0!`;

export const tipStart = `${tip} after:left-0! after:translate-x-0!`;

export const practice = {
    btn: "hidden cursor-pointer items-center justify-center gap-2 text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring print:hidden [[data-practice]_&]:absolute [[data-practice]_&]:inset-0 [[data-practice]_&]:z-1 [[data-practice]_&]:flex [[data-practice]_[data-revealed]_&]:inset-auto [[data-practice]_[data-revealed]_&]:-top-2 [[data-practice]_[data-revealed]_&]:right-0 [[data-practice]_[data-revealed]_&]:border [[data-practice]_[data-revealed]_&]:rounded-full [[data-practice]_[data-revealed]_&]:bg-card [[data-practice]_[data-revealed]_&]:px-2 [[data-practice]_[data-revealed]_&]:py-1 [[data-practice]_[data-revealed]_&]:text-xs [[data-practice]_[data-revealed]_&]:text-muted-foreground",
    show: "rounded-full border border-primary/40 bg-card px-3.25 py-1.5 shadow-xs [[data-revealed]_&]:hidden",
    hide: "hidden [[data-revealed]_&]:inline",
    icon: "hidden [[data-practice]_[data-revealed]_&]:block",
    body: "transition-[filter] duration-200 [[data-practice]_&]:blur-[9px] [[data-practice]_&]:select-none [[data-practice]_[data-revealed]_&]:blur-none [[data-practice]_[data-revealed]_&]:select-auto [[data-practice]_[data-revealed]_&]:pt-6 print:blur-none!",
};

export const list = `${card} m-0 list-none divide-y overflow-hidden p-0`;

export const groupTitle = "mb-2 px-1 text-sm font-semibold text-muted-foreground";

export const listCols = `${list} lg:grid lg:grid-cols-2 lg:[&>li:nth-child(odd)]:border-r lg:[&>li:nth-last-child(2):nth-child(odd)]:border-b-0`;

export const sideBySide = "lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-x-8";

const drawer =
    "m-0 h-dvh max-h-none w-[min(21rem,86vw)] max-w-none flex-col border-0 bg-popover p-0 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-popover-foreground shadow-2xl open:flex backdrop:bg-black/50 not-open:backdrop:opacity-0 motion-safe:transition-[translate,overlay,display] motion-safe:transition-discrete motion-safe:duration-250 motion-safe:ease-out motion-safe:backdrop:transition-[opacity,overlay,display] motion-safe:backdrop:transition-discrete motion-safe:backdrop:duration-200 starting:open:backdrop:opacity-0 print:hidden";

export const drawerLeft = `${drawer} rounded-r-3xl pl-[env(safe-area-inset-left)] not-open:-translate-x-full starting:open:-translate-x-full`;

export const drawerRight = `${drawer} ml-auto w-[min(25rem,92vw)]! rounded-l-3xl pr-[env(safe-area-inset-right)] not-open:translate-x-full starting:open:translate-x-full`;

export const pageWidth = {
    wide: "max-w-2xl lg:max-w-5xl xl:max-w-6xl",
    narrow: "max-w-2xl lg:max-w-3xl",
};
