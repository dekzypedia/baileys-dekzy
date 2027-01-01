import { type LegacySessionRecord } from 'libsignal/session-format';
import type { LIDMapping, SignalAuthState } from '../Types/index.js';
import type { SignalRepositoryWithLIDStore } from '../Types/Signal.js';
import type { ILogger } from '../Utils/logger.js';
type SessionLookup = 'validateSession' | 'getSessionInfo';
/**
 * Looks up a session with a function of the repository. A store with `lidLayout` can move the session to the LID then.
 * If `checkConnection` throws before that is saved, nothing moves, and this throws the same error.
 */
export declare const lookUpSession: <T extends SessionLookup>(repository: Pick<SignalRepositoryWithLIDStore, SessionLookup>, lookup: T, jid: string, checkConnection: () => void) => ReturnType<SignalRepositoryWithLIDStore[T]>;
type SessionWriteListener = (id: string) => void;
/** Notifies a socket when a session is saved under a phone number. */
export declare const onSessionWrite: (repository: object, listener: SessionWriteListener) => boolean;
export declare function makeLibSignalRepository(auth: SignalAuthState, logger: ILogger, pnToLIDFunc?: (jids: string[]) => Promise<LIDMapping[] | undefined>, onMappingUpdate?: (mapping: LIDMapping) => void): SignalRepositoryWithLIDStore;
/**
 * Releases around 6.17.16 stored a sender key as the bare array of state
 * structures, which the store hands back as a JS array rather than bytes. The
 * core reads the legacy record from its JSON text, so re-encode it. Message
 * keys without a seed (written as `{}` by those releases) cannot decrypt
 * anything and are dropped.
 */
export declare const normalizeStoredSenderKey: (stored: unknown) => Uint8Array;
/** A 6.x row as the core's native bytes, or `null` when it has no open session. Throws when the core can't read it. */
export declare function importOpenLegacyRow(row: LegacySessionRecord, creds: SignalAuthState['creds']): Uint8Array | null;
export {};
