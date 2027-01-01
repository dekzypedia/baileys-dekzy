import type { proto } from 'protococktail';
/** fields that only carry keys, or context for the rest of a message */
export declare const KEY_FIELDS: readonly (keyof proto.IMessage)[];
/** Whether a message says or does anything. `getContentType` can't tell: it goes by the names of the fields. */
export declare const hasContent: (message: proto.IMessage | null | undefined) => boolean;
