#![no_std]
use soroban_sdk::{contract, contractclient, contractimpl, panic_with_error, symbol_short, Address, Env, Symbol, String, Vec};

#[derive(Clone)]
pub struct RewardContract;

// Storage keys
const ADMIN_KEY: Symbol = symbol_short!("ADMIN");
const REWARD_COUNT_KEY: Symbol = symbol_short!("COUNT");

#[contract]
impl RewardContract {
	pub fn init(env: Env, admin: Address) {
		if env.storage().instance().has(&ADMIN_KEY) {
			panic_with_error!(&env, Error::AlreadyInitialized);
		}
		admin.require_auth();
		env.storage().instance().set(&ADMIN_KEY, &admin);
		env.storage().instance().set(&REWARD_COUNT_KEY, &0u32);
	}

	// Plantilla: emite evento y aumenta contador. Para tokens reales, integra contrato de token estándar.
	pub fn reward(env: Env, to: Address, site_id: String) -> u32 {
		let admin: Address = env
			.storage()
			.instance()
			.get(&ADMIN_KEY)
			.unwrap_or_else(|| panic_with_error!(&env, Error::NotInitialized));
		admin.require_auth();

		let mut count: u32 = env
			.storage()
			.instance()
			.get(&REWARD_COUNT_KEY)
			.unwrap_or(0u32);
		count = count.saturating_add(1);
		env.storage().instance().set(&REWARD_COUNT_KEY, &count);

		let mut topics: Vec<Symbol> = Vec::new(&env);
		topics.push_back(symbol_short!("reward"));
		env.events().publish((topics, to), (site_id, count));
		count
	}
}

#[derive(Debug, Eq, PartialEq)]
pub enum Error {
	AlreadyInitialized = 1,
	NotInitialized = 2,
}

#[contractclient(name = "RewardClient")]
pub trait RewardContractClient {
	fn init(env: Env, admin: Address);
	fn reward(env: Env, to: Address, site_id: String) -> u32;
}

#[cfg(test)]
mod test {
	use super::*;
	use soroban_sdk::testutils::Address as _;

	#[test]
	fn test_flow() {
		let env = Env::default();
		env.mock_all_auths();
		let contract_id = env.register_contract(None, RewardContract);
		let client = RewardClient::new(&env, &contract_id);
		let admin = Address::generate(&env);
		let user = Address::generate(&env);

		client.init(&admin);
		let count = client.reward(&user, &String::from_str(&env, "tepozteco"));
		assert_eq!(count, 1);
	}
}
