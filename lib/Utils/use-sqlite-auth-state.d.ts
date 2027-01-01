import type BetterSqlite3Module from 'better-sqlite3';
import type { AuthenticationState } from '../Types/index.js';
/** A live `better-sqlite3` database handle (the instance type, not the constructor). */
type BetterSqliteDatabase = BetterSqlite3Module.Database;
/** The constructor exposed by `better-sqlite3`'s `export =` default. */
type BetterSqliteConstructor = typeof BetterSqlite3Module;
/** The SQLite drivers `useSqliteAuthState` can run on. */
export type SqliteAuthStateDriver = 'better-sqlite3' | 'node:sqlite' | 'bun:sqlite';
/**
 * The parts of a `node:sqlite` `DatabaseSync` handle this adapter uses.
 * Declared here because the package's `@types/node` baseline (Node 20)
 * has no `node:sqlite` types; a real `DatabaseSync` fits this shape.
 */
export interface NodeSqliteDatabase {
    /** Whether a transaction is open; present from Node 22.16. */
    readonly isTransaction?: boolean;
    /** Runs SQL without returning rows. */
    exec(sql: string): void;
    /** Prepares a statement. */
    prepare(sql: string): NodeSqliteStatement;
    /** Closes the database. */
    close(): void;
}
interface NodeSqliteStatement {
    get(...params: unknown[]): unknown;
    run(...params: unknown[]): unknown;
    all?(...params: unknown[]): unknown[];
    iterate(...params: unknown[]): Iterator<unknown>;
}
type NodeSqliteConstructor = new (path: string) => NodeSqliteDatabase;
/**
 * The parts of a `bun:sqlite` `Database` handle this adapter uses. Declared
 * here so the package needs no Bun types; a real Bun `Database` fits this
 * shape. Bun reports an open transaction as `inTransaction` where
 * `node:sqlite` uses `isTransaction`.
 */
export interface BunSqliteDatabase {
    /** Whether a transaction is open. */
    readonly inTransaction: boolean;
    /** Runs SQL without returning rows. */
    exec(sql: string): void;
    /** Prepares a statement. */
    prepare(sql: string): NodeSqliteStatement;
    /**
     * Bun names this parameter `throwOnError` ("throw if in use"). Passing
     * `true` also finalizes retained prepared statements and releases the
     * file in current Bun, but that release is observed behaviour, not what
     * Bun's docs promise — do not "simplify" callers back to a plain
     * `close()`, which leaves retained statements and the native
     * connection alive.
     */
    close(throwOnError?: boolean): void;
}
type BunSqliteConstructor = new (path: string) => BunSqliteDatabase;
/** A pre-opened handle from any supported driver. */
type SqliteDatabaseHandle = BetterSqliteDatabase | NodeSqliteDatabase | BunSqliteDatabase;
/** One statement API for every driver. */
export interface SqliteStatement {
    get(...params: unknown[]): unknown;
    run(...params: unknown[]): unknown;
    all?(...params: unknown[]): unknown[];
    iterate(...params: unknown[]): Iterable<unknown>;
}
/** One connection API for every driver. */
export interface SqliteConnection {
    readonly driver: SqliteAuthStateDriver;
    exec(sql: string): void;
    prepare(sql: string): SqliteStatement;
    /** Runs `fn` inside `BEGIN IMMEDIATE … COMMIT`; any throw rolls the whole call back. */
    immediateTransaction<A>(fn: (arg: A) => void): (arg: A) => void;
    /** Whether a transaction is currently open on this handle. */
    inTransaction?(): boolean;
    close(): void;
}
/**
 * Module loaders, kept in one object so the fallback order can be tested
 * without uninstalling packages. Only meant for those tests. Without the
 * `internal` tag, as builds strip what has it and 7.3.0 already exports this.
 */
export declare const sqliteDriverLoaders: {
    'better-sqlite3': () => Promise<BetterSqliteConstructor>;
    'node:sqlite': () => Promise<NodeSqliteConstructor>;
    'bun:sqlite': () => Promise<BunSqliteConstructor>;
};
/**
 * Open `dbPath` with the requested driver, or pick one: the built-in on Bun,
 * where better-sqlite3 cannot run; elsewhere better-sqlite3 if it imports,
 * else `node:sqlite`; else throw an error naming the options.
 */
export declare function openSqlite(dbPath: string, driver: SqliteAuthStateDriver | undefined, busyTimeoutMs?: number): Promise<SqliteConnection>;
/** SQLite cuts text off at a NUL, or replaces broken Unicode, so two IDs could become the same. */
export declare const isStorable: (id: string) => boolean;
type SqliteAuthStateOptions = {
    /**
     * Filesystem path to the SQLite database file. The file will be created if
     * it does not exist. Use `':memory:'` for an in-process ephemeral store
     * (useful in tests).
     */
    dbPath: string;
    /**
     * Which SQLite driver opens `dbPath`. When omitted, Bun uses its built-in
     * `bun:sqlite`; elsewhere `better-sqlite3` is used if it can be imported,
     * otherwise `node:sqlite`. Every driver reads and writes the same file
     * format and schema.
     */
    driver?: SqliteAuthStateDriver;
    /**
     * A pre-opened handle to use instead of opening `dbPath`: a
     * `better-sqlite3` `Database`, a `node:sqlite` `DatabaseSync`, or a
     * `bun:sqlite` `Database`. The driver is detected from the handle, and
     * `close()` still closes it.
     */
    database?: SqliteDatabaseHandle;
};
/**
 * Keeps your credentials and keys in one SQLite file. Safe to use from several processes, and each change is saved
 * completely or not at all.
 *
 * To move an existing `useMultiFileAuthState()` folder here, see {@link migrateAuthState}.
 *
 * @param opts - where the file is, and which SQLite driver to use
 * @returns the state to pass as `auth`, `saveCreds()` to call on `creds.update`, and `close()` to close the file
 */
export declare function useSqliteAuthState(opts: SqliteAuthStateOptions): Promise<{
    state: AuthenticationState;
    saveCreds: () => Promise<void>;
    close: () => void;
}>;
/**
 * Switches a file to WAL. While another process does the same to a new file,
 * SQLite reports it as locked at once, without waiting for `busy_timeout`.
 */
export declare const enableWal: (db: SqliteConnection, busyWaitMs?: number) => Promise<void>;
/**
 * Whether a transaction is open. After a failed change, later ones would then look saved without being so. Gives `ours`
 * if it is the one opened here to find out, because SQLite could not undo it.
 */
export declare const isInTransaction: (db: SqliteConnection) => boolean | "ours";
/** The drivers disagree about any other path: one opens a file, another a temporary database that is lost on close. */
export declare const assertFilePath: (dbPath: string) => void;
export {};
