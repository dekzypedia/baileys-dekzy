export declare const registerDueEvents: (ev: object, send: () => void, whenSent: () => Promise<void> | undefined) => void;
/** Sends the held events now if they only wait for that delay. Does nothing while anything still holds them back. */
export declare const sendDueEvents: (ev: object) => void | undefined;
/** Waits until the app got the event that was just emitted. Gives nothing if it was not held back. */
export declare const whenEventSent: (ev: object) => Promise<void> | undefined;
