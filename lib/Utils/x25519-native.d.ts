import type { KeyObject } from 'crypto';
import type { KeyPair } from '../Types/index.js';
export declare const hasNativeX25519KeyPair: boolean;
export declare const generateNativeX25519KeyPair: (generate?: () => {
    publicKey: unknown;
    privateKey: unknown;
}) => KeyPair | undefined;
export declare const toX25519PrivateKey: (privateKey: Uint8Array) => KeyObject | undefined;
export declare const toX25519PublicKey: (publicKey: Uint8Array) => KeyObject | undefined;
export declare const nativeX25519SharedKey: (privateKey?: KeyObject, publicKey?: KeyObject) => Buffer<ArrayBuffer> | undefined;
export declare const sharedX25519Key: (privateKey: Uint8Array, publicKey: Uint8Array) => Buffer<ArrayBuffer> | undefined;
