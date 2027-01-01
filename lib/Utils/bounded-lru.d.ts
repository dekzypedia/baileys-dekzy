import { LRUCache } from 'lru-cache';
type BoundedLRUOptions<K extends {}, V extends {}> = Omit<LRUCache.OptionsBase<K, V, unknown>, 'max' | 'maxSize' | 'maxEntrySize' | 'sizeCalculation'>;
/**
 * An LRU cache of at most `maxEntries` entries that takes memory as it fills. With `max`, lru-cache allocates its
 * arrays for the whole limit in the constructor: about 450 KB for an empty cache of 10,000 entries with a TTL,
 * for every socket. A size limit where each entry counts as 1 evicts the same entries, but lets the arrays grow.
 *
 * Read the limit of such a cache from `maxSize`; its `max` is 0.
 */
export declare const makeBoundedLRU: <K extends {}, V extends {}>(maxEntries: number, options?: BoundedLRUOptions<K, V>) => LRUCache<K, V, unknown>;
/**
 * A cache like that for a socket, made with its first entry. Even an empty one takes more than 1 KB, and a socket has
 * about 15 of which most stay empty.
 */
export declare class OnDemandLRU<K extends {}, V extends {}> {
    private readonly maxEntries;
    private readonly options?;
    private cache;
    constructor(maxEntries: number, options?: BoundedLRUOptions<K, V> | undefined);
    get size(): number;
    get(key: K): V | undefined;
    peek(key: K): V | undefined;
    has(key: K): boolean;
    set(key: K, value: V): void;
    delete(key: K): boolean;
    clear(): void;
    keys(): Iterable<K>;
}
export {};
