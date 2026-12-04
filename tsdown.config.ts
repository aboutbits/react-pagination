import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: {
    index: 'src/engine/index.ts',
    'next-router/index': 'src/routers/nextRouter.ts',
    'next-router/zod': 'src/zod/routers/nextRouter.ts',
    'in-memory/index': 'src/routers/inMemory.ts',
    'in-memory/zod': 'src/zod/routers/inMemory.ts',
    'zod/index': 'src/zod/util.ts',
  },
  format: 'esm',
  platform: 'neutral',
  // set explicitly, otherwise tsdown derives a Node target from engines.node
  target: 'es2025',
  dts: true,
  exports: true,
  deps: {
    // next and zod are no peer dependencies, but the next-router and zod entries
    // import them; keep them external so the consumer's own copy is used
    neverBundle: [/^next(\/|$)/, /^zod(\/|$)/],
    // fail the build instead of bundling a dependency into dist
    onlyBundle: [],
  },
  outputOptions: {
    // next has no "exports" map, so Node's ESM loader needs the real file name
    paths: { 'next/router': 'next/router.js' },
  },
})
