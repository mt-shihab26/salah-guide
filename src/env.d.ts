/// <reference types="@unplugin-pwa/core/vanillajs" />
/// <reference types="@unplugin-pwa/core/info" />

declare module "*.astro" {
    const Component: (props: Record<string, unknown>) => unknown;
    export default Component;
}
