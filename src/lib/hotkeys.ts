export const hasModifier = (e: KeyboardEvent) => e.ctrlKey || e.metaKey || e.altKey;

export const isTyping = (e: KeyboardEvent) =>
    !!(e.target as HTMLElement).closest(
        "input, textarea, select, [contenteditable], [role=combobox], [role=listbox]",
    );
