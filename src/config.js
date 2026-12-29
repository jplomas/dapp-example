import { chainId, rpcEndpoint } from "./qrl.js";
import { RC1_CHAIN_ID, RC1_EXPLORER_URL, RC1_RPC_URL } from "./wallet.js";

export function readNetworkDefaults() {
  const endpoint = import.meta.env.VITE_QRL_RPC_URL?.trim();
  const expectedChain = import.meta.env.VITE_QRL_CHAIN_ID?.trim();
  const explorer = import.meta.env.VITE_QRL_EXPLORER_URL?.trim();

  return {
    endpoint: rpcEndpoint(endpoint || RC1_RPC_URL),
    chainId: chainId(expectedChain || RC1_CHAIN_ID),
    explorer: rpcEndpoint(explorer || RC1_EXPLORER_URL),
  };
}
