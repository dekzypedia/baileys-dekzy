import type { LIDMapping, SignalKeyStoreWithTransaction } from '../Types/index.js';
import type { ILogger } from '../Utils/logger.js';
export declare class LIDMappingStore {
    private readonly mappingCache;
    private readonly keys;
    private readonly logger;
    private pnToLIDFunc?;
    private onMappingUpdate?;
    private inflightLIDLookups?;
    private inflightPNLookups?;
    /** the saves that may be changing the store right now */
    private readonly saving;
    /** what a transaction saved. The last save of a pair decides about its event */
    private stagedPairs?;
    /** for each read that is still in use: the saves that may have changed the store since it began */
    private readonly reads;
    /** for each read or save that still runs: the pairs that the key store said were saved since, maybe by another account */
    private readonly reported?;
    /**
     * PN users whose last store write failed, mapped to every LID whose reverse row may have been left behind
     * (both new and displaced LIDs across repeated failures). Kept in a separate lazy TtlCache with the same 3-day
     * TTL as pairs so failed-save markers are never evicted by LRU while needed, yet still expire after 3 days.
     */
    private failedSaves?;
    /** The rows that the other direction does not confirm, and whether WhatsApp had no LID for the number either */
    private conflicts?;
    constructor(keys: SignalKeyStoreWithTransaction, logger: ILogger, pnToLIDFunc?: (jids: string[]) => Promise<LIDMapping[] | undefined>, onMappingUpdate?: (mapping: LIDMapping) => void);
    /** Call it before reading, and `reads.delete` when what was read isn't needed any more. */
    private startRead;
    /** Call it before reading or saving, and `reported.delete` afterwards. Only a store with `lidLayout` reports pairs. */
    private watchReports;
    /**
     * Reads rows, each with the row of the other direction. A row counts only if the other one agrees.
     */
    private readRows;
    /** Reads rows, and remembers the pairs in them that no save has changed in the meantime. */
    private readPairs;
    private getFailedSaves;
    private recordFailedLid;
    private recordFailedBatch;
    /** Drops a PN entry together with the other direction, as half a pair would stay when the contact changes later. */
    private uncachePn;
    private uncacheLid;
    private uncachePair;
    private cachePair;
    private startSave;
    storeLIDPNMappings(pairs: LIDMapping[], options?: {
        emit?: boolean;
        moveSessions?: (pairs: LIDMapping[]) => Promise<boolean>;
        fresh?: boolean;
        /** throws if nobody waits for the pairs any more */
        checkConnection?: () => void;
    }): Promise<void>;
    /** Registered before the write, as the transaction may end while the write returns. */
    private publishAfter;
    private endStaged;
    private markSuperseded;
    /** A store may finish an older write after acknowledging a newer one. */
    private supersede;
    private publish;
    private report;
    /** Reports the pairs that the store has after all. */
    private reportStored;
    getLIDForPN(pn: string, options?: {
        useUSync?: boolean;
    }): Promise<string | null>;
    getLIDsForPNs(pns: string[], options?: {
        useUSync?: boolean;
    }): Promise<LIDMapping[] | null>;
    private resolveLIDPair;
    private _getLIDsForPNsImpl;
    getPNForLID(lid: string): Promise<string | null>;
    getPNsForLIDs(lids: string[]): Promise<LIDMapping[] | null>;
    private resolvePNPair;
    private _getPNsForLIDsImpl;
    /**
     * Close the cache and release resources
     */
    close(): void;
}
export declare const storesMemberPairs: (store: LIDMappingStore) => boolean;
/**
 * Whether the last lookup of a user found a row that the other direction does not confirm.
 *
 * Not a method: apps can make a signal repository of their own, and its mapping store would lack it.
 * @internal
 */
export declare const hasConflictingRows: (store: LIDMappingStore, jid: string) => boolean;
/**
 * Drops a pair from the cache of a mapping store, so that the key store is asked for it again.
 *
 * Not a method: apps can make a signal repository of their own, and its mapping store would lack it.
 *
 * @internal
 */
export declare const forgetLidPair: (store: LIDMappingStore, pnUser: string, lidUser: string) => void;
/**
 * Drops what the cache of a mapping store says against a pair that was saved, maybe by another account.
 *
 * @internal
 */
export declare const keepOnlyLidPair: (store: LIDMappingStore, pnUser: string, lidUser: string) => void;
