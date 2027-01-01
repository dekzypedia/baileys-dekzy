import type { BinaryNode } from '../WABinary/index.js';
export type MessageType = 'message' | 'status' | 'call' | 'receipt' | 'notification';
export type OfflineNodeProcessorDeps = {
    isWsOpen: () => boolean;
    onUnexpectedError: (error: Error, msg: string) => void;
    yieldToEventLoop: () => Promise<void>;
    /** Used when a batch ran entirely in the microtasks of the previous check phase */
    yieldAgain?: () => Promise<void>;
    /** Called when no node waits any more */
    onEmpty?: () => void;
};
/**
 * Creates a processor for offline stanza nodes that:
 * - Queues nodes for sequential processing
 * - Yields to the event loop periodically to avoid blocking
 * - Catches handler errors to prevent the processing loop from crashing
 */
export declare function makeOfflineNodeProcessor(nodeProcessorMap: Map<MessageType, (node: BinaryNode) => Promise<void>>, deps: OfflineNodeProcessorDeps, batchSize?: number): {
    enqueue: (type: MessageType, node: BinaryNode) => void;
    start: () => void;
    clear: (isKept: (node: BinaryNode) => boolean) => void;
    readonly isProcessing: boolean;
};
