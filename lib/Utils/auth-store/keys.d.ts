import type { LidLayout, SignalCreds, SignalDataSet, SignalDataTypeMap } from '../../Types/index.js';
import type { ILogger } from '../logger.js';
import type { Sql, SqlValue } from './database.js';
import { type OwnDevice } from './lid-rows.js';
import { type RowChanges } from './rows.js';
/** The account whose keys are read or written. */
export type KeyOwner = OwnDevice & {
    creds: SignalCreds;
    /** Its LID as in `creds.me`. */
    lid?: string;
    /** Every device that gets a record under its phone number is noted here. */
    layout: LidLayout;
    logger: ILogger;
};
type KeyType = keyof SignalDataTypeMap;
type Found<T extends KeyType> = Map<string, SignalDataTypeMap[T]>;
/** Rows that are only replaced or deleted can be saved together with others. What must read first is a function. */
export type Save = RowChanges | (((sql: Sql) => Promise<void>) & {
    /**
     * Only for Postgres. Saves it in one statement if the account still has this token and nothing is in the way.
     * Otherwise it gives false, and the transaction is needed.
     */
    atOnce?(sql: Sql, id: string, token: string): Promise<boolean>;
});
/** Saves something inside a transaction that has checked the owner. */
export declare const saveWith: (sql: Sql, save: Save) => Promise<void>;
/** One page of IDs, and where the next one starts. */
type Page = {
    ids: string[];
    next?: SqlValue[];
};
/**
 * The rows for some mappings. A pair is one row, so both directions always agree. Data from other stores can have several
 * phone numbers for one LID. Then the one the LID points back at counts.
 *
 * @returns the phone number by LID, and what is only known in the direction from the LID
 */
export declare const pairLids: (lidOf: ReadonlyMap<string, string>, pnOf: ReadonlyMap<string, string>) => {
    pairs: Map<string, string>;
    paired: Set<string>;
    onlyReverse: [string, string][];
};
/** Reads records of one type. */
export declare const readKeys: <T extends KeyType>(sql: Sql, owner: KeyOwner, type: T, ids: string[]) => Promise<Found<T>>;
/** Encodes changes of any types. The result saves them, inside a transaction. */
export declare const encodeKeys: (owner: KeyOwner, data: SignalDataSet) => Save | undefined;
/** Reads one page of the IDs of a type. */
export declare const listKeyIds: (sql: Sql, owner: KeyOwner, type: KeyType, after?: SqlValue[]) => Promise<Page>;
/** Deletes the keys of an account. LID mappings stay, as they belong to all accounts. */
export declare const clearKeys: (sql: Sql, jid: string) => Promise<void>;
export {};
