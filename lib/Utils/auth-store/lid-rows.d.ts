import type { LidLayout } from '../../Types/index.js';
import type { ILogger } from '../logger.js';
import type { Sql } from './database.js';
/** The device whose rows a statement may touch. */
export type OwnDevice = {
    /** Its JID, which is in every row. */
    jid: string;
    /** Its phone number address, as whatsmeow writes it: `user:device`. */
    address: string;
};
/** Notes that a device has a session, an identity key or a sender key, unless the address has a LID. */
export declare const notePhoneNumber: (layout: LidLayout, type: keyof LidLayout, address: string) => void;
/** Records a phone-number address in `map`, grouped by phone number. */
export declare const addPhoneAddress: (map: Map<string, string[]>, address: string) => void;
/**
 * Moves everything that is still under a phone number although the LID is known. Go does it when it learns of the LID,
 * but only for the account that is connected. Baileys would do it too, but only for the devices it uses.
 *
 * @returns what remains under phone numbers
 */
export declare const moveAllToLid: (sql: Sql, device: OwnDevice, logger: ILogger, prefetched?: [Map<string, string[]>, Map<string, string[]>, Map<string, string[]>]) => Promise<LidLayout>;
