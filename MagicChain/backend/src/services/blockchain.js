import * as SorobanClient from 'soroban-client';
import { getSorobanServer, NETWORK_PASSPHRASE, REWARD_CONTRACT_ID, BACKEND_SECRET_KEY } from '../config/soroban.js';

function assertEnv() {
	if (!process.env.SOROBAN_RPC_URL || !NETWORK_PASSPHRASE) {
		throw new Error('Config Soroban incompleta: SOROBAN_RPC_URL/NETWORK_PASSPHRASE');
	}
}

export async function awardTokens({ wallet, siteId }) {
	assertEnv();
	if (!REWARD_CONTRACT_ID || !BACKEND_SECRET_KEY) {
		return { mock: true, info: 'Contrato/llaves no configurados, retorno simulado', wallet, siteId };
	}
	const server = getSorobanServer();
	const sourceKeypair = SorobanClient.Keypair.fromSecret(BACKEND_SECRET_KEY);
	const sourcePubKey = sourceKeypair.publicKey();
	// Cargar cuenta
	const account = await server.getAccount(sourcePubKey);
	// Construir invocación: función "reward"(to: Address, site_id: String)
	const toAddress = new SorobanClient.Address(wallet);
	const tx = new SorobanClient.TransactionBuilder(account, {
		networkPassphrase: NETWORK_PASSPHRASE,
		fee: '200000'
	})
		.addOperation(
			SorobanClient.Operation.invokeContractFunction({
				contract: REWARD_CONTRACT_ID,
				function: 'reward',
				args: [
					SorobanClient.xdr.ScVal.scvAddress(toAddress.toScAddress()),
					SorobanClient.xdr.ScVal.scvString(siteId)
				]
			})
		)
		.setTimeout(30)
		.build();
	// Simular para obtener footprint
	const sim = await server.simulateTransaction(tx);
	const prepared = await server.prepareTransaction(tx, sim);
	prepared.sign(sourceKeypair);
	const sent = await server.sendTransaction(prepared);
	return { txId: sent.hash, status: sent.status, result: sent.resultMetaXdr ? 'ok' : 'unknown' };
}

export async function getCertificateBySite(siteId) {
	assertEnv();
	// Esta función idealmente leería del contrato de certificaciones.
	// Si no hay contrato, devolvemos null.
	if (!process.env.CERT_CONTRACT_ID) return null;
	// TODO: Implementar lectura real cuando esté definido el contrato
	return { siteId, certificateId: `cert:${siteId}`, onchain: true };
}
