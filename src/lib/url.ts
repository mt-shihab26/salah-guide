/** Page state kept in the URL (open views, current step) so a reload or shared link restores it. Settings never go here. */

export const getParam = (name: string) => new URLSearchParams(location.search).get(name);

export const setParams = (params: Record<string, string | null>) => {
    const url = new URL(location.href);
    for (const [key, value] of Object.entries(params)) {
        if (value === null) url.searchParams.delete(key);
        else url.searchParams.set(key, value);
    }
    const query = url.searchParams.toString().replace(/=(?=&|$)/g, "");
    history.replaceState(
        history.state,
        "",
        `${url.pathname}${query ? `?${query}` : ""}${url.hash}`,
    );
};
