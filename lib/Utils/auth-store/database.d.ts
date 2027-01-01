import type { ILogger } from '../logger.js';
import { type SqliteConnection } from '../use-sqlite-auth-state.js';
export type SqlValue = string | number | boolean | Uint8Array | null;
/** Numbers of 64 bits come back as text from Postgres, so read them with `Number()`. */
export type SqlRow = Record<string, unknown>;
/** Runs statements inside one transaction. They have `?` where a value goes, never the value itself. */
export interface Sql {
    readonly dialect: 'sqlite' | 'postgres';
    all(text: string, params?: SqlValue[]): Promise<SqlRow[]>;
    run(text: string, params?: SqlValue[]): Promise<void>;
    /** Runs a write statement and returns the number of affected rows when the driver reports it without RETURNING. */
    runChanges?(text: string, params?: SqlValue[]): Promise<number>;
    /** Inserts rows, with `onConflict` as the end of the statement. No two rows may have the same key. */
    insert(table: string, columns: readonly string[], rows: SqlValue[][], onConflict: string): Promise<void>;
    /** A condition for a column whose value is in a list, and the one parameter it takes. */
    among(column: string, values: readonly SqlValue[]): {
        condition: string;
        param: SqlValue;
    };
}
export interface TransactionOptions {
    /**
     * Whether what is saved must also survive a power cut, although that takes longer. Postgres does that anyway, unless
     * its `synchronous_commit` is off.
     */
    isDurable?: boolean;
    /** Whether a statement may take minutes, or wait for one of another process that does. */
    isLong?: boolean;
}
export interface SqlDatabase {
    readonly dialect: Sql['dialect'];
    /**
     * Each statement is a transaction of its own. They may see changes that others commit in between. As `work` runs again
     * after a deadlock, only one statement may change something.
     */
    autocommit<T>(work: (sql: Sql) => Promise<T>): Promise<T>;
    /** Reads everything as it was at one moment. This also works in a database that can only be read. */
    snapshot<T>(work: (sql: Sql) => Promise<T>, options?: Pick<TransactionOptions, 'isLong'>): Promise<T>;
    /** Saves everything `work` does, or nothing if it throws. After a deadlock, `work` runs again. */
    transaction<T>(work: (sql: Sql) => Promise<T>, options?: TransactionOptions): Promise<T>;
    /** Whether the same work can succeed a moment after this error. Never, if it's missing. */
    isTemporary?(error: unknown): boolean;
    /** Whether a change may have been saved although it gave this error. Never, if it's missing. */
    isUnclear?(error: unknown): boolean;
    /** Whether the database works, and only refused the values it got. Then the same statement can succeed with others. */
    isRefusal(error: unknown): boolean;
    /** Why nothing works any more until the database is opened anew. Every call throws it, too. */
    lost?(): Error | undefined;
    close(): Promise<void>;
}
/** The parts of a `pg` connection that the store uses. */
export interface PostgresClient {
    /** Runs one statement. */
    query(text: string, values?: unknown[]): Promise<{
        rows: SqlRow[];
    }>;
    /** Gives the connection back to the pool, or closes it when there is an error. */
    release(error?: Error): void;
    /** Listens for a lost connection. Without a listener, `pg` lets it end the process. */
    on?(event: 'error', listener: (error: Error) => void): unknown;
    /** Stops listening. */
    removeListener?(event: 'error', listener: (error: Error) => void): unknown;
}
/** The parts of a `pg` `Pool` that the store uses. */
export interface PostgresPool {
    /** Takes a connection out of the pool. */
    connect(): Promise<PostgresClient>;
    /** Listens for the loss of a connection that nobody uses. Without a listener, `pg` lets it end the process. */
    on?(event: 'error', listener: (error: Error) => void): unknown;
    /** Listens for a connection that `connect` is about to give out. */
    on?(event: 'acquire', listener: (client: PostgresClient) => void): unknown;
    /** Stops listening. */
    removeListener?(event: 'error', listener: (error: Error) => void): unknown;
    /** Stops listening. */
    removeListener?(event: 'acquire', listener: (client: PostgresClient) => void): unknown;
}
export declare const openSqliteDatabase: (db: SqliteConnection) => SqlDatabase;
/** @param limitMs - only tests have another one */
export declare const openPostgresDatabase: (pool: PostgresPool, logger: ILogger, limitMs?: number) => SqlDatabase;
