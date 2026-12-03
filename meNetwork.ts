// ME Network integration layer.
//
// This module is the single place where real ME Network connectivity will be
// wired in. NOTHING in this build performs a network call, wallet connection,
// or transaction. Every export here is either configuration scaffolding or an
// honest description of what is and is not integrated.

export interface MeNetworkConfig {
  rpcUrl: string;
  chainId: string;
  explorerUrl: string;
}

// Values are supplied via environment variables when real integration begins.
// They are intentionally empty by default so the UI can honestly report
// "not configured" instead of guessing at endpoints.
export const meNetworkConfig: MeNetworkConfig = {
  rpcUrl: import.meta.env.VITE_ME_NETWORK_RPC_URL ?? '',
  chainId: import.meta.env.VITE_ME_NETWORK_CHAIN_ID ?? '',
  explorerUrl: import.meta.env.VITE_ME_NETWORK_EXPLORER_URL ?? '',
};

export const isMeNetworkConfigured = Boolean(meNetworkConfig.rpcUrl && meNetworkConfig.chainId);

export type IntegrationState = 'complete' | 'in-progress' | 'not-started';

export interface IntegrationItem {
  area: string;
  state: IntegrationState;
  note: string;
}

export const INTEGRATION_STATUS: IntegrationItem[] = [
  {
    area: 'Interface & navigation',
    state: 'complete',
    note: 'Five screens designed and built for this prototype.',
  },
  {
    area: 'Demo market & portfolio data',
    state: 'complete',
    note: 'All prices, balances and history are clearly labeled sample data.',
  },
  {
    area: 'ME Network wallet connection',
    state: 'not-started',
    note: 'No wallet adapter is integrated. Nothing can connect to a wallet.',
  },
  {
    area: 'Live price feeds',
    state: 'not-started',
    note: 'Prices shown are static demo values, not market data.',
  },
  {
    area: 'On-chain balances',
    state: 'not-started',
    note: 'Portfolio amounts are sample data, never read from a chain.',
  },
  {
    area: 'Trading & transfers',
    state: 'not-started',
    note: 'Buy, sell, send, receive and deposit are disabled stubs that explain their status.',
  },
  {
    area: 'Staking',
    state: 'not-started',
    note: 'The calculator is hypothetical only. No staking rates have been published.',
  },
];

// ---------------------------------------------------------------------------
// Wallet adapter contract. A real adapter (e.g. ME Wallet / EVM injected
// provider) will implement this interface in a later milestone.
// ---------------------------------------------------------------------------

export interface UnsignedTransfer {
  to: string;
  amount: string;
  symbol: string;
}

export interface MeWalletAdapter {
  readonly name: string;
  connect(): Promise<{ address: string }>;
  disconnect(): Promise<void>;
  getAddress(): Promise<string | null>;
  signAndSendTransfer(transfer: UnsignedTransfer): Promise<string>;
}

// Deliberately throws: no adapter exists in this build, and the UI never
// calls this without first explaining that integration has not started.
export function createMeWalletAdapter(): MeWalletAdapter {
  throw new Error(
    'ME Network wallet adapter is not integrated yet. No real wallet connection is available in this build.'
  );
}
