import type { Chat, ChatUpdate, CoreEventSink } from '../Types/index.js';
type FirstSync = {
    /** Call after chats were emitted. What waited for them goes out. */
    addChats(chats: Chat[]): void;
    /** Call for a live message or setting. */
    addLive(update: ChatUpdate): void;
    /** Call when all settings have come. The ones that wait stay until their chat is there. */
    finish(): void;
    /** Call when the socket ends. */
    stop(): void;
    /** Takes the events of app state changes in place of the socket's emitter. */
    sink: CoreEventSink;
};
export declare const getFirstSync: (ev: CoreEventSink) => FirstSync | undefined;
/**
 * Keeps the chat settings of an account's first sync until their chat was emitted, as WhatsApp Web does with orphan
 * mutations (WAWebSyncdOrphan). Chats come in several history parts, before and after the settings.
 *
 * Settings come in the order they were made, live ones too, because a collection is synced and changed one at a time.
 * Only messages can be newer than a setting that comes after them.
 */
export declare const startFirstSync: (ev: CoreEventSink, maxChats?: number) => FirstSync;
export {};
