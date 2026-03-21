export const addKey: (p0: MySub<MSG>) => { readonly a: string; readonly b: MySub<MSG> };

export const buildNewState: (p0: ReadonlyArray<{ readonly a: string; readonly b: MySub<MSG> }>, p1: Dict<string, ProcessId>, p2: ReadonlyArray<{ readonly a: string; readonly b: ProcessId }>) => Task<Never, { readonly pids: Dict<string, ProcessId>; readonly subs: ReadonlyArray<{ readonly a: string; readonly b: MySub<MSG> }> }>;

export const init: Task<Never, { readonly pids: Dict<string, ProcessId>; readonly subs: ReadonlyArray<{ readonly a: string; readonly b: MySub<MSG> }> }>;

export const nodeToKey: (p0: Node) => string;

export const onAnimationFrame: (p0: (p0: Posix) => MSG) => Sub<MSG>;

export const onAnimationFrameDelta: (p0: (p0: number) => MSG) => Sub<MSG>;

export const onBeforeUnload: (p0: MSG) => Sub<MSG>;

export const onClick: (p0: Decoder<MSG>) => Sub<MSG>;

export const onEffects: (p0: Router<MSG, { readonly event: Value; readonly key: string }>, p1: ReadonlyArray<MySub<MSG>>, p2: { readonly pids: Dict<string, ProcessId>; readonly subs: ReadonlyArray<{ readonly a: string; readonly b: MySub<MSG> }> }) => Task<Never, { readonly pids: Dict<string, ProcessId>; readonly subs: ReadonlyArray<{ readonly a: string; readonly b: MySub<MSG> }> }>;

export const onKeyDown: (p0: Decoder<MSG>) => Sub<MSG>;

export const onKeyPress: (p0: Decoder<MSG>) => Sub<MSG>;

export const onKeyUp: (p0: Decoder<MSG>) => Sub<MSG>;

export const onMediaQuery: (p0: string, p1: (p0: boolean) => MSG) => Sub<MSG>;

export const onMouseDown: (p0: Decoder<MSG>) => Sub<MSG>;

export const onMouseMove: (p0: Decoder<MSG>) => Sub<MSG>;

export const onMouseUp: (p0: Decoder<MSG>) => Sub<MSG>;

export const onOffline: (p0: MSG) => Sub<MSG>;

export const onOnline: (p0: MSG) => Sub<MSG>;

export const onResize: (p0: (p0: number, p1: number) => MSG) => Sub<MSG>;

export const onScroll: (p0: MSG) => Sub<MSG>;

export const onSelfMsg: (p0: Router<MSG, { readonly event: Value; readonly key: string }>, p1: { readonly event: Value; readonly key: string }, p2: { readonly pids: Dict<string, ProcessId>; readonly subs: ReadonlyArray<{ readonly a: string; readonly b: MySub<MSG> }> }) => Task<Never, { readonly pids: Dict<string, ProcessId>; readonly subs: ReadonlyArray<{ readonly a: string; readonly b: MySub<MSG> }> }>;

export const onVisibilityChange: (p0: (p0: Visibility) => MSG) => Sub<MSG>;

export const pairWithKey: (p0: string, p1: ProcessId) => { readonly a: string; readonly b: ProcessId };

export const preserveState: (p0: { readonly pids: Dict<string, ProcessId>; readonly subs: ReadonlyArray<{ readonly a: string; readonly b: MySub<MSG> }> }, p1: A) => Task<Never, { readonly pids: Dict<string, ProcessId>; readonly subs: ReadonlyArray<{ readonly a: string; readonly b: MySub<MSG> }> }>;

export const spawn: (p0: Router<MSG, { readonly event: Value; readonly key: string }>, p1: string, p2: MySub<MSG>) => Task<Never, { readonly a: string; readonly b: ProcessId }>;

export const spawnCallback: (p0: Router<MSG, { readonly event: Value; readonly key: string }>, p1: string, p2: Value) => Task<Never, void>;

export const spawnNewPids: (p0: ReadonlyArray<Task<Never, { readonly a: string; readonly b: ProcessId }>>, p1: A) => Task<Never, ReadonlyArray<{ readonly a: string; readonly b: ProcessId }>>;

export const stepBoth: (p0: string, p1: ProcessId, p2: A, p3: { readonly a: ReadonlyArray<ProcessId>; readonly b: Dict<string, ProcessId>; readonly c: ReadonlyArray<Task<Never, { readonly a: string; readonly b: ProcessId }>> }) => { readonly a: ReadonlyArray<ProcessId>; readonly b: Dict<string, ProcessId>; readonly c: ReadonlyArray<Task<Never, { readonly a: string; readonly b: ProcessId }>> };

export const stepLeft: (p0: string, p1: ProcessId, p2: { readonly a: ReadonlyArray<ProcessId>; readonly b: Dict<string, ProcessId>; readonly c: ReadonlyArray<Task<Never, { readonly a: string; readonly b: ProcessId }>> }) => { readonly a: ReadonlyArray<ProcessId>; readonly b: Dict<string, ProcessId>; readonly c: ReadonlyArray<Task<Never, { readonly a: string; readonly b: ProcessId }>> };

export const stepRight: (p0: Router<MSG, { readonly event: Value; readonly key: string }>, p1: string, p2: MySub<MSG>, p3: { readonly a: ReadonlyArray<ProcessId>; readonly b: Dict<string, ProcessId>; readonly c: ReadonlyArray<Task<Never, { readonly a: string; readonly b: ProcessId }>> }) => { readonly a: ReadonlyArray<ProcessId>; readonly b: Dict<string, ProcessId>; readonly c: ReadonlyArray<Task<Never, { readonly a: string; readonly b: ProcessId }>> };

export const subMap: (p0: (p0: A) => B, p1: MySub<A>) => MySub<B>;

export const toMessage: (p0: string, p1: Value, p2: { readonly a: string; readonly b: MySub<MSG> }) => { readonly $: 'Just'; readonly a: MSG } | { readonly $: 'Nothing' };

export const toVisibility: (p0: boolean) => Visibility;

export const withHidden: (p0: (p0: Visibility) => MSG, p1: boolean) => MSG;

export type MySub<MSG> = { readonly $: 'MySub'; readonly a: Node; readonly b: string; readonly c: Decoder<MSG> };

export type Node = { readonly $: 'Document' } | { readonly $: 'Window' } | { readonly $: 'MediaQuery'; readonly a: string };

export type Visibility = { readonly $: 'Visible' } | { readonly $: 'Hidden' };

export type Event = { readonly event: Value; readonly key: string };

export type State<MSG> = { readonly pids: Dict<string, ProcessId>; readonly subs: ReadonlyArray<{ readonly a: string; readonly b: MySub<MSG> }> };

