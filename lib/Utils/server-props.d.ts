import type { AuthenticationCreds, ServerProps } from '../Types/index.js';
/** The numbers of the server settings Baileys uses. Some servers send their names instead. */
export declare const SERVER_PROP_CODES: Map<string, string>;
export type SavedServerProps = NonNullable<AuthenticationCreds['serverProps']>;
/** The saved settings if none are missing, as after an update of Baileys. Only then can the server send just the changes. */
export declare const savedServerProps: (creds: AuthenticationCreds) => SavedServerProps | undefined;
export declare const applyServerProps: (serverProps: ServerProps, values: SavedServerProps["values"]) => void;
/** The settings saved in the credentials, or WA Web's defaults. The server doesn't send them again while they are unchanged. */
export declare const makeServerProps: (creds: AuthenticationCreds) => ServerProps;
