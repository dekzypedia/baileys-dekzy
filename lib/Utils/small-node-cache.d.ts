import NodeCache from '@cacheable/node-cache';
/**
 * Every `NodeCache` holds a second, empty cache of about 16 maps, which it only uses to clone values. This lets go of
 * it, and makes it again when something asks for it, as an app can still turn cloning on in `options`.
 *
 * It is a private field of the package. When it is missing or looks different, the cache stays as it is.
 */
export declare const releaseCloneMemory: (cache: object) => void;
/**
 * Makes a `NodeCache` that returns its values without cloning them, and takes less memory while it is empty.
 *
 * @param stdTTL - how long an entry is kept, in seconds
 */
export declare const makeSmallNodeCache: <T>(stdTTL: number) => NodeCache<T>;
