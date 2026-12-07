// Every coin on Xomu with its next egg price and curve progress, then the first living Xomu of
// the first coin as the game sees it.
//   npx tsx examples/read-coins.ts            (devnet)
//   XOMU_RPC=<your rpc> npx tsx examples/read-coins.ts
import { finalStats } from '@xomu/engine';
import { Connection } from '@solana/web3.js';
import { creaturesOf, curveShare, DEVNET_RPC, eggQuote, fetchAllSpecies, fetchConfig, KIND, LAMPORTS, rarityOf, toXomu } from '../src';

const conn = new Connection(process.env.XOMU_RPC ?? DEVNET_RPC, 'confirmed');
const config = await fetchConfig(conn);
if (!config) throw new Error('no Xomu config on this cluster');
const coins = await fetchAllSpecies(conn);

for (const { pubkey, account: s } of coins) {
  const egg = eggQuote(s, config.params);
  const price = egg ? `${(Number(egg.total) / LAMPORTS).toFixed(4)} SOL an egg` : 'curve closed';
  console.log(`${s.name.padEnd(16)} ${KIND[s.kind].padEnd(7)} ${String(s.hatched.toNumber()).padStart(4)} hatched  ${(curveShare(s, config.params) * 100).toFixed(1).padStart(5)}% of curve  ${price}  ${pubkey.toBase58()}`);
}

const first = coins[0];
if (first) {
  const [c] = (await creaturesOf(conn, first.pubkey, { living: true })).sort((a, b) => a.account.index.cmp(b.account.index));
  if (c) {
    const x = toXomu({ address: first.pubkey, account: first.account }, c, { params: config.params });
    const st = finalStats(x);
    console.log(`\n${first.account.name} #${c.account.index.toNumber() + 1}: ${rarityOf(c.account)}${c.account.shiny ? ' shiny' : ''} ${x.species.archetype}, trait ${x.trait ?? 'none'}`);
    console.log(`HP ${st.hp}  ATK ${st.atk}  DEF ${st.def}  SPD ${st.spd}  moves ${x.moves.join(', ')}`);
  }
}
