import type { proto } from 'protococktail';
/** The shape a caller chose for the name of the flow in the `<biz>` node */
export type NamedBizMode = 'merchant' | 'interactive';
/** Kept beside the message, so the choice also applies when a retry sends the same message again */
export declare const bizModes: WeakMap<proto.Message.IInteractiveMessage, "compat" | NamedBizMode>;
/** Interactive messages whose caller opted out of automatic per-device `cta_copy` patching */
export declare const noHybridInteractivePatch: WeakSet<proto.Message.IInteractiveMessage>;
/** Carries the chosen button format and flow name over to a copy of the message. */
export declare const keepInteractiveChoices: (from: proto.IMessage, to: proto.IMessage) => void;
