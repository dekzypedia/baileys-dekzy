export type AppStateKeys = {
    indexKey: Uint8Array;
    valueEncryptionKey: Uint8Array;
    valueMacKey: Uint8Array;
    snapshotMacKey: Uint8Array;
    patchMacKey: Uint8Array;
};
export declare const expandAppStateKeysWithHkdf: (keydata: Uint8Array) => AppStateKeys;
export declare const expandAppStateMutationKeys: (keydata: Uint8Array) => AppStateKeys;
export declare const expandAppStateValueMacKey: (bytes: Uint8Array) => Buffer;
export declare const ltHashSubtractThenAdd: (base: Uint8Array, subtract: Uint8Array[], add: Uint8Array[]) => Uint8Array;
