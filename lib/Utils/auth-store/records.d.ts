/**
 * Converts Signal records between the core's native protobuf bytes and the JSON
 * that whatsmeow's Go libsignal stores. The JSON shape, the derivation of
 * skipped keys and the stand-in for closed chains follow
 * https://github.com/vinikjkkj/wa-store-migrate (MIT, Copyright (c) 2026
 * vinikjkkj), which moves accounts between zapo, Baileys and whatsmeow.
 */
type GoBytes = string | null;
type GoMessageKey = {
    CipherKey: GoBytes;
    MacKey: GoBytes;
    IV: GoBytes;
    Index: number;
};
type GoChain = {
    SenderRatchetKeyPublic: GoBytes;
    SenderRatchetKeyPrivate: GoBytes;
    ChainKey: {
        Key: GoBytes;
        Index: number;
    };
    MessageKeys: GoMessageKey[] | null;
};
export type GoState = {
    LocalIdentityPublic: GoBytes;
    LocalRegistrationID: number;
    NeedsRefresh: boolean;
    PendingKeyExchange: unknown;
    PendingPreKey: {
        PreKeyID: {
            Value: number;
            IsEmpty: boolean;
        } | null;
        SignedPreKeyID: number;
        BaseKey: GoBytes;
        KyberPreKeyID?: unknown;
        KyberCiphertext?: unknown;
    } | null;
    PreviousCounter: number;
    ReceiverChains: GoChain[] | null;
    RemoteIdentityPublic: GoBytes;
    RemoteRegistrationID: number;
    RootKey: GoBytes;
    SenderBaseKey: GoBytes;
    SenderChain: GoChain;
    SessionVersion: number;
};
export type GoSession = {
    SessionState: GoState;
    PreviousStates: GoState[] | null;
};
type GoSenderKeyState = {
    Keys: {
        Iteration: number;
        IV: GoBytes;
        CipherKey: GoBytes;
        Seed: GoBytes;
    }[] | null;
    KeyID: number;
    SenderChainKey: {
        Iteration: number;
        ChainKey: GoBytes;
    };
    SigningKeyPrivate: GoBytes;
    SigningKeyPublic: GoBytes;
};
export type GoSenderKey = {
    SenderKeyStates: GoSenderKeyState[] | null;
};
/** A whatsmeow session row as the core's native record. Throws on a row it can't use or read in full. */
export declare const sessionFromGo: (row: Uint8Array) => Uint8Array;
export type GoSessionRow = {
    /** The row, or undefined when the record has no session that can send. */
    row?: Buffer;
    /** Archived states Go could not have loaded. One of them makes Go refuse the whole row. */
    dropped: number;
};
/** A native session record as a whatsmeow row. */
export declare const sessionToGo: (record: Uint8Array) => GoSessionRow;
/** A whatsmeow sender key row as the core's native record. */
export declare const senderKeyFromGo: (row: Uint8Array) => Uint8Array;
/** A native sender key record as a whatsmeow row. */
export declare const senderKeyToGo: (record: Uint8Array) => Buffer;
export {};
