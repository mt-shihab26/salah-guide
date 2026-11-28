export const initMenu = (menu: HTMLElement, onSelect: (option: HTMLElement) => void) => {
    const trigger = menu.querySelector<HTMLButtonElement>("[data-menu-trigger]")!;
    const list = menu.querySelector<HTMLElement>("[data-menu-list]")!;
    const options = [...menu.querySelectorAll<HTMLElement>("[data-menu-option]")];

    const isOpen = () => trigger.getAttribute("aria-expanded") === "true";

    const setOpen = (open: boolean, focus = false) => {
        list.hidden = !open;
        trigger.setAttribute("aria-expanded", String(open));
        if (open && focus)
            (options.find((o) => o.hasAttribute("aria-current")) ?? options[0]).focus();
    };

    trigger.addEventListener("click", () => setOpen(!isOpen(), true));
    trigger.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        e.preventDefault();
        setOpen(true, true);
    });
    list.addEventListener("keydown", (e) => {
        const i = options.indexOf(document.activeElement as HTMLElement);
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            const step = e.key === "ArrowDown" ? 1 : -1;
            options[(i + step + options.length) % options.length].focus();
        } else if (e.key === "Escape") {
            e.stopPropagation();
            setOpen(false);
            trigger.focus();
        } else if (e.key === "Tab") setOpen(false);
    });
    options.forEach((o) =>
        o.addEventListener("click", (e) => {
            e.preventDefault();
            setOpen(false);
            trigger.focus();
            onSelect(o);
        }),
    );
    document.addEventListener("click", (e) => {
        if (isOpen() && !menu.contains(e.target as Node)) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && isOpen()) {
            setOpen(false);
            trigger.focus();
        }
    });
};
