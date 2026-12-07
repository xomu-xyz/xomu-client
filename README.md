# Xomu client

[![CI](https://github.com/xomu-xyz/xomu-client/actions/workflows/ci.yml/badge.svg)](https://github.com/xomu-xyz/xomu-client/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Read [Xomu](https://xomu.xyz) straight from Solana. Xomu is a launchpad where every coin hatches its own species: each buy opens an egg that becomes an NFT creature with its own genes, and holders battle with them.

This package has what you need to read it without our servers:

- the program's Anchor IDL (`idl/xomu.json`) and its TypeScript types
- decoders for every account (Species, Creature, Config, Nest, Listing, Bounty), PDAs and program events
- the bonding curve math, the same integer arithmetic the program runs, so a quote here is what a buy will cost
- `toXomu()`, which turns an on-chain creature into the battle-ready Xomu the game uses, through [xomu-engine](https://github.com/xomu-xyz/xomu-engine)

It only reads. Transactions are built and signed by the Xomu app.

## Try it in a minute

Needs Node 20 or newer.

```bash
git clone https://github.com/xomu-xyz/xomu-client
cd xomu-client
npm install
npx tsx examples/read-coins.ts
```

It lists every coin on devnet with its next egg price and curve progress, then the first Xomu of the first coin as the game sees it:

```
Tidefin          Living     6 hatched    0.9% of curve  0.0287 SOL an egg  AayB6vBQB3EJVFVDt15EmJdpdk2E9rG3BPoRoqKMQVbg
Steamfin         Fusion     2 hatched    0.3% of curve  0.0284 SOL an egg  AsTkWUeTrccWzBn339NyQoCwqTveSorfYmoCBgUqet2R
Smokeling        Living     4 hatched    0.4% of curve  0.0285 SOL an egg  EHSmrqoVNmbmUK7Uhy4CNG67CJNPZPdZrg3WgMtBE1CQ
Wildling         Wild       2 hatched    0.0% of curve  curve closed  HxjtpuE5cGYqufhD9jFvGXm8kDDVnsRLuJpasFyoxBZP

Tidefin #1: Epic fox, trait riposte
HP 363  ATK 107  DEF 87  SPD 143  moves water_strike, water_break, water_ult, water_field
```

The numbers change as people trade. It uses the public devnet RPC, which is rate limited; set `XOMU_RPC` to your own endpoint for anything beyond a quick look.

## Use it in your project

It is not on npm yet. Install it from GitHub, pinned to a release, together with the engine and web3.js; both packages build themselves on install:

```bash
npm install github:xomu-xyz/xomu-client#v0.1.0 github:xomu-xyz/xomu-engine#v0.1.0 @solana/web3.js@1.98.4
```

Read a coin by its mint and turn its first Xomu into a game Xomu:

```ts
import { Connection, PublicKey } from '@solana/web3.js';
import { finalStats } from '@xomu/engine';
import { creaturesOf, DEVNET_RPC, eggQuote, fetchCoin, fetchConfig, toXomu } from '@xomu/client';

const conn = new Connection(DEVNET_RPC, 'confirmed');
const config = await fetchConfig(conn);
// TIDE on devnet; a Species account address works too
const coin = await fetchCoin(conn, new PublicKey('HiYzmmoL2rZsrpLFdrNdwPGv7f3SQpeqCKV9SDbmZfNJ'));
if (!config || !coin) throw new Error('not found on this cluster');

const egg = eggQuote(coin.account, config.params); // lamports, fee included; null once the curve is closed
const [first] = await creaturesOf(conn, coin.address, { living: true });
const beast = toXomu(coin, first, { params: config.params });
console.log(egg?.total, beast.trait, beast.moves, finalStats(beast));
```

Other reads:

| Function | Returns |
| --- | --- |
| `fetchAllSpecies(conn)` | every coin |
| `fetchCreature(conn, address)` | one creature |
| `creaturesOfWallet(conn, owner)` | the creatures whose NFT a wallet holds |
| `parseEvents(logs)` | program events (`Hatched`, `Traded`, `Graduated` and the rest) in a transaction's logs |
| `buyQuoteForSol`, `sellQuote`, `releaseQuote` | curve quotes with fees, as the program charges them |
| `speciesPda`, `creaturePda`, `assetPda` and the rest | program addresses |

The IDL is also exported as `@xomu/client/idl` if you want to build an Anchor `Program` yourself.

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
