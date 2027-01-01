import type { Sql, SqlDatabase } from './database.js';
/** Whether no other library has opened the database since Baileys made it. */
export declare const isOnlyOurs: (sql: Sql) => Promise<boolean>;
/**
 * Checks the database, and creates what is missing. Existing whatsmeow tables are never changed, and before anything
 * is created everything is checked.
 *
 * @returns whether it has the tables of a fork for post-quantum sessions
 */
export declare const prepareSchema: (db: SqlDatabase) => Promise<{
    hasKyberState: boolean;
}>;
