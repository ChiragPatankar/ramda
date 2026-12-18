'use strict';

// Compile source and test files on the fly with Babel so `.js` and `.ts`
// files can live side by side during the gradual TypeScript migration.
// The `.babelrc` env plugins (e.g. BABEL_ENV=cjs) still apply on top of this.
//
// The cache is disabled because resolve-ts output depends on which sibling
// files exist (foo.js vs foo.ts), which @babel/register's cache does not track:
// after a rename, cached importers would keep pointing at the old extension.
require('@babel/register')({
  cache: false,
  extensions: ['.js', '.ts'],
  presets: ['@babel/preset-typescript'],
  plugins: [require.resolve('../../scripts/transpile/resolve-ts.js')]
});
