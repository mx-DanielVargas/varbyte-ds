import * as esbuild from 'esbuild';
import { readdirSync } from 'fs';

const components = readdirSync('src/components').filter(f => f.endsWith('.js')).map(f => `src/components/${f}`);

// Plugin: minify CSS inside template literals
const minifyTemplateCSS = {
  name: 'minify-template-css',
  setup(build) {
    build.onLoad({ filter: /\.js$/ }, async (args) => {
      const { readFile } = await import('fs/promises');
      let code = await readFile(args.path, 'utf8');
      // Collapse whitespace in template literals (backtick strings)
      code = code.replace(/`([^`]+)`/g, (_, content) => {
        // Only minify if it looks like CSS (has { and })
        if (!content.includes('{')) return '`' + content + '`';
        const min = content
          .replace(/\/\*[^*]*\*\//g, '')     // remove CSS comments
          .replace(/\s*\n\s*/g, '')           // remove newlines + surrounding space
          .replace(/\s{2,}/g, ' ')            // collapse multiple spaces
          .replace(/\s*([{}:;,>~+])\s*/g, '$1') // remove space around CSS tokens
          .replace(/;}/g, '}');               // remove last semicolon before }
        return '`' + min + '`';
      });
      return { contents: code, loader: 'js' };
    });
  }
};

const shared = { bundle: true, minify: true, format: 'esm', plugins: [minifyTemplateCSS] };

await Promise.all([
  esbuild.build({ ...shared, entryPoints: ['src/index.js'], outfile: 'dist/varbyte-ds.min.js' }),
  esbuild.build({ ...shared, entryPoints: components, outdir: 'dist/components' }),
  esbuild.build({ ...shared, entryPoints: ['src/theme.js'], outfile: 'dist/theme.min.js' }),
]);

const { statSync } = await import('fs');
const size = statSync('dist/varbyte-ds.min.js').size;
console.log(`✓ dist/varbyte-ds.min.js — ${(size / 1024).toFixed(1)} kB`);
