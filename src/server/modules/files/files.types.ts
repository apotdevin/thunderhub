import { NodeType } from '../node/lightning.types';

export type EncodingType = 'hex' | 'utf-8';
export type BitcoinNetwork =
  | 'mainnet'
  | 'regtest'
  | 'testnet'
  | 'testnet4'
  | 'signet';

export type AccountType = {
  type?: string;
  name?: string;
  serverUrl?: string;
  lndDir?: string;
  litDir?: string;
  network?: BitcoinNetwork;
  macaroonPath?: string;
  certificatePath?: string;
  password?: string | null;
  macaroon?: string;
  certificate?: string;
  encrypted?: boolean;
  twofaSecret?: string | null;
  authToken?: string;
  loopServerUrl?: string;
  loopMacaroonPath?: string;
  loopCertificatePath?: string;
};

export type UnresolvedAccountType = {
  type?: string;
  name?: string;
  serverUrl?: string;
  lndDir?: string;
  litDir?: string;
  network?: BitcoinNetwork;
  macaroonPath?: string;
  certificatePath?: string;
  password?: string | null;
  macaroon?: string;
  certificate?: string;
  encrypted?: boolean | string;
  authToken?: string;
  loopServerUrl?: string;
  loopMacaroonPath?: string;
  loopCertificatePath?: string;
};

/** Connection to the account's Lightning Loop daemon (loopd) REST API. */
export type LoopConnection = {
  socket: string;
  /** Hex encoded macaroon. */
  macaroon: string;
  /** PEM encoded TLS certificate. */
  cert: string;
};

export type ParsedAccount = {
  type: NodeType;
  index: number;
  name: string;
  hash: string;
  slug: string;
  socket: string;
  macaroon: string;
  cert: string;
  password: string;
  encrypted: boolean;
  encryptedMacaroon: string;
  twofaSecret: string;
  authToken?: string;
  loop?: LoopConnection;
};

export type AccountConfigType = {
  hashed: boolean | null;
  masterPassword: string | null;
  defaultNetwork: string | null;
  backupsEnabled: boolean | null;
  healthCheckPingEnabled: boolean | null;
  onchainPushEnabled: boolean | null;
  channelPushEnabled: boolean | null;
  privateChannelPushEnabled: boolean | null;
  accounts: AccountType[];
};

export type ConfigType = {
  backupsEnabled: boolean;
  healthCheckPingEnabled: boolean;
  onchainPushEnabled: boolean;
  channelPushEnabled: boolean;
  privateChannelPushEnabled: boolean;
};
