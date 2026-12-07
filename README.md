# Xomu client

Read [Xomu](https://xomu.xyz) straight from Solana. Xomu is a launchpad where every coin hatches its own species: each buy opens an egg that becomes an NFT creature with its own genes, and holders battle with them.

This package has what you need to read it without our servers:

- the program's Anchor IDL (`@xomu/client/idl`) and its TypeScript types
- decoders for every account (Species, Creature, Config, Nest, Listing, Bounty), PDAs and program events
- the bonding curve math, the same integer arithmetic the program runs, so a quote here is what a buy will cost
- `toXomu()`, which turns an on-chain creature into the battle-ready Xomu the game uses, through [@xomu/engine](https://github.com/xomu-xyz/xomu-engine)

It only reads. Transactions are built and signed by the Xomu app.

## Install

```bash
npm install @xomu/client @xomu/engine @solana/web3.js
```

## Read a coin and its Xomu

```ts
import { Connection, PublicKey } from '@solana/web3.js';
import { finalStats } from '@xomu/engine';
import { creaturesOf, DEVNET_RPC, eggQuote, fetchCoin, fetchConfig, toXomu } from '@xomu/client';

const conn = new Connection(DEVNET_RPC, 'confirmed');
const config = await fetchConfig(conn);
const coin = await fetchCoin(conn, new PublicKey(mintOrSpecies));

const egg = eggQuote(coin.account, config.params);       // lamports, fee included
const xomu = await creaturesOf(conn, coin.address, { living: true });
const beast = toXomu(coin, xomu[0], { params: config.params });
console.log(beast.trait, beast.moves, finalStats(beast));
```

`creaturesOfWallet(conn, owner)` lists the creatures whose NFT a wallet holds. `parseEvents(logs)` reads program events (`Hatched`, `Traded`, `Graduated` and the rest) from a transaction's logs.

Run the example to see every coin on devnet:

```bash
npm install
npx tsx examples/read-coins.ts
```

Point it at your own RPC with `XOMU_RPC=...`. `getProgramAccounts` calls are heavy on public endpoints, so use your own RPC for anything beyond a quick look.

## Addresses

| | Devnet |
| --- | --- |
| Program | `JCercP3FHjUaCEA1NayxQhc5RFK9TxRCLVKszuJZQhnZ` |
| NFT standard | Metaplex Core (`CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d`) |

Xomu runs on Solana devnet today. The mainnet program ID will be added here at launch.

## Rather not run an RPC?

The public API at `https://xomu.xyz/api/v1` serves the same coins, Xomu, trades and finished matches as JSON, with live events over Server-Sent Events. See [xomu.xyz/developers](https://xomu.xyz/developers).

## Development

```bash
npm install
npm test           # decodes real devnet accounts saved in test/fixtures
npm run typecheck
npm run build      # dist/: ESM, CommonJS and types
```

`npx tsx scripts/capture-fixtures.ts <coin mint>` saves fresh accounts for the tests.

## License

MIT
