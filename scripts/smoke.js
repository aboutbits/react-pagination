// Imports every public entry point of the built package by its name, the way
// a Node ESM consumer does. Unit tests import from src, so they cannot catch a
// broken exports map or an unresolvable import in dist.
const entryPoints = [
  '@aboutbits/react-pagination',
  '@aboutbits/react-pagination/in-memory',
  '@aboutbits/react-pagination/in-memory/zod',
  '@aboutbits/react-pagination/next-router',
  '@aboutbits/react-pagination/next-router/zod',
  '@aboutbits/react-pagination/zod',
]

for (const entryPoint of entryPoints) {
  const module = await import(entryPoint)
  if (Object.keys(module).length === 0) {
    throw new Error(`${entryPoint} exports nothing`)
  }
}
