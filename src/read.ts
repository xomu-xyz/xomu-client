// One-call reads on top of the decoders: a coin, its creatures, a wallet's creatures, and the
// game-ready Xomu behind any of them.
import { chainXomu, curveStage, deriveChainSpecies, type Xomu as GameXomu } from '@xomu/engine';
import { Connection, PublicKey } from '@solana/web3.js';
import {
  accountKind, ALIVE, CORE_ID, coder, coreOwner, decodeCreature, decodeSpecies, KIND, NESTED, NO_ELEMENT, PROGRAM_ID, RARITY, speciesPda,
  type ConfigParams, type CreatureAccount, type SpeciesAccount,
} from './accounts';

export interface Coin {
  /// the Species account
  address: PublicKey;
  account: SpeciesAccount;
}

export interface Creature {
  /// the Creature account (its NFT is `account.asset`)
  address: PublicKey;
  account: CreatureAccount;
}

/// a coin by its Species account or by its token mint
export async function fetchCoin(conn: Connection, id: PublicKey): Promise<Coin | null> {
  for (const address of [id, speciesPda(id)]) {
    const info = await conn.getAccountInfo(address);
    if (info?.owner.equals(PROGRAM_ID) && accountKind(info.data) === 'species') return { address, account: decodeSpecies(info.data) };
  }
  return null;
}

/// one creature by its Creature account
export async function fetchCreature(conn: Connection, address: PublicKey): Promise<Creature | null> {
  const info = await conn.getAccountInfo(address);
  return info?.owner.equals(PROGRAM_ID) && accountKind(info.data) === 'creature' ? { address, account: decodeCreature(info.data) } : null;
}

/// every creature a coin has hatched; released and melted ones too unless `living` is set
export async function creaturesOf(conn: Connection, species: PublicKey, opts: { living?: boolean } = {}): Promise<Creature[]> {
  // the species key is the first field after the 8-byte discriminator
  const rows = await conn.getProgramAccounts(PROGRAM_ID, { filters: [{ memcmp: coder.memcmp('creature') }, { memcmp: { offset: 8, bytes: species.toBase58() } }] });
  const all = rows.map((r) => ({ address: r.pubkey, account: decodeCreature(r.account.data) }));
  return opts.living ? all.filter((c) => c.account.state === ALIVE || c.account.state === NESTED) : all;
}

/// the creatures whose NFT a wallet holds right now. A creature listed for sale is held by its
/// listing, and one in a nest is still the owner's
export async function creaturesOfWallet(conn: Connection, owner: PublicKey): Promise<Creature[]> {
  // a Metaplex Core asset starts with its key byte, then the owner
  const assets = await conn.getProgramAccounts(CORE_ID, { dataSlice: { offset: 0, length: 33 }, filters: [{ memcmp: { offset: 1, bytes: owner.toBase58() } }] });
  const held = new Set(assets.filter((a) => coreOwner(a.account.data)?.equals(owner)).map((a) => a.pubkey.toBase58()));
  if (!held.size) return [];
  const rows = await conn.getProgramAccounts(PROGRAM_ID, { filters: [{ memcmp: coder.memcmp('creature') }] });
  return rows.map((r) => ({ address: r.pubkey, account: decodeCreature(r.account.data) })).filter((c) => held.has(c.account.asset.toBase58()));
}

/// how far along its curve a coin is, 0..1; a Wild coin has no curve
export function curveShare(s: SpeciesAccount, p: ConfigParams): number {
  if (KIND[s.kind] === 'Wild') return 0;
  const curve = Number(p.curveTokens.toString());
  return curve ? Math.min(1, (curve - Number(s.realTokens.toString())) / curve) : 0;
}

export interface ToXomuOptions {
  /// the coin's ticker, from its token metadata (defaults to the first letters of its name)
  symbol?: string;
  /// the program's config, for the evolution stage (fetch once with fetchConfig)
  params?: ConfigParams;
  /// the coin's market momentum, -1..1, which nudges stats; 0 when unknown
  market?: number;
}

/// the battle-ready Xomu behind an on-chain creature, exactly as the game builds it: genes from
/// its DNA, rarity and shiny from the program's roll, the coin's class, elements and palette
export function toXomu(coin: Coin, creature: Creature, opts: ToXomuOptions = {}): GameXomu {
  const s = coin.account, c = creature.account;
  const species = deriveChainSpecies({
    id: `chain:${coin.address.toBase58()}`, name: s.name, symbol: opts.symbol || s.name.slice(0, 5).toUpperCase(), class: s.class,
    elements: s.elements.filter((e) => e !== NO_ELEMENT),
  });
  const x = chainXomu(species, c.dna, c.rarity, c.shiny, s.palette, opts.market ?? 0, c.bornAt.toNumber());
  const progress = opts.params ? curveShare(s, opts.params) : 0;
  return { ...x, stage: curveStage({ graduated: s.graduated, progress }) };
}

export const rarityOf = (c: CreatureAccount) => RARITY[c.rarity] ?? 'Common';
