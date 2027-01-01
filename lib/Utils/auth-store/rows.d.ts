import type { Sql, SqlValue } from './database.js';
/** The types that a value can have in Postgres, which can't tell them from a list of rows. */
type Columns = Record<string, 'text' | 'bigint' | 'bytea' | 'boolean'>;
type Statement = {
    text: string;
    params: SqlValue[];
};
/** One row to save, or to delete if it has no values. */
export type Row = {
    table: RowTable;
    key: SqlValue[];
    values?: SqlValue[];
};
/** A table whose rows are only saved and deleted whole. */
export type RowTable = {
    name: string;
    /** The primary key. The first column has the JID of the account. */
    keys: Columns;
    columns: Columns;
    /** One more statement that these changes can need, a `DELETE` of other rows. It sees everything as it was before them. */
    before?(sql: Sql, rows: Row[]): Statement | undefined;
    /** Whether that deletes rows of this table, which a save before the deletion can have made. */
    hasAliases?: boolean;
};
/** What to save. Kept flat until merged or grouped so single-row saves allocate no maps or key strings. */
export type RowChanges = Row[];
/** Notes a change. It takes the place of an earlier one of the same row. */
export declare const setRow: (changes: RowChanges, table: RowTable, key: SqlValue[], values?: SqlValue[]) => void;
/** Several changes as one, where the last one of a row counts. */
export declare const mergeRows: (all: RowChanges[]) => RowChanges;
/** Whether some changes delete rows of a table with aliases, and others save some. Those can't be one statement. */
export declare const mustStayInOrder: (all: RowChanges[]) => boolean;
/** Saves the changes with one statement after the other, inside a transaction that has checked the owner. */
export declare const saveRows: (sql: Sql, changes: RowChanges) => Promise<void>;
/** Whether `saveOwnedRows` can save the changes. SQLite can't change several tables in one statement. */
export declare const fitsOneStatement: (dialect: Sql["dialect"], changes: RowChanges) => boolean;
/**
 * Saves the changes if the account still has this token, all in one statement. That is a transaction of its own, so
 * nothing has to be waited for in between.
 *
 * @returns false if someone else has the account by now. Then nothing is saved
 */
export declare const saveOwnedRows: (sql: Sql, changes: RowChanges, id: string, token: string) => Promise<boolean>;
export {};
