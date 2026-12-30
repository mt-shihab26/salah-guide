export const btn =
    "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 whitespace-nowrap border px-4 text-sm font-medium no-underline shadow-xs transition-[color,background-color,border-color,scale] duration-150 active:scale-[0.97] motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-50";
export const btnPrimary = `${btn} border-transparent bg-primary text-primary-foreground hover:bg-primary/90`;
export const btnOutline = `${btn} border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground`;
export const iconBtn =
    "inline-grid size-10 cursor-pointer place-items-center text-foreground transition-[color,background-color,scale] duration-150 hover:bg-accent hover:text-accent-foreground active:scale-90 motion-reduce:active:scale-100";
export const card = " border bg-card text-card-foreground shadow-xs";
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
    "after:pointer-events-none after:invisible after:absolute after:top-[calc(100%+6px)] after:left-1/2 after:z-[2147483647] after:-translate-x-1/2 after:bg-foreground after:px-2.25 after:py-1.25 after:text-xs after:leading-tight after:font-medium after:whitespace-nowrap after:text-background after:opacity-0 after:content-[attr(data-tip)] hover:after:visible hover:after:opacity-100 focus-visible:after:visible focus-visible:after:opacity-100";
export const tipEnd = `${tip} after:right-0! after:left-auto! after:translate-x-0!`;
export const tipStart = `${tip} after:left-0! after:translate-x-0!`;
export const tipRight = `${tip} after:top-1/2! after:left-[calc(100%+8px)]! after:translate-x-0! after:-translate-y-1/2!`;
export const practice = {
    btn: "hidden cursor-pointer items-center justify-center gap-2 text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring print:hidden [[data-practice]_&]:absolute [[data-practice]_&]:inset-0 [[data-practice]_&]:z-1 [[data-practice]_&]:flex [[data-practice]_[data-revealed]_&]:inset-auto [[data-practice]_[data-revealed]_&]:-top-2 [[data-practice]_[data-revealed]_&]:right-0 [[data-practice]_[data-revealed]_&]:border [[data-practice]_[data-revealed]_&]:bg-background [[data-practice]_[data-revealed]_&]:px-2 [[data-practice]_[data-revealed]_&]:py-1 [[data-practice]_[data-revealed]_&]:text-xs [[data-practice]_[data-revealed]_&]:text-muted-foreground",
    show: "border border-primary/40 bg-background px-3.25 py-1.5 shadow-xs [[data-revealed]_&]:hidden",
    hide: "hidden [[data-revealed]_&]:inline",
    icon: "hidden [[data-practice]_[data-revealed]_&]:block",
    body: "transition-[filter] duration-200 [[data-practice]_&]:blur-[9px] [[data-practice]_&]:select-none [[data-practice]_[data-revealed]_&]:blur-none [[data-practice]_[data-revealed]_&]:select-auto [[data-practice]_[data-revealed]_&]:pt-6 print:blur-none!",
};
export const viewIn =
    "motion-safe:supports-[animation-timeline:view()]:animate-fade-up [animation-timeline:view()]! [animation-range:entry_0%_entry_120px]! print:animate-none! [[data-zen-card]_&]:animate-none!";
export const zenCard =
    "*:border-0! *:bg-transparent! *:p-0! *:shadow-none! [&_dd[lang=ar]]:text-[calc(2.4rem*var(--ar-scale))]! [&_dd[lang=ar]]:leading-[2.1]! [&_p[lang=ar]]:text-[calc(1.8rem*var(--ar-scale))]! [&_h3]:text-[1.6rem]!";
