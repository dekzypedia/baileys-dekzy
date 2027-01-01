import type { ILogger } from './logger.js';
/**
 * Sends the held events when the app didn't ask for it. The error of a listener is logged, so it doesn't stop what the
 * library does next.
 */
export declare const flushEvents: (ev: {
    flush(): boolean;
}, logger: ILogger) => void;
