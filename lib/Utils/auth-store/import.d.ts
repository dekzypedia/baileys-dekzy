import type { SignalDataSet, SignalKeyStore } from '../../Types/index.js';
import type { Sql } from './database.js';
/** Reads every record of another key store. */
export declare const readAll: (keys: SignalKeyStore) => Promise<SignalDataSet>;
/**
 * Saves the LIDs that the store doesn't know yet, and leaves out what it knows better. All accounts share the LIDs, so
 * where the imported ones say something else, the store keeps its own. What is saved under such a phone number would
 * then move to the LID of someone else, so it is left out too. The next message of that contact makes a new session.
 *
 * @returns the other records to save, the LIDs that hold now, and how many contacts have another LID here
 */
export declare const importLids: (sql: Sql, { "lid-mapping": mapping, ...data }: SignalDataSet) => Promise<{
    data: {
        'pre-key'?: {
            [id: string]: import("../../index.js").KeyPair | null;
        } | undefined;
        session?: {
            [id: string]: Uint8Array<ArrayBufferLike> | null;
        } | undefined;
        'sender-key'?: {
            [id: string]: Uint8Array<ArrayBufferLike> | null;
        } | undefined;
        'sender-key-memory'?: {
            [id: string]: {
                [jid: string]: boolean;
            } | null;
        } | undefined;
        'app-state-sync-key'?: {
            [id: string]: import("protococktail").proto.Message.IAppStateSyncKeyData | null;
        } | undefined;
        'app-state-sync-version'?: {
            [id: string]: import("../../index.js").LTHashState | null;
        } | undefined;
        'username-mapping'?: {
            [id: string]: string | null;
        } | undefined;
        'device-list'?: {
            [id: string]: string[] | null;
        } | undefined;
        tctoken?: {
            [id: string]: {
                token: Buffer;
                timestamp?: string;
                senderTimestamp?: number;
            } | null;
        } | undefined;
        'identity-key'?: {
            [id: string]: Uint8Array<ArrayBufferLike> | null;
        } | undefined;
        'message-secret'?: {
            [id: string]: import("../../index.js").MessageSecretRecord | null;
        } | undefined;
    };
    lids: Record<string, string>;
    conflicts: number;
}>;
