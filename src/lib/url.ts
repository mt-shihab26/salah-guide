type TParams = Record<string, string | null>;

export const getParam = (name: string) => new URLSearchParams(location.search).get(name);

const hrefWith = (params: TParams) => {
    const url = new URL(location.href);
    for (const [key, value] of Object.entries(params)) {
        if (value === null) url.searchParams.delete(key);
        else url.searchParams.set(key, value);
    }
    const query = url.searchParams.toString().replace(/=(?=&|$)/g, "");
    return `${url.pathname}${query ? `?${query}` : ""}${url.hash}`;
};

export const setParams = (params: TParams) =>
    history.replaceState(history.state, "", hrefWith(params));

export const pushParams = (params: TParams) =>
    history.pushState(history.state, "", hrefWith(params));
