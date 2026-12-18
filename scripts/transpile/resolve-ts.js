'use strict';
var fs = require('fs');
var path = require('path');

/*
  Supports a gradual JS -> TS migration where `.js` and `.ts` files live side
  by side. Source files keep importing `./foo.js`; once `foo.js` has been
  renamed to `foo.ts`, this plugin rewrites the specifier so it resolves.

  before (source/foo.js has become source/foo.ts)
  import foo from './foo.js';

  after
  import foo from './foo.ts';

  Applies to relative import, export-from and require() specifiers ending in
  `.js`, only when the `.js` file does not exist next to the importing file
  but the `.ts` file does.
*/
var resolveSpecifier = function(specifier, filename) {
  if (typeof specifier !== 'string' || !filename) {
    return null;
  }
  if (!/^\.\.?\//.test(specifier) || !/\.js$/.test(specifier)) {
    return null;
  }
  var dir = path.dirname(filename);
  var jsPath = path.resolve(dir, specifier);
  if (fs.existsSync(jsPath)) {
    return null;
  }
  var tsSpecifier = specifier.replace(/\.js$/, '.ts');
  return fs.existsSync(path.resolve(dir, tsSpecifier)) ? tsSpecifier : null;
};

var rewriteSource = function(sourcePath, state) {
  if (!sourcePath || !sourcePath.isStringLiteral()) {
    return;
  }
  var rewritten = resolveSpecifier(sourcePath.node.value, state.file.opts.filename);
  if (rewritten) {
    sourcePath.node.value = rewritten;
  }
};

var sourceVisitor = function(nodePath, state) {
  if (nodePath.node.source) {
    rewriteSource(nodePath.get('source'), state);
  }
};

module.exports = function() {
  return {
    visitor: {
      ImportDeclaration: sourceVisitor,
      ExportNamedDeclaration: sourceVisitor,
      ExportAllDeclaration: sourceVisitor,
      CallExpression: function(nodePath, state) {
        var args = nodePath.get('arguments');
        if (nodePath.get('callee').isIdentifier({name: 'require'}) && args.length === 1) {
          rewriteSource(args[0], state);
        }
      }
    }
  };
};
