import { proto } from 'protococktail';
import type { LIDMappingStore } from '../Signal/lid-mapping.js';
import type { ChatMutation, SignalKeyStore, WAMessage, WAMessageKey } from '../Types/index.js';
import type { ILogger } from './logger.js';
import { type MessageAddonParent } from './message-addon.js';
/**
 * Escapes the id separator and every character a bundled or file-based key store
 * may rewrite: `:` `/` `\` (useMultiFileAuthState), Windows-reserved file name
 * characters, control characters and `%` itself.
 */
export declare const escapeIdPart: (part: string) => string;
/**
 * Reads the disappearing messages timer a message was sent with.
 *
 * @param message - the content
 * @returns the seconds, or `undefined` if the message carries no timer. A status carries none, though it ends too
 */
export declare const getEphemeralExpiration: (message: proto.IMessage | null | undefined) => number | undefined;
/**
 * Key store id of the `message-secret` record for a message: chat, sender and
 * message id, joined with `_`. Chat and sender are user JIDs without device; for
 * messages we sent the sender is our own PN user. Lookups by the LID/PN alternate
 * of the chat or sender produce a different id, so callers try both forms.
 *
 * Returns undefined when the key is incomplete, or when it is ours and `meId` is not known.
 *
 * @param key - the message
 * @param meId - your own JID
 * @returns the ID, or `undefined`
 */
export declare const getMessageSecretKeyId: (key: WAMessageKey, meId: string | undefined) => string | undefined;
/**
 * Keeps the `messageSecret` of messages Baileys sends, receives and syncs in the
 * auth key store under the `message-secret` type, so addons to those messages
 * (poll votes, event responses, encrypted reactions and comments, edits, bot
 * replies) decrypt without the app's `getMessage`.
 *
 * Writes are synchronous in memory and batched to the key store on the next
 * tick, outside any key store transaction. Storage errors are logged and never
 * reach message processing.
 *
 * Retention follows WhatsApp Web, which keeps a message's secret on the message
 * itself and loses it when the message goes. A secret is deleted when its
 * message is revoked or deleted for me, and when its chat is cleared or deleted
 * (up to the range the action covers). Secrets of disappearing messages and
 * statuses are deleted on the first lookup after the message would have
 * expired. There is no age limit otherwise. whatsmeow, for comparison, keeps
 * secrets until the device is removed.
 */
export declare class MessageSecretStore {
    private readonly keys;
    private readonly getMeId;
    private readonly logger?;
    /** resolves LID/PN alternates, so deletes also reach records stored under the other form */
    private readonly lidMapping?;
    /** keep the secret of every message, or only of polls, events and prompts for a bot */
    private readonly keepsAll;
    /** whether writes may be spread over several turns of the event loop, as nothing waits for them */
    private readonly mayPause;
    private readonly recent;
    private pending;
    /** records taken from `pending` by the running flush, readable until their write is done */
    private inFlight;
    /** ids whose key store delete failed; retried with the next flush unless a newer record replaced them */
    private failedDeletes;
    /** key store reads that are running. What is deleted meanwhile is neither cached nor returned */
    private reads;
    private flushScheduled;
    private retryTimer;
    private retryDelayMs;
    private closed;
    /** the records that each caller of `whenSaved` still waits for */
    private saveWaiters?;
    /** runs key store writes in the context the store was created in, so a write never joins a caller's transaction */
    private readonly runDetached;
    /** key store writes and deletes run one at a time, so a delete is never overtaken by an older write */
    private writes;
    /** chat id prefixes waiting for deletion, with the range end or undefined for the whole chat */
    private chatDeletes;
    private chatDeleteRun;
    constructor(keys: SignalKeyStore, getMeId: () => string | undefined, logger?: ILogger | undefined, 
    /** resolves LID/PN alternates, so deletes also reach records stored under the other form */
    lidMapping?: Pick<LIDMappingStore, "getLIDForPN" | "getPNForLID"> | undefined, 
    /** keep the secret of every message, or only of polls, events and prompts for a bot */
    keepsAll?: boolean, 
    /** whether writes may be spread over several turns of the event loop, as nothing waits for them */
    mayPause?: () => boolean);
    /** Store the secret of one message, if it carries one. Never throws. */
    remember(key: WAMessageKey, message: proto.IMessage | null | undefined, timestampS?: number, ephemeralS?: number | undefined): void;
    /** Store the secrets of received or synced messages. Never throws. */
    rememberMessages(messages: Iterable<WAMessage>): void;
    /** The stored parent for a message key, from memory or the key store. Never throws. */
    get(key: WAMessageKey): Promise<MessageAddonParent | undefined>;
    /**
     * Write queued secrets to the key store now, and retry deletes that failed.
     * Secrets whose write failed stay queued, and a retry is scheduled with a
     * growing delay while anything is left. Never throws
     */
    flush(): Promise<void>;
    /**
     * Writes what is queued when the connection ends, before the app may close its key store. A synchronous key store
     * gets everything; a slower one goes on in the background
     */
    finish(): Promise<void>;
    /** Waits until the secrets queued so far are in the key store or deleted, however long the store fails. */
    whenSaved(): Promise<void> | undefined;
    private settle;
    private flushPending;
    private recordChunkResult;
    /** One key store write. Returns false when it failed */
    private write;
    /** A reusable socket can retry failed writes again once it reconnects. */
    reopen(): void;
    /** Stop retrying failed writes, e.g. when the socket ends. Queued writes still go out with a flush. */
    close(): void;
    /**
     * Delete the secrets of these messages, as WhatsApp Web does when a message
     * is revoked or deleted for me. Also deletes records stored under the
     * LID/PN alternate of the chat or sender. A group message key without a
     * participant deletes every sender's record with that id in the chat.
     * Never throws
     */
    forget(keys: WAMessageKey[]): Promise<void>;
    /**
     * Delete the secrets of a chat, as WhatsApp Web does when a chat is cleared
     * or deleted. With `untilS`, only messages sent at or before that time are
     * affected, like the action's message range; records without a send time
     * are deleted too. Needs `listIds` on the key store to reach records that
     * are no longer in memory. Never throws
     */
    forgetChat(jid: string, untilS?: number): Promise<void>;
    /**
     * Apply an app state mutation that deletes messages on WhatsApp: delete for
     * me, clear chat and delete chat. Other mutations are ignored. Never throws
     */
    applySyncAction({ syncAction, index, operation }: ChatMutation): Promise<void>;
    private deleteQueuedChats;
    /** Record ids a message key may be stored under */
    private idsOf;
    /** Every form of a user or chat JID: itself and its LID/PN alternate, without device */
    private forms;
    /** Ids in memory, queued or in the key store that match */
    private findIds;
    private read;
    /** Deletes records from memory, and keeps the reads that are running from bringing them back */
    private forgetNow;
    /** Delete records now. Ids whose delete failed or was not attempted are kept for a retry */
    private deleteNow;
    /** Delete records in the background. Never throws */
    private drop;
    private serial;
    private scheduleRetry;
    private scheduleFlush;
}
