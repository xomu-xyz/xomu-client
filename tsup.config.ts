import { defineConfig } from 'tsup';

export default defineConfig({
  entry: { index: 'src/index.ts' },
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  target: 'es2022',
  // the engine and Solana libraries come from the user's own install
  external: ['@xomu/engine', '@coral-xyz/anchor', '@solana/web3.js', '@solana/spl-token', 'bn.js'],
});
