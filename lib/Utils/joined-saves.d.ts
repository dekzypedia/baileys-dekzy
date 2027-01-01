import type { SignalDataSet, SignalKeyStore } from '../Types/index.js';
/**
 * Marks a key store that saves everything one `set()` gets or nothing, and takes less time for one `set()` with several
 * records than for several with one. Other stores may save one record after another, so joining would slow them down.
 *
 * @param store - the key store
 * @param inner - the key store that `store` passes its changes on to, if any. Then this one decides
 * @returns `store` itself. A copy of it, or a wrapper around it, isn't marked. The mark ends when an app replaces
 * its `set()`
 */
export declare const canJoinSaves: <T extends SignalKeyStore>(store: T, inner?: SignalKeyStore) => T;
/**
 * Runs `work`, and saves the changes that its `transactWith` calls make at the same moment together, such as the
 * sessions of all devices a message is encrypted for. Their record locks keep every other save of those records waiting.
 * `transaction()` and a plain `set()` save at once. See {@link save}.
 */
export declare const joinSaves: <T>(work: () => Promise<T>) => Promise<T>;
/**
 * Saves the changes of a `transactWith`, inside {@link joinSaves} together with others of the same moment if the key store
 * is marked. The moment ends when no promise is left that can go on at once, so nothing waits for a timer or the network.
 *
 * @param isRetry - after a pause that the others had as well. Each comes back in a timer of its own, so the moment lasts
 * until all timers that are due have run
 * @returns a promise that ends once this change is saved, or can't be
 */
export declare const save: (store: SignalKeyStore, change: SignalDataSet, isRetry?: boolean) => ReturnType<SignalKeyStore["set"]>;
