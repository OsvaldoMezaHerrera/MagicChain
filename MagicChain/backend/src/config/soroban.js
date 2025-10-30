import * as SorobanClient from 'soroban-client';

export const NETWORK_PASSPHRASE = process.env.SOROBAN_NETWORK_PASSPHRASE || SorobanClient.Networks.TESTNET;
export const RPC_URL = process.env.SOROBAN_RPC_URL || 'https://soroban-testnet.stellar.org';
export const REWARD_CONTRACT_ID = process.env.REWARD_CONTRACT_ID || '';
export const BACKEND_SECRET_KEY = process.env.BACKEND_SECRET_KEY || '';

let serverInstance = null;

export function getSorobanServer() {
	if (!serverInstance) {
		serverInstance = new SorobanClient.SorobanRpc.Server(RPC_URL, { allowHttp: false });
	}
	return serverInstance;
}
