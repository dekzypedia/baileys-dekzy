import type { SignalDataSet, SignalDataTypeMap, SignalKeyStore } from '../Types/index.js';
import type { ILogger } from './logger.js';
declare const allocationHooks: unique symbol;
/** Decides what happens to new pre-keys when saving them takes long. */
export type PreKeyAllocationHooks = {
    /** Throws once the connection that needs the keys has ended. Then they are not saved any more. */
    assertNeeded: () => void;
    /** Another socket has saved other keys at these IDs, so they stay. Runs before the next allocation can start. */
    onTaken?: () => void;
};
type PreKeyAllocation<T = unknown> = (() => Promise<T>) & {
    [allocationHooks]?: PreKeyAllocationHooks;
};
/** Marks the work of a transaction as one that only makes new pre-keys. */
export declare const preKeyAllocation: <T>(hooks: PreKeyAllocationHooks, work: () => Promise<T>) => PreKeyAllocation<T>;
/** The hooks for saving what `work` changed. None if it changed anything else, as that must always be saved. */
export declare const getAllocationHooks: (work: PreKeyAllocation, mutations: SignalDataSet) => PreKeyAllocationHooks | undefined;
/**
 * Pre-key validation + transactional-cache projection.
 *
 * All serialization happens through the {@link LockManager} held by the
 * caller (`auth-utils.addTransactionCapability`), so the validation read and
 * the durable write share one critical section.
 *
 * Methods here are pure data-mutation helpers — they assume the caller is
 * already holding any locks required by the store contract.
 */
export declare class PreKeyManager {
    private readonly store;
    private readonly logger;
    constructor(store: SignalKeyStore, logger: ILogger);
    /** Whether the store has another key at one of these IDs. The same key can be there after a save that failed late. */
    isTaken({ 'pre-key': pending }: SignalDataSet): Promise<boolean>;
    /**
     * In-transaction processing: apply updates to the in-memory cache &
     * mutation set, and route deletions through {@link processDeletions}.
     * Caller holds the outer transaction lock.
     */
    processOperations<T extends keyof SignalDataTypeMap>(data: SignalDataSet, keyType: T, transactionCache: SignalDataSet, mutations: SignalDataSet, isInTransaction: boolean, transaction?: {
        sealed: boolean;
    }): Promise<void>;
    /**
     * Non-transactional pre-deletion validation: drop deletions from `data`
     * whose targets don't exist in the store. Mutates `data` in place. The
     * caller is expected to hold a lock that spans this validation read *and*
     * the subsequent durable write — otherwise a concurrent writer can flip
     * the existence state between our read and the caller's write.
     */
    validateDeletions<T extends keyof SignalDataTypeMap>(data: SignalDataSet, keyType: T): Promise<void>;
    private processDeletions;
}
export {};
