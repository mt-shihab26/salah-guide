type TNavigation = {
    currentEntry: { index: number } | null;
    entries: () => { url: string | null }[];
};

export const goBack = (href: string) => {
    const { navigation } = window as Window & { navigation?: TNavigation };
    const index = navigation?.currentEntry?.index ?? 0;
    const url = navigation?.entries()[index - 1]?.url;
    if (!url || new URL(url).pathname !== new URL(href).pathname) return false;
    history.back();
    return true;
};
