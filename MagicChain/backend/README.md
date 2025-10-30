# Backend Turismo Certificado (Soroban/Stellar)

## Requisitos
- Node.js 18+

## Instalación
```bash
npm install
```

## Variables de entorno
Crea un archivo `.env` en `backend/` con:
```
PORT=4000
SOROBAN_RPC_URL=https://soroban-testnet.stellar.org
SOROBAN_NETWORK_PASSPHRASE=Test SDF Network ; September 2015
REWARD_CONTRACT_ID=
CERT_CONTRACT_ID=
BACKEND_SECRET_KEY=
```

- REWARD_CONTRACT_ID: ID del contrato en Soroban que otorga tokens/eventos de recompensa.
- CERT_CONTRACT_ID: (opcional) contrato de certificaciones si está separado.
- BACKEND_SECRET_KEY: clave secreta del firmante backend (debe ser el admin del contrato `reward`).

## Ejecutar
```bash
npm run start
```

## Endpoints
- GET `/api/health` -> estado del servicio
- GET `/api/sites` -> lista sitios certificados
- POST `/api/sites` -> alta de sitio (body: { id, name, city?, lat, lng, radius_m, certified?, certificate_id? })
- POST `/api/attend` -> verifica y recompensa (body: { wallet, siteId, lat, lng })

## Despliegue del contrato Soroban
Sigue `contracts/README.md` para:
1. Compilar el contrato `reward` (`soroban contract build`).
2. Configurar testnet e identidad admin.
3. Desplegar (`soroban contract deploy`) y obtener `CONTRACT_ID`.
4. Invocar `init` con el admin.
5. Configurar el backend: setear `REWARD_CONTRACT_ID=<CONTRACT_ID>` y `BACKEND_SECRET_KEY=<SECRET DEL ADMIN>` en `.env`.

## Notas
- Si no configuras `REWARD_CONTRACT_ID` o `BACKEND_SECRET_KEY`, la recompensa se simula (modo mock) y no se envía transacción a la red.
- La base de datos SQLite se crea en `backend/data/app.db` con tablas `sites` y `visits`.
