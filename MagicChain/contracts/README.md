# Contratos Soroban (Plantilla)

Este directorio contiene el contrato `reward` que expone:
- `init(admin: Address)`: establece el administrador.
- `reward(to: Address, site_id: String) -> u32`: solo el admin puede llamar; emite evento y aumenta un contador on-chain. Integra token estándar según tu diseño si quieres transferir tokens reales.

## Prerrequisitos
- Rust y `cargo` (stable)
- `soroban-cli` instalado:
```bash
cargo install --locked soroban-cli
```

## Compilar
Desde `contracts/reward`:
```bash
soroban contract build
# El artefacto se genera en target/wasm32-unknown-unknown/release/reward.wasm
```

Si prefieres usar cargo puro (no recomendado para deploy):
```bash
cargo build --target wasm32-unknown-unknown --release
```

## Configurar red testnet
```bash
soroban config network add testnet \
  --rpc-url https://soroban-testnet.stellar.org \
  --network-passphrase "Test SDF Network ; September 2015"

# Importa/crea la cuenta que actuará como admin (usada también por el backend)
soroban config identity generate admin     # o: soroban config identity add admin --secret-key <S...>
```

Obtén la secret key para ponerla en el backend (`BACKEND_SECRET_KEY`):
```bash
soroban config identity show admin
```

## Desplegar
Desde `contracts/reward`:
```bash
# 1) Deploy
soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/reward.wasm \
  --source admin \
  --network testnet
# Copia el Contract ID de la salida
```

Inicializa el contrato (setea admin):
```bash
soroban contract invoke \
  --id <CONTRACT_ID> \
  --source admin \
  --network testnet \
  -- \
  init --admin $(soroban config identity address admin)
```

Prueba la función `reward` (admin firma):
```bash
soroban contract invoke \
  --id <CONTRACT_ID> \
  --source admin \
  --network testnet \
  -- \
  reward \
  --to <DIRECCION_USUARIO> \
  --site-id tepozteco
```

## Conectar con el backend
- Coloca el `CONTRACT_ID` en el backend `.env` como `REWARD_CONTRACT_ID`.
- Coloca la secret key de `admin` en `BACKEND_SECRET_KEY`.
- Asegúrate de que el backend use la misma red (`SOROBAN_NETWORK_PASSPHRASE`/`SOROBAN_RPC_URL`).
