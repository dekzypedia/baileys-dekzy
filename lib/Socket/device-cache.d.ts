import NodeCache from '@cacheable/node-cache';
import type { PossiblyExtendedCacheStore } from '../Types/index.js';
import type { ILogger } from '../Utils/logger.js';
import { type BinaryNode, type FullJid, type JidWithDevice } from '../WABinary/index.js';
/** Device info with wire JID. */
export type DeviceWithJid = JidWithDevice & {
    jid: string;
};
export declare const deviceCacheKey: ({ user, server }: FullJid) => string;
export declare const matchesDeviceRoster: (key: string, devices: FullJid[]) => boolean;
/**
 * Finds the devices that need no query: explicit devices and bots first, then the cached rosters.
 *
 * @returns the devices, and the users to ask WhatsApp about
 */
export declare const resolveCachedDevices: (jids: string[], useCache: boolean, cache: PossiblyExtendedCacheStore | NodeCache<FullJid[]>, logger: ILogger) => Promise<{
    deviceResults: DeviceWithJid[];
    toFetch: string[];
}>;
/** Keeps track of the device queries that are not answered yet, as an answer can be older than a change we hear of */
export declare const makeDeviceLookups: () => {
    /** @returns the lists that change until `end` is called */
    start: (users: string[]) => {
        changed: Set<string>;
        end: () => boolean;
    };
    /** Call it in the lock of the cached lists, also when none is cached */
    markChanged: (keys: Iterable<string>) => void;
    /** The keys of the lists that are being looked up */
    keys: () => string[];
};
/** The hash that stands for a contact in some notifications (WAWebApiContact.getContactHash) */
export declare const contactHash: (user: string) => string;
/** An IQ-wide 406 identifies removed devices only for an all-companion request (WAWebManageE2ESessionsJob). */
export declare function refusedCompanionRosters(wireJids: string[], mapped: {
    pn: string;
    lid: string;
}[], response?: BinaryNode): string[];
