import type { CacheStore, WAMessage } from '../Types/index.js';
import type { ILogger } from './logger.js';
/** result of {@link claimInboundMessage}, `key` is set only when this call marked the message */
export type InboundClaim = {
    /** true when an earlier stanza already claimed the message */
    duplicate: boolean;
    /** cache key to release when the work on the message fails */
    key?: string;
};
/**
 * A cache for the messages one socket handled, which takes less memory for each than others do.
 *
 * @param stdTTL - how long a message is remembered, in seconds
 */
export declare const makeHandledMessageCache: (stdTTL: number) => CacheStore;
/** claim the (msgId, chat, sender) of a message, a CIPHERTEXT stub stays unclaimed so its resent copy goes through */
export declare const claimInboundMessage: (message: WAMessage, processedMessageCache: CacheStore | undefined, meId: string | undefined, logger?: ILogger) => Promise<InboundClaim>;
