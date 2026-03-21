export const onAnimationFrame: (p0: (p0: Posix) => MSG) => Sub<MSG>;

export const onAnimationFrameDelta: (p0: (p0: number) => MSG) => Sub<MSG>;

export const subMap: (p0: (p0: A) => B, p1: MySub<A>) => MySub<B>;

export type MySub<MSG> = { readonly $: 'Time'; readonly a: (p0: Posix) => MSG } | { readonly $: 'Delta'; readonly a: (p0: number) => MSG };

export type State<MSG> = { readonly oldTime: number; readonly request: { readonly $: 'Just'; readonly a: ProcessId } | { readonly $: 'Nothing' }; readonly subs: ReadonlyArray<MySub<MSG>> };

