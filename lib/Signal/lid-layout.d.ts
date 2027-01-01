import type { LidLayout } from '../Types/index.js';
/** Lists a device that has, or is about to get, records under its phone number. */
export declare const listDevice: (layout: LidLayout, type: keyof LidLayout, pn: string, device: string) => void;
/** Rows may carry a public key with or without its leading 0x05 type byte. */
export declare const withoutKeyType: (key: Uint8Array) => Uint8Array<ArrayBufferLike>;
/** The identity that a session was made with. Those from older versions can lack a saved one. */
export declare const sessionIdentityOf: (record: unknown) => Uint8Array | undefined;
/** What one address of a device has. The numbers say how good a session is, and 0 is none. */
type DeviceRows = {
    address: string;
    identity?: Uint8Array;
    chat: number;
    status: number;
};
/**
 * Sessions only work with the identity they were made with, so a device can only go on with one. Status messages only
 * count if there is no chat.
 *
 * @param rows - all addresses of one device, and of equal ones the first counts
 * @returns the addresses with another identity, whose rows have to go
 */
export declare const findOtherIdentities: (rows: DeviceRows[]) => string[];
/**
 * Two records of one sender as one, in the core's own format, as each can have keys that the other lacks. Nothing says
 * which of the two is newer. So they take turns, and if there are too many keys, the oldest of both go.
 */
export declare const mergeSenderKeys: (record: Uint8Array, other: Uint8Array) => Uint8Array;
export {};
