/**
 * Whether SQLite gave one of these primary result codes, also as one of their extended codes such as
 * `SQLITE_BUSY_SNAPSHOT`. Only `node:sqlite` has the number, in `errcode`. The other drivers have the name in `code`.
 */
export declare const hasSqliteCode: (error: unknown, codes: Record<string, number>) => boolean;
