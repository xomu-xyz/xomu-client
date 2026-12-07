// Reading the Xomu program: account types and decoders, PDAs, program events, and the bonding
// curve math, which mirrors the program's own arithmetic exactly so a quote here is what the
// program will charge.
import { AnchorProvider, EventParser, Program, type IdlAccounts, type IdlTypes, type Wallet } from '@coral-xyz/anchor';
import BN from 'bn.js';
import { Connection, PublicKey } from '@solana/web3.js';
import { getAssociatedTokenAddressSync, TOKEN_2022_PROGRAM_ID } from '@solana/spl-token';
import idl from '../idl/xomu.json' with { type: 'json' };
import type { Xomu } from '../idl/xomu';

export { BN };
export type SpeciesAccount = IdlAccounts<Xomu>['species'];
export type CreatureAccount = IdlAccounts<Xomu>['creature'];
export type ConfigAccount = IdlAccounts<Xomu>['config'];
export type ConfigParams = IdlTypes<Xomu>['configParams'];
export type NestAccount = IdlAccounts<Xomu>['nest'];
export type ListingAccount = IdlAccounts<Xomu>['listing'];
export type BountyAccount = IdlAccounts<Xomu>['bounty'];
export type RollAccount = IdlAccounts<Xomu>['roll'];

export const PROGRAM_ID = new PublicKey(idl.address);
export const CORE_ID = new PublicKey('CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d');
export const DEVNET_RPC = 'https://api.devnet.solana.com';
export const LAMPORTS = 1_000_000_000;
export const TOKEN = 1_000_000;
export const NO_ELEMENT = 255;
export const RARITY = ['Common', 'Rare', 'Epic', 'Legendary', 'Mythic'] as const;
export const KIND = ['Living', 'Fusion', 'Wild'] as const;
// creature lifecycle as stored on-chain
export const PENDING_HATCH = 0;
export const ALIVE = 1;
export const PENDING_REBIRTH = 2;
/// frozen in a nest, lifting its species' egg odds
export const NESTED = 3;
/// Fee Router lanes, in the order a route stores them
export const LANES = ['Creator', 'Cashback', 'Burn', 'War Chest'] as const;
/// a route is four 10% steps adding up to 100%: creator, cashback, burn, war chest
export type Route = [number, number, number, number];
export const ROUTE_STEP = 1_000;
/// smallest burn pot a buyback crank runs on
export const MIN_BURN = 10_000_000;
/// byte offset of Creature.state: discriminator, three keys, five u64s
export const CREATURE_STATE_OFFSET = 8 + 32 * 3 + 8 * 5;

const pda = (...seeds: (Buffer | Uint8Array)[]) => PublicKey.findProgramAddressSync(seeds, PROGRAM_ID)[0];
const u64 = (n: BN) => n.toArrayLike(Buffer, 'le', 8);

export const configPda = pda(Buffer.from('config'));
export const prizePda = pda(Buffer.from('prize'));
export const authorityPda = pda(Buffer.from('authority'));
export const speciesPda = (mint: PublicKey) => pda(Buffer.from('species'), mint.toBuffer());
export const collectionPda = (species: PublicKey) => pda(Buffer.from('collection'), species.toBuffer());
export const creaturePda = (species: PublicKey, seed: BN) => pda(Buffer.from('creature'), species.toBuffer(), u64(seed));
export const assetPda = (creature: PublicKey) => pda(Buffer.from('asset'), creature.toBuffer());
export const nestPda = (creature: PublicKey) => pda(Buffer.from('nest'), creature.toBuffer());
export const listingPda = (creature: PublicKey) => pda(Buffer.from('listing'), creature.toBuffer());
export const referralPda = (user: PublicKey) => pda(Buffer.from('referral'), user.toBuffer());
export const migratorPda = (species: PublicKey) => pda(Buffer.from('migrator'), species.toBuffer());
export const bountyPda = (buyer: PublicKey, seed: BN) => pda(Buffer.from('bounty'), buyer.toBuffer(), u64(seed));
/// the pending genome roll of a hatch or rebirth: pins the nest boost, and in VRF builds its randomness
export const rollPda = (creature: PublicKey) => pda(Buffer.from('roll'), creature.toBuffer());
export const vaultOf = (mint: PublicKey, species: PublicKey, tokenProgram = TOKEN_2022_PROGRAM_ID) =>
  getAssociatedTokenAddressSync(mint, species, true, tokenProgram);

/// read-only accounts need no signer; transactions are signed by the caller
export function xomuProgram(conn: Connection, payer: PublicKey = PublicKey.default): Program<Xomu> {
  const wallet = {
    publicKey: payer,
    signTransaction: () => Promise.reject(new Error('sign with the wallet')),
    signAllTransactions: () => Promise.reject(new Error('sign with the wallet')),
  } as unknown as Wallet;
  return new Program(idl as Xomu, new AnchorProvider(conn, wallet, { commitment: 'confirmed' }));
}

// the Program's coder speaks camelCase, like the generated types
export const coder = xomuProgram(new Connection(DEVNET_RPC)).coder.accounts;
/// the smallest layout the program parses (the IDL cannot size strings): species an older
/// program wrote are shorter until `upgrade_species` grows them
export const SPECIES_SIZE = 431;
export const CONFIG_SIZE = 414;
/// what new accounts are allocated with: the fields after the old end are optional tails
/// (fee lock, nest lock, royalty lock, config and creature extensions) that older
/// accounts read as zero, i.e. absent
export const SPECIES_SPACE = 463;
export const CONFIG_SPACE = 471;
export const CREATURE_SPACE = 232;
export const NEST_SPACE = 122;
export const LISTING_SPACE = 156;
export const BOUNTY_SPACE = 103;
// fields added since read as zero, exactly as the program sees them
const fit = (data: Buffer, size: number) => (data.length >= size ? data : Buffer.concat([data, Buffer.alloc(size - data.length)]));
export const decodeSpecies = (data: Buffer): SpeciesAccount => coder.decode('species', fit(data, SPECIES_SPACE));
export const decodeCreature = (data: Buffer): CreatureAccount => coder.decode('creature', fit(data, CREATURE_SPACE));
export const decodeConfig = (data: Buffer): ConfigAccount => coder.decode('config', fit(data, CONFIG_SPACE));
export const decodeNest = (data: Buffer): NestAccount => coder.decode('nest', fit(data, NEST_SPACE));
export const decodeListing = (data: Buffer): ListingAccount => coder.decode('listing', fit(data, LISTING_SPACE));
export const decodeBounty = (data: Buffer): BountyAccount => coder.decode('bounty', fit(data, BOUNTY_SPACE));
export const decodeRoll = (data: Buffer): RollAccount => coder.decode('roll', data);

const events = new EventParser(PROGRAM_ID, xomuProgram(new Connection(DEVNET_RPC)).coder);
/// program events in a transaction's logs, names and fields in camelCase
export const parseEvents = (logs: string[]) => [...events.parseLogs(logs)];

export type AccountKind = 'config' | 'creature' | 'species' | 'nest' | 'listing' | 'bounty' | 'referral' | 'roll';
const DISCRIMINATORS = Object.fromEntries(idl.accounts.map((a) => [a.name.toLowerCase(), Buffer.from(a.discriminator)])) as Record<AccountKind, Buffer>;
/// which program account these bytes hold, from the 8-byte discriminator
export function accountKind(data: Buffer | Uint8Array): AccountKind | null {
  for (const [name, d] of Object.entries(DISCRIMINATORS)) if (Buffer.from(data.subarray(0, 8)).equals(d)) return name as AccountKind;
  return null;
}

export async function fetchConfig(conn: Connection): Promise<ConfigAccount | null> {
  const info = await conn.getAccountInfo(configPda);
  return info ? decodeConfig(info.data) : null;
}

export async function fetchAllSpecies(conn: Connection) {
  const rows = await conn.getProgramAccounts(PROGRAM_ID, { filters: [{ memcmp: coder.memcmp('species') }] });
  return rows.map((r) => ({ pubkey: r.pubkey, account: decodeSpecies(r.account.data) }));
}

export async function fetchCreatures(conn: Connection, state?: number) {
  const filters = [{ memcmp: coder.memcmp('creature') }];
  if (state !== undefined) filters.push({ memcmp: { offset: CREATURE_STATE_OFFSET, bytes: base58Byte(state) } });
  const rows = await conn.getProgramAccounts(PROGRAM_ID, { filters });
  return rows.map((r) => ({ pubkey: r.pubkey, account: decodeCreature(r.account.data) }));
}

export async function fetchNests(conn: Connection) {
  const rows = await conn.getProgramAccounts(PROGRAM_ID, { filters: [{ memcmp: coder.memcmp('nest') }] });
  return rows.map((r) => ({ pubkey: r.pubkey, account: decodeNest(r.account.data) }));
}

export async function fetchListings(conn: Connection) {
  const rows = await conn.getProgramAccounts(PROGRAM_ID, { filters: [{ memcmp: coder.memcmp('listing') }] });
  return rows.map((r) => ({ pubkey: r.pubkey, account: decodeListing(r.account.data) }));
}

export async function fetchBounties(conn: Connection) {
  const rows = await conn.getProgramAccounts(PROGRAM_ID, { filters: [{ memcmp: coder.memcmp('bounty') }] });
  return rows.map((r) => ({ pubkey: r.pubkey, account: decodeBounty(r.account.data) }));
}

/// the fee lock version this program writes (the `fees` field of a Species)
export const FEE_LOCK_VERSION = 2;

/// species an older program wrote: shorter layouts, or a fee lock below the current
/// version (buybacks need version 2). `upgrade_species` brings them up to date
export async function speciesNeedingUpgrade(conn: Connection): Promise<PublicKey[]> {
  const rows = await conn.getProgramAccounts(PROGRAM_ID, { filters: [{ memcmp: coder.memcmp('species') }] });
  return rows.filter((r) => r.account.data.length < SPECIES_SPACE || decodeSpecies(r.account.data).fees.version < FEE_LOCK_VERSION).map((r) => r.pubkey);
}

const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
// one byte in base58 is one or two characters
function base58Byte(b: number): string {
  return b === 0 ? '1' : b < 58 ? B58[b] : B58[Math.floor(b / 58)] + B58[b % 58];
}

/// owner of a Metaplex Core asset, read from its bytes (key, then owner)
export function coreOwner(data: Buffer | Uint8Array): PublicKey | null {
  return data.length >= 33 && data[0] === 1 ? new PublicKey(data.subarray(1, 33)) : null;
}

// --- bonding curve, the same integer math the program runs ---

const BPS = 10_000n;
const ceilDiv = (a: bigint, b: bigint) => (a + b - 1n) / b;
const big = (n: BN | number | bigint) => BigInt(n.toString());

export function buyCost(vsol: bigint, vtok: bigint, tokens: bigint): bigint | null {
  if (tokens >= vtok) return null;
  return ceilDiv(vsol * vtok, vtok - tokens) - vsol;
}

export function sellProceeds(vsol: bigint, vtok: bigint, tokens: bigint): bigint {
  return vsol - ceilDiv(vsol * vtok, vtok + tokens);
}

export const fee = (amount: bigint, bps: number) => ceilDiv(amount * BigInt(bps), BPS);

/// a species' Fee Router; routes from before the router read as all creator
export function lanesOf(s: Pick<SpeciesAccount, 'route'>): Route {
  const r = (s.route ?? [0, 0, 0, 0]) as number[];
  return r.every((x) => x === 0) ? [10_000, 0, 0, 0] : (r.slice(0, 4) as Route);
}

export function validRoute(r: Route): boolean {
  return r.every((x) => x >= 0 && x % ROUTE_STEP === 0) && r.reduce((a, b) => a + b, 0) === 10_000;
}

/// the config with a species' launch-time fee terms in place, the way the program applies them:
/// species launched since the fee lock keep their launch fees; older ones follow the config
export function feeParamsOf(s: Partial<Pick<SpeciesAccount, 'fees'>>, p: ConfigParams): ConfigParams {
  const f = s.fees;
  if (!f || f.version === 0) return p;
  const out = { ...p, feeBps: f.feeBps, snipeFeeBps: f.snipeFeeBps, snipeSecs: f.snipeSecs, creatorShareBps: f.creatorShareBps };
  // version 2 locks the prize and fusion-parent shares too
  return f.version >= 2 ? { ...out, prizeShareBps: f.prizeShareBps, parentShareBps: f.parentShareBps } : out;
}

/// the part of a base fee the species hands back to the trader, the way the program accrues fees
export function cashbackOf(s: Pick<SpeciesAccount, 'route' | 'kind'> & Partial<Pick<SpeciesAccount, 'fees'>>, p: ConfigParams, baseFee: bigint): bigint {
  const lane = lanesOf(s)[1];
  if (!lane) return 0n;
  const creator = (baseFee * BigInt(feeParamsOf(s, p).creatorShareBps)) / BPS;
  const parents = s.kind === 1 ? (creator * BigInt(Math.min(feeParamsOf(s, p).parentShareBps, 10_000))) / BPS : 0n;
  return ((creator - parents) * BigInt(lane)) / BPS;
}

/// what a trade on `amount` lamports actually costs in fees right now: the
/// fee at the launch age less the cashback, as Species::charge books it
export function chargeOf(s: SpeciesAccount, p: ConfigParams, amount: bigint, nowSecs: number): bigint {
  const f = feeParamsOf(s, p);
  const total = fee(amount, feeBpsAt(f, nowSecs - s.createdAt.toNumber()));
  const base = fee(amount, f.feeBps);
  return total - cashbackOf(s, p, base < total ? base : total);
}

/// the fee on an exit (sell or release): the base fee only, never the snipe premium, as Species::charge_exit
export function exitChargeOf(s: SpeciesAccount, p: ConfigParams, amount: bigint): bigint {
  const base = fee(amount, feeParamsOf(s, p).feeBps);
  return base - cashbackOf(s, p, base);
}

/// a graduated coin nobody migrated reopens sells and releases on its curve after a week
export const UNMIGRATED_GRACE_SECS = 7 * 86_400;
export function exitsOpen(s: SpeciesAccount, nowSecs = Date.now() / 1000): boolean {
  if (s.kind === 2) return false;
  if (!s.graduated) return true;
  const since = s.graduatedAt?.toNumber?.() || s.createdAt.toNumber();
  return !s.migrated && nowSecs >= since + UNMIGRATED_GRACE_SECS;
}

/// share of a fee that reaches the trader as cashback, in bps of the trade
export const cashbackBps = (s: Pick<SpeciesAccount, 'route' | 'kind'> & Partial<Pick<SpeciesAccount, 'fees'>>, p: ConfigParams) =>
  Number(cashbackOf(s, p, 1_000_000_000n)) / 1e9 * feeParamsOf(s, p).feeBps;

// --- Nest odds, as the program rolls them ---

export const ODDS = [6_000, 2_500, 1_000, 400, 100] as const;
const NEST_FULL_BPS = 5_000;
const NEST_MAX_BOOST = 1_000;

/// 0..1000 from the share of a species' living creatures sitting in a nest
export function nestBoost(nested: number, alive: number): number {
  if (alive <= 0) return 0;
  const share = Math.min(Math.floor((Math.min(nested, alive) * 10_000) / alive), NEST_FULL_BPS);
  return Math.floor((share * NEST_MAX_BOOST) / NEST_FULL_BPS);
}

/// per-10 000 odds of each rarity and the shiny 1-in-N under a nest boost
export function oddsWith(boost: number): { tiers: number[]; shiny: number } {
  const b = Math.min(boost, NEST_MAX_BOOST);
  const lift = 10_000 + 2 * b;
  const up = ODDS.slice(1).map((o) => Math.floor((o * lift) / 10_000));
  return { tiers: [10_000 - up.reduce((a, c) => a + c, 0), ...up], shiny: Math.floor((512 * NEST_MAX_BOOST) / (NEST_MAX_BOOST + b)) };
}

/// launch snipers pay a premium that fades out linearly
export function feeBpsAt(p: ConfigParams, ageSecs: number): number {
  const window = p.snipeSecs;
  if (window === 0 || ageSecs >= window) return p.feeBps;
  const left = BigInt(window - Math.max(0, Math.floor(ageSecs)));
  return p.feeBps + Number((BigInt(p.snipeFeeBps - p.feeBps) * left) / BigInt(window));
}

export interface Quote {
  sol: bigint;
  fee: bigint;
  total: bigint;
}

/// cost of taking `tokens` off the curve right now; null once it cannot
function curveQuote(s: SpeciesAccount, p: ConfigParams, tokens: bigint, nowSecs: number): Quote | null {
  if (s.kind === 2 || s.graduated || tokens > big(s.realTokens)) return null;
  const sol = buyCost(big(s.virtualSol), big(s.virtualTokens), tokens);
  if (sol === null) return null;
  const f = chargeOf(s, p, sol, nowSecs);
  return { sol, fee: f, total: sol + f };
}

/// price of the next egg right now; null once the curve is sold out
export const eggQuote = (s: SpeciesAccount, p: ConfigParams, nowSecs = Date.now() / 1000) => curveQuote(s, p, big(s.eggTokens), nowSecs);

/// price of a rebirth while the coin is on its curve (the tokens get burned)
export const rebirthQuote = (s: SpeciesAccount, p: ConfigParams, nowSecs = Date.now() / 1000) => curveQuote(s, p, big(p.rebirthTokens), nowSecs);

/// SOL a creature returns to its owner when released to the curve
export function releaseQuote(s: SpeciesAccount, p: ConfigParams, backing: BN, nowSecs = Date.now() / 1000): Quote | null {
  if (!exitsOpen(s, nowSecs)) return null;
  const gross = sellProceeds(big(s.virtualSol), big(s.virtualTokens), big(backing));
  const f = exitChargeOf(s, p, gross);
  return { sol: gross, fee: f, total: gross - f };
}

/// tokens a buyer gets for spending `solIn` lamports, fee included. The
/// program sells exact token amounts, so this inverts buyCost with the fee
/// folded in and then rounds down until the exact cost fits the budget.
export function buyQuoteForSol(s: SpeciesAccount, p: ConfigParams, solIn: bigint, nowSecs = Date.now() / 1000): (Quote & { tokens: bigint }) | null {
  if (s.kind === 2 || s.graduated || solIn <= 0n) return null;
  const bps = BigInt(feeBpsAt(feeParamsOf(s, p), nowSecs - s.createdAt.toNumber()));
  const vsol = big(s.virtualSol), vtok = big(s.virtualTokens);
  const curveSol = (solIn * BPS) / (BPS + bps);
  let tokens = vtok - ceilDiv(vsol * vtok, vsol + curveSol);
  tokens = tokens > big(s.realTokens) ? big(s.realTokens) : tokens;
  for (let i = 0; i < 8 && tokens > 0n; i++) {
    const q = curveQuote(s, p, tokens, nowSecs);
    if (q && q.total <= solIn) return { ...q, tokens };
    tokens -= tokens / 10_000n + 1n;
  }
  return null;
}

/// SOL a seller receives for `tokens` right now, after the fee
export function sellQuote(s: SpeciesAccount, p: ConfigParams, tokens: bigint, nowSecs = Date.now() / 1000): Quote | null {
  if (!exitsOpen(s, nowSecs) || tokens <= 0n) return null;
  const gross = sellProceeds(big(s.virtualSol), big(s.virtualTokens), tokens);
  if (gross > big(s.realSol)) return null;
  const f = exitChargeOf(s, p, gross);
  return { sol: gross, fee: f, total: gross - f };
}

/// spot price in lamports per whole token, and the market cap it implies
export function spotPrice(s: SpeciesAccount, p: ConfigParams) {
  const perToken = (Number(big(s.virtualSol)) / Number(big(s.virtualTokens))) * TOKEN;
  return { lamportsPerToken: perToken, marketCap: perToken * (Number(big(p.totalSupply)) / TOKEN) };
}

/// eggs sold off the curve, and how many it holds in total
export function curveProgress(s: SpeciesAccount, p: ConfigParams) {
  const egg = big(s.eggTokens);
  const total = Number(big(p.curveTokens) / egg);
  const left = Number(big(s.realTokens) / egg);
  return { sold: total - left, total };
}

