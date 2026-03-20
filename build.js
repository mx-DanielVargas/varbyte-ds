import * as esbuild from 'esbuild';
import { readdirSync } from 'fs';

const components = readdirSync('src/components').filter(f => f.endsWith('.js')).map(f => `src/components/${f}`);

// Bundle completo — un solo archivo con todo
await esbuild.build({
  entryPoints: ['src/index.js'],
  bundle: true,
  minify: true,
  format: 'esm',
  outfile: 'dist/varbyte-ds.min.js',
});

// Componentes individuales — tree-shakeable
await esbuild.build({
  entryPoints: components,
  bundle: true,
  minify: true,
  format: 'esm',
  outdir: 'dist/components',
});

// Theme solo
await esbuild.build({
  entryPoints: ['src/theme.js'],
  bundle: true,
  minify: true,
  format: 'esm',
  outfile: 'dist/theme.min.js',
});

console.log('✓ dist/ built');
