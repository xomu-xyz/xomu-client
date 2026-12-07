// Saves a few real devnet accounts for the tests: the config, one coin and its first creatures.
//   npx tsx scripts/capture-fixtures.ts <coin mint>
import { writeFileSync } from 'node:fs';
import { Connection, PublicKey } from '@solana/web3.js';
import { configPda, creaturesOf, DEVNET_RPC, speciesPda } from '../src';

const conn = new Connection(process.env.XOMU_RPC ?? DEVNET_RPC, 'confirmed');
const mint = new PublicKey(process.argv[2]);
const species = speciesPda(mint);
const creatures = (await creaturesOf(conn, species)).sort((a, b) => a.account.index.toNumber() - b.account.index.toNumber()).slice(0, 3);
const addresses = [configPda, species, ...creatures.map((c) => c.address)];
const infos = await conn.getMultipleAccountsInfo(addresses);
const accounts = Object.fromEntries(addresses.map((a, i) => [a.toBase58(), infos[i]!.data.toString('base64')]));
writeFileSync('test/fixtures/devnet.json', JSON.stringify({ capturedAt: new Date().toISOString(), mint: mint.toBase58(), species: species.toBase58(), creatures: creatures.map((c) => c.address.toBase58()), accounts }, null, 1) + '\n');
console.log(`saved config, ${species.toBase58()} and ${creatures.length} creatures`);
