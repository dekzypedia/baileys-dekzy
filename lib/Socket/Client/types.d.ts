import { captureRejectionSymbol, EventEmitter } from 'events';
import { URL } from 'url';
import type { SocketConfig } from '../../Types/index.js';
/** True once there were more, so that a frame needs all its names */
export declare let isEveryNameWatched: boolean;
type Listener = Parameters<EventEmitter['on']>[1];
/** The attributes of this stanza that a `CB:` listener may look at. `undefined` if it can be any. */
export declare const getWatchedAttributes: (tag: string) => ReadonlySet<string> | undefined;
export declare abstract class AbstractSocketClient extends EventEmitter {
    url: URL;
    config: SocketConfig;
    abstract get isOpen(): boolean;
    abstract get isClosed(): boolean;
    abstract get isClosing(): boolean;
    abstract get isConnecting(): boolean;
    /**
     * Called when an async listener on this client rejects. Stanza listeners are async,
     * and without this a rejection is unhandled, which ends the process on default Node.
     */
    onListenerError?: (err: unknown, event: string | symbol) => void;
    constructor(url: URL, config: SocketConfig);
    on(event: string | symbol, listener: Listener): this;
    addListener(event: string | symbol, listener: Listener): this;
    prependListener(event: string | symbol, listener: Listener): this;
    [captureRejectionSymbol](err: unknown, event: string | symbol): void;
    abstract connect(): void;
    abstract close(): void;
    abstract send(str: Uint8Array | string, cb?: (err?: Error) => void): boolean;
}
export {};
