import { readFileSync } from 'node:fs';
import { finalStats } from '@xomu/engine';
import { PublicKey } from '@solana/web3.js';
import BN from 'bn.js';
import { describe, expect, it } from 'vitest';
import {
  accountKind, assetPda, buyCost, configPda, creaturePda, curveShare, decodeConfig, decodeCreature, decodeSpecies, eggQuote, nestBoost, oddsWith,
  PROGRAM_ID, rarityOf, sellProceeds, speciesPda, toXomu, type Coin, type Creature,
} from '../src';

// real devnet accounts, saved by scripts/capture-fixtures.ts
const fx: { mint: string; species: string; creatures: string[]; accounts: Record<string, string> } = JSON.parse(readFileSync(new URL('./fixtures/devnet.json', import.meta.url), 'utf8'));
const bytes = (a: string) => Buffer.from(fx.accounts[a], 'base64');
const coin: Coin = { address: new PublicKey(fx.species), account: decodeSpecies(bytes(fx.species)) };
const creatures: Creature[] = fx.creatures.map((a) => ({ address: new PublicKey(a), account: decodeCreature(bytes(a)) }));
const config = decodeConfig(bytes(configPda.toBase58()));

describe('accounts', () => {
  it('knows each account by its discriminator', () => {
    expect(accountKind(bytes(fx.species))).toBe('species');
    expect(accountKind(bytes(fx.creatures[0]))).toBe('creature');
    expect(accountKind(bytes(configPda.toBase58()))).toBe('config');
    expect(accountKind(Buffer.alloc(8))).toBeNull();
  });

  it('decodes a coin and its creatures, and derives the same addresses the program uses', () => {
    expect(PROGRAM_ID.toBase58()).toBe('JCercP3FHjUaCEA1NayxQhc5RFK9TxRCLVKszuJZQhnZ');
    expect(coin.account.mint.toBase58()).toBe(fx.mint);
    expect(speciesPda(new PublicKey(fx.mint)).toBase58()).toBe(fx.species);
    expect(coin.account.name.length).toBeGreaterThan(0);
    for (const c of creatures) {
      expect(c.account.species.toBase58()).toBe(fx.species);
      expect(creaturePda(coin.address, c.account.seed).toBase58()).toBe(c.address.toBase58());
      expect(assetPda(c.address).toBase58()).toBe(c.account.asset.toBase58());
      expect(['Common', 'Rare', 'Epic', 'Legendary', 'Mythic']).toContain(rarityOf(c.account));
    }
    // hatch order; a released creature's account is closed, so the numbers can skip
    const order = creatures.map((c) => c.account.index.toNumber());
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });
});

describe('curve math', () => {
  it('prices a buy above what selling the same tokens returns', () => {
    const vsol = 30_000_000_000n, vtok = 1_073_000_000_000_000n, t = 1_000_000_000_000n;
    const cost = buyCost(vsol, vtok, t)!;
    expect(cost).toBeGreaterThan(0n);
    expect(sellProceeds(vsol + cost, vtok - t, t)).toBeLessThanOrEqual(cost);
    expect(buyCost(vsol, vtok, vtok)).toBeNull();
  });

  it('quotes the next egg of a live coin, fee included', () => {
    const q = eggQuote(coin.account, config.params, coin.account.createdAt.toNumber() + 86_400 * 30);
    if (coin.account.graduated) return expect(q).toBeNull();
    expect(q!.total).toBe(q!.sol + q!.fee);
    expect(q!.fee).toBeGreaterThan(0n);
    const share = curveShare(coin.account, config.params);
    expect(share).toBeGreaterThanOrEqual(0);
    expect(share).toBeLessThanOrEqual(1);
  });

  it('raises the rarer odds as more of a coin sits in nests, up to a cap', () => {
    expect(nestBoost(0, 10)).toBe(0);
    expect(nestBoost(5, 10)).toBe(1000);
    expect(nestBoost(9, 10)).toBe(1000);
    const base = oddsWith(0), boosted = oddsWith(1000);
    expect(base.tiers.reduce((a, b) => a + b, 0)).toBe(10_000);
    expect(boosted.tiers.reduce((a, b) => a + b, 0)).toBe(10_000);
    expect(boosted.tiers[4]).toBeGreaterThan(base.tiers[4]);
    expect(boosted.shiny).toBeLessThan(base.shiny);
  });
});

describe('toXomu', () => {
  it('builds the same Xomu the game shows for this creature', () => {
    // from GET https://xomu.xyz/api/v1/xomu/{id} when the fixture was saved
    const x = toXomu(coin, creatures[0], { params: config.params });
    expect(x.rarity).toBe('epic');
    expect(x.shiny).toBe(false);
    expect(x.species.archetype).toBe('fox');
    expect(x.species.elements).toEqual(['water']);
    expect(x.trait).toBe('riposte');
    expect(x.moves).toEqual(['water_strike', 'water_break', 'water_ult', 'water_field']);
    expect(x.stage).toBe(1);
    const st = finalStats(x);
    expect(st.hp).toBeGreaterThan(300);
  });

  it('gives every creature its own genes from its DNA', () => {
    const xs = creatures.map((c) => toXomu(coin, c));
    expect(new Set(xs.map((x) => JSON.stringify(x.genes))).size).toBe(xs.length);
    const again = toXomu(coin, { ...creatures[0], account: { ...creatures[0].account, seed: new BN(1) } });
    expect(again.genes).toEqual(xs[0].genes);
  });
});
