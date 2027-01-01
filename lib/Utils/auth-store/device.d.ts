import type { AuthenticationCreds, KeyPair } from '../../Types/index.js';
import type { Sql, SqlRow, SqlValue } from './database.js';
/** Credentials with a linked phone. After a pairing code was requested, `me` alone says nothing. */
export declare const isPaired: (creds: AuthenticationCreds) => boolean;
/** Drivers return bytes as a `Buffer`, another view, an `ArrayBuffer` or a plain array. */
export declare const bytesOf: (value: unknown) => Buffer<ArrayBuffer>;
/** whatsmeow stores only private keys. */
export declare const keyPairOf: (value: unknown) => KeyPair;
/** The address of a device as whatsmeow writes it: `user:device`, with the kind of address after the user. */
export declare const addressOf: (jid: string) => string;
export declare const encodeCreds: (creds: AuthenticationCreds) => string;
/** Reads the credentials of an account that isn't paired yet. */
export declare const decodeCreds: (text: string) => AuthenticationCreds;
/**
 * The credentials of a paired account: the device of whatsmeow, and what only Baileys knows.
 *
 * @param text - what `encodeCreds` made, if Baileys opened the account before
 */
export declare const credsFromDevice: (device: SqlRow, text: string | undefined) => AuthenticationCreds;
/** Applies catch-up values read from the database to `creds`. */
export declare const applyCatchUp: (creds: AuthenticationCreds, storedNextId: number, highestId: number, keyIds: string[], hasVersion: boolean) => void;
/** Completes credentials with what the keys in the database say, as Go may have used the account since. */
export declare const catchUp: (sql: Sql, creds: AuthenticationCreds, jid: string, storedNextId: number) => Promise<void>;
/** Whether a `whatsmeow_device` row already has the exact column values of `values` (`IS NOT DISTINCT FROM`). */
export declare const deviceMatches: (row: SqlRow, values: SqlValue[]) => boolean;
export type DeviceRow = {
    jid: string;
    identity: Uint8Array;
    values: SqlValue[];
};
/** Credentials as they were at one moment. They can change while a save waits for its turn. */
export type SavedCreds = {
    text: string;
    nextPreKeyId: number;
    /** Once they are paired. */
    device?: DeviceRow;
};
export declare const snapshotCreds: (creds: AuthenticationCreds) => SavedCreds;
/** Whether the database still has this device, and not one that the phone linked later under the same JID. */
export declare const hasDevice: (sql: Sql, jid: string, identity: Buffer) => Promise<boolean>;
/** Adds a device. Unlike `saveDevice` this fails if there is one with the JID, also if another process was faster. */
export declare const addDevice: (sql: Sql, { jid, values }: DeviceRow) => Promise<void>;
/** Saves the device of paired credentials. If the phone linked the same JID anew, everything of the old device goes. */
export declare const saveDevice: (sql: Sql, { jid, identity, values }: DeviceRow, accountId: string) => Promise<void>;
/** Deletes a device with all its keys, and the account in Baileys' own table. */
export declare const deleteDevice: (sql: Sql, jid: string) => Promise<void>;
