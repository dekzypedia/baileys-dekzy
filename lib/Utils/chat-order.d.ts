/**
 * The chat in which the app gets a message (see `cleanMessage`). Every device of a contact writes in the same chat,
 * so their messages wait for each other. Everything that locks a chat in `messageMutex` uses this key.
 */
export declare const getChatKey: (jid: string | null | undefined) => string;
/** The place of a message in its chat, from its arrival until it is handed to the lock of the chat */
export declare class ChatOrderSlot {
    private readonly order;
    readonly chat: string;
    /** the connection that the message came from */
    readonly connection: number;
    prev: ChatOrderSlot | undefined;
    next: ChatOrderSlot | undefined;
    /** wakes the message behind this one */
    waiter: (() => void) | undefined;
    done: boolean;
    /** its lookup is over, so it goes on by itself as soon as it is first */
    isReady: boolean;
    constructor(order: ChatOrder, chat: string, 
    /** the connection that the message came from */
    connection: number);
    /** @returns undefined if no earlier message is in the way */
    waitForTurn(): Promise<void> | undefined;
    release(): void;
    private wait;
}
/**
 * Keeps the messages of each chat in the order they arrived while their senders are looked up, which happens outside
 * the lock of the chat. Each chat has one deadline for everything that waits in it, and a limit on how many wait, so
 * slow lookups can't add up. Most messages are alone in their chat, and then there is only their slot.
 */
export declare class ChatOrder {
    /** a message that is alone in its chat, kept here as long as there is room, so it needs no `Map` */
    private lone;
    private readonly chats;
    /** Whether no message of the chat is on its way */
    isFree(chat: string): boolean;
    reserve(chat: string, connection: number): ChatOrderSlot;
    release(slot: ChatOrderSlot): void;
    /** Lets everything go on, in order */
    releaseAll(): void;
    private find;
    private startChain;
    private releaseChain;
    /** A first message that is ready is left to go on, or a later one could overtake it. */
    private limitWaiters;
    private remove;
}
