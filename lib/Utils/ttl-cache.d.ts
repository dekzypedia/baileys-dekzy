import type { PossiblyExtendedCacheStore } from '../Types/index.js';
/** Shared counter for a sweep pass so caches only yield once per batch instead of per entry. */
export type SweepBudget = {
    remaining: number;
};
/** Something that drops what has expired when asked. Returns a generator only when it must pause mid-cache. */
type Expiring = {
    expire(now: number, budget?: SweepBudget): Generator<void> | void;
};
/** Has the shared timer drop what expires in `cache`, until {@link stopExpiring} */
export declare const startExpiring: (cache: Expiring) => void;
export declare const stopExpiring: (cache: Expiring) => void;
/**
 * A cache whose entries expire, for one socket. It takes the place of a `NodeCache` with `useClones: false`, but takes
 * next to no memory and no timer of its own while it is empty. Like `NodeCache` it has no limit on the number of entries.
 *
 * It uses the monotonic clock, so changing the system time doesn't expire entries early or keep them for longer.
 */
export declare class TtlCache<V = unknown> implements PossiblyExtendedCacheStore, Expiring {
    private entries;
    /** Custom per-entry TTLs (in seconds) only when different from `stdTTL`, keeping `Entry` compact. */
    private customTtls;
    /** Intrusive doubly-linked LRU list (most recent at `head`, least recent at `tail`), maintained only when `max > 0`. */
    private head;
    private tail;
    /** Whether something here can expire. A sweep starts with `false` and finds out again. */
    private canExpire;
    private readonly stdTTL;
    private readonly updateAgeOnGet;
    private readonly max;
    /**
     * @param options - `stdTTL` in seconds (0 keeps entries until deleted); `updateAgeOnGet` starts the time of an entry
     *   again on reads; `max` caps the number of entries with O(1) LRU eviction
     */
    constructor(options: {
        stdTTL: number;
        updateAgeOnGet?: boolean;
        max?: number;
    });
    get size(): number;
    /** Returns all currently live (non-expired) keys in the cache. */
    keys(): string[];
    get<T = V>(key: string): T | undefined;
    /** @param ttl - how long this entry stays, in seconds, instead of `stdTTL` */
    set<T = V>(key: string, value: T, ttl?: number): boolean;
    del(key: string): 0 | 1;
    /** Deletes the entries whose key starts with `prefix`. */
    delPrefix(prefix: string): void;
    mget<T = V>(keys: string[]): Promise<Record<string, T | undefined>>;
    mset<T = V>(entries: {
        key: string;
        value: T;
    }[]): boolean;
    mdel(keys: string[]): number;
    flushAll(): void;
    close(): void;
    expire(now: number, budget?: SweepBudget): Generator<void> | void;
    private expireChunked;
    private removeEntry;
    private prepend;
    private unlink;
    private moveToHead;
    private stopIfDone;
    private releaseIfEmpty;
}
export {};
