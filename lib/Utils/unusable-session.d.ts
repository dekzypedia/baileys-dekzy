import { type BinaryNode } from '../WABinary/index.js';
/** Whether the `<retry>` of a retry receipt says that the device can't use its session with us. */
export declare const isSessionUnusable: (chatJid: string, { attrs }: BinaryNode) => boolean;
