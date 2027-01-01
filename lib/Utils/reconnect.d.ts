import type { ReconnectContext } from '../Types/index.js';
/**
 * The reconnect policy sockets created with `autoConnect: false` use by default.
 * - closed by `disconnect()` or `logout()`: stop
 * - logged out, forbidden, replaced by another client, multi-device mismatch: stop
 * - restart required (515, sent after pairing): reconnect at once on the first attempt in a row; repeated 515s without
 *   a successful open in between fall through to the normal backoff (or stop if not paired yet)
 * - not paired yet (for example the QR codes ran out): stop, so a QR loop does not run forever
 * - anything else: back off 1 s, 2 s, 4 s ... up to 30 s, jittered by +/-25% around the backoff and capped at 30 s.
 *   The first attempt doesn't wait that 1 s if the connection was lost (408, 428) after it was open for 10 s (0-249 ms)
 *
 * @param context - why the connection closed, and how often it was tried
 * @returns how long to wait in milliseconds, or `false` to stop
 */
export declare const defaultReconnectPolicy: ({ statusCode, initiatedBy, attempt, isLoggedIn, openForMs }: ReconnectContext) => number | false;
