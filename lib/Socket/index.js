import { DEFAULT_CONNECTION_CONFIG } from '../Defaults/index.js';
import { makeCommunitiesSocket } from './communities.js';
/**
 * Creates a socket and connects it to WhatsApp.
 *
 * @param config - only `auth` is required; see {@link SocketConfig} for every option and
 * {@link DEFAULT_CONNECTION_CONFIG} for the defaults
 * @returns the socket
 *
 * @example
 * ```ts
 * const { state, saveCreds } = await useSqliteAuthState({ dbPath: './session.db' })
 * const sock = makeWASocket({ auth: state })
 * sock.ev.on('creds.update', saveCreds)
 * ```
 * @see https://baileys.wiki/quickstart
 */
const makeWASocket = (config) => {
    const newConfig = {
        ...DEFAULT_CONNECTION_CONFIG,
        ...config
    };
    const sock = makeCommunitiesSocket(newConfig);
    // the socket layers copy each other with `...sock`, which turns getters into the
    // value they had when the socket was created; define the live ones on the final object
    const { creds } = sock.authState;
    return Object.defineProperties(sock, {
        user: {
            get: () => creds.me,
            enumerable: true,
            configurable: true
        },
        status: {
            get: sock.getStatus,
            enumerable: true,
            configurable: true
        }
    });
};
export default makeWASocket;
