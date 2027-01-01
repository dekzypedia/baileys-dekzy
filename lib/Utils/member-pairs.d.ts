import type { SignalDataSet, SignalKeyStore } from '../Types/index.js';
export type Member = {
    pnUser: string;
    lidUser: string;
};
type Insert = (members: readonly Member[]) => Promise<Set<string> | undefined>;
export declare function withMemberInsert<T extends SignalKeyStore>(keys: T, insert: Insert): T;
export declare const memberInsert: (keys: SignalKeyStore) => Insert | undefined;
/** Runs work, and gives the users whose sessions a transaction may have changed in the meantime. */
type SessionWatch = (work: () => Promise<void>) => Promise<Set<string>>;
/** The records of transactions that move sessions to a LID. A watch leaves them out, as nothing stays under the number. */
export declare const sessionMoves: WeakSet<readonly object[]>;
export declare const withSessionWatch: (keys: SignalKeyStore, watch: SessionWatch) => undefined;
/** Only for a store that `addTransactionCapability` made. */
export declare const watchSessions: (keys: SignalKeyStore, work: () => Promise<void>) => Promise<Set<string>>;
/** Only the outermost transaction can publish a pair or confirm that a session moved. */
export type MappingTransaction = {
    sealed: boolean;
    mutations: Pick<SignalDataSet, 'lid-mapping'>;
    onEnd?: ((committed: boolean, saveFailed: boolean) => void)[];
};
export declare const mappingTransactions: WeakMap<SignalKeyStore, () => MappingTransaction | undefined>;
export declare const onRollback: (keys: SignalKeyStore, undo: () => void) => void;
export {};
