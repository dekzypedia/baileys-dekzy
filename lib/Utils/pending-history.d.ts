import type { AuthenticationCreds, BaileysEventEmitter, MessageUpsertType, MinimalMessage, SocketConfig, WAMessage } from '../Types/index.js';
import type { ILogger } from './logger.js';
import type { MessageSecretStore } from './message-secret-store.js';
/** Largest notification that is kept. Only one with the history inside gets near it, and creds are saved often. */
export declare const MAX_KEPT_NOTIFICATION_BYTES: number;
/** A history chunk that is being processed */
export type HistoryChunk = {
    /** An earlier login started it, so the app has its notification already. */
    isResumed: boolean;
    /** Whether the app got a chunk of the first sync that `processedHistoryMessages` doesn't have yet. */
    hasReported: () => boolean;
    /** Throws after a logout. Call it in the same step as each write or event. */
    assertActive: () => void;
    /** Called right after the event of the chunk was emitted. */
    onReported: (isConversationSync: boolean) => void;
    /** Called instead of processing the chunk when it was received before. */
    onDuplicate: () => void;
    /** Called when processing failed. The next login starts it again. */
    onFailed: () => void;
};
type PendingHistoryContext = {
    creds: AuthenticationCreds;
    ev: BaileysEventEmitter;
    logger: ILogger;
    secrets: Pick<MessageSecretStore, 'whenSaved'>;
    shouldSync: SocketConfig['shouldSyncHistoryMessage'];
    isOwnJid: (jid: string) => boolean;
    sendReceipt: (msg: MinimalMessage) => Promise<void>;
    upsert: (msg: WAMessage, type: MessageUpsertType, chunk: HistoryChunk) => Promise<void>;
};
/** Keeps the notification of every history chunk in the credentials until the app has the chunk and the phone knows. */
export declare class PendingHistory {
    private readonly context;
    private open;
    private session;
    private isLoggedIn;
    private isCaughtUp;
    constructor(context: PendingHistoryContext);
    /** Asks the app about a new notification and keeps it. Gives `undefined` for any other message. */
    receive({ key, message, messageTimestamp }: WAMessage): boolean | undefined;
    /** Processes a chunk. It is finished in the background, as nothing else depends on that. */
    process(msg: WAMessage, type: MessageUpsertType, isResumed?: boolean): Promise<void>;
    /** Goes on after a login with what was left, one chunk at a time. */
    private resume;
    onLogin(): void;
    /** Can come before `onLogin`. Earlier would be too early: what is sent again comes first. */
    onCaughtUp(): void;
    onConnectionEnd(isLogout: boolean): void;
    /** Everything goes on until the logout was sent, so there is nothing to undo when that fails. */
    logout(send: () => Promise<void>): Promise<void>;
    private isActive;
    private clear;
    /** Confirms a chunk once the app has its event and its secrets are saved. Never throws. */
    private finish;
    /** Replaces or removes the entry of a chunk. Reads and changes the list at once, so chunks can't undo each other. */
    private update;
    private emit;
}
export {};
