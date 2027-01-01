/** Internal hook for socket cleanup, outside the public handler API. */
export declare const CLOSE_NOISE: unique symbol;
export declare const drainNoiseFrames: (handler: object) => Promise<void> | undefined;
export declare const releaseNoiseSession: (handler: object | undefined) => Promise<void> | undefined;
