import type { SignalStore } from 'libsignal';
import type { SocketEventEmitter } from '../Types/index.js';
import type { ILogger } from './logger.js';
/** The decryption of one received message. All its parts share it. */
export type InboundDecryption = {
    /** Whether the socket is destroyed and the server sends the message to the next one. */
    isLeftToNextSocket: () => boolean;
    /** A message key was used up, so the message can't be left any more. */
    hasUsedKey?: boolean;
    /** It was left before any message key was used up. */
    isStopped?: boolean;
};
/** The decryption that the options of a `decryptMessage` or `decryptGroupMessage` call belong to. */
export declare const inboundDecryptions: WeakMap<object, InboundDecryption>;
/** Only the built-in migration accepts the message's lifetime. Keep calls to custom repositories unchanged. */
export declare const inboundMigrations: WeakSet<object>;
export type OpenMessage = Pick<InboundDecryption, 'hasUsedKey'>;
export declare const receiverFor: (creds: object, ev: object) => InboundReceiver | undefined;
/** The set of messages in progress also holds the state of a close, only while needed. */
export declare class InboundReceiver extends Set<OpenMessage> {
    private readonly creds;
    readonly ev: SocketEventEmitter;
    private readonly logger;
    private overdue?;
    /** Monotonic so a system clock change cannot extend the wait. */
    private deadline?;
    private onMessagesDone?;
    private saved?;
    saving?: Promise<void>;
    waiters?: Set<(receiver: InboundReceiver) => void>;
    isDestroyed: boolean;
    constructor(creds: object, ev: SocketEventEmitter, logger: ILogger);
    private hasMessages;
    hasPending(): boolean;
    release(message: OpenMessage): void;
    /** Lets waiting sockets go on when nothing is left to deliver. Held events count too, so it is asked again after they are sent. */
    checkDelivered(): void;
    /** how much longer a socket that is being destroyed may still deliver messages, and `otherwise` for any other */
    getTimeLeft(otherwise?: number): number;
    beginDestroy(releaseBufferedEvents: () => void): void;
    endConnection(): void | Promise<void>;
    private waitForMessages;
    private releaseReplacements;
    private finishDelivery;
    finish(): void | Promise<void>;
}
/** Wait only for other sockets. A reconnect on the same socket keeps its own receive queue. */
export declare const waitForDelivery: (creds: object, ev: object, connect: () => void) => (() => void) | undefined;
/** Throws if the message is left to the next socket. */
export declare const stopIfLeft: (inbound: InboundDecryption) => void;
/**
 * The store for one received message, which stops its decryption when the socket is destroyed. A read may have waited
 * past that, so each one is followed by a check. Nothing else may use this store.
 */
export declare const stopWhenDestroyed: (store: SignalStore, inbound: InboundDecryption) => SignalStore;
