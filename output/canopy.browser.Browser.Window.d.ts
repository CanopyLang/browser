export const exitFullscreen: Task<X, void>;

export const getTitle: Task<X, string>;

export const lockPointer: (p0: string) => Task<X, void>;

export const requestFullscreen: (p0: string) => Task<X, void>;

export const setScrollRestoration: (p0: ScrollRestoration) => Task<X, void>;

export const setTitle: (p0: string) => Task<X, void>;

export const unlockPointer: Task<X, void>;

export type ScrollRestoration = { readonly $: 'Auto' } | { readonly $: 'Manual' };

