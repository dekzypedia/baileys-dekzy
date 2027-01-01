import { proto } from 'protococktail';
import type { MessageSendOverrides, PatchedMessageWithRecipientJID, SocketConfig } from '../Types/index.js';
import { type BinaryNode } from '../WABinary/index.js';
type Patch = SocketConfig['patchMessageBeforeSending'];
export declare const getSendOverrides: ({ additionalAttributes, additionalNodes, patchMessageBeforeSending }: MessageSendOverrides) => MessageSendOverrides | undefined;
export declare const forRecipient: (item: PatchedMessageWithRecipientJID) => {
    recipientJid: string | undefined;
    message: proto.IMessage;
};
/** Hooks may patch in place, so they get a copy when the message is used again: for other devices, reporting or retries. */
export declare const copyForPatch: (message: proto.IMessage) => proto.IMessage;
export declare const composePatches: (socketPatch: Patch, sendPatch: Patch) => Patch;
export declare const applySendOverrides: (stanza: BinaryNode, { additionalAttributes, additionalNodes }: MessageSendOverrides) => void;
export {};
