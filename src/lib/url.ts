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

export const IN_PAGE_BACK = "in-page-back";

const pushInPage = (href: string) => {
    const state = { ...history.state, inPage: true };
    history.replaceState(state, "");
    history.pushState(state, "", href);
};

export const pushSamePage = () => pushInPage(location.href);

export const pushParams = (params: TParams) => pushInPage(hrefWith(params));
