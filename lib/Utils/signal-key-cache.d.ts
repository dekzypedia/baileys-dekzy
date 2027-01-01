import type { KeyPair } from '../Types/index.js';
import { type SweepBudget } from './ttl-cache.js';
/**
 * The cache in front of a key store. A login has hundreds of pre-keys, which as single entries take about ten times
 * the memory of their bytes, so it keeps those together in pages. Only this cache does that: the store
 * still has one record per key.
 */
export declare class SignalKeyCache {
    private readonly records;
    private readonly ttlMs;
    private pages;
    /** @param ttl - how long records stay, in seconds */
    constructor(ttl: number);
    get<T>(key: string): T | undefined;
    set<T>(key: string, value: T): void;
    /**
     * Writes a batch of `pre-key` entries with one timestamp read, one expiry
     * registration, and cached page lookups across consecutive numeric IDs.
     */
    setPreKeys(entries: Record<string, KeyPair | null | undefined>, isOutdated?: (key: string) => boolean): number;
    del(key: string): void;
    flushAll(): void;
    expire(now: number, budget?: SweepBudget): Generator<void> | void;
    private expireChunked;
    private dropPreKey;
}
