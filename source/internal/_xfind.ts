import _reduced from './_reduced.js';
import _unreduced from './_unreduced.js';
import _xfBase from './_xfBase.js';

interface Transformer {
  '@@transducer/step': (result: unknown, input: unknown) => unknown;
  '@@transducer/result': (result: unknown) => unknown;
}

interface XFindInstance {
  xf: Transformer;
  f: (input: unknown) => unknown;
  found: boolean;
}

function XFind(this: XFindInstance, f: (input: unknown) => unknown, xf: Transformer) {
  this.xf = xf;
  this.f = f;
  this.found = false;
}
XFind.prototype['@@transducer/init'] = _xfBase.init;
XFind.prototype['@@transducer/result'] = function(this: XFindInstance, result: unknown) {
  if (!this.found) {
    result = _unreduced(this.xf['@@transducer/step'](result, void 0));
  }
  return this.xf['@@transducer/result'](result);
};
XFind.prototype['@@transducer/step'] = function(this: XFindInstance, result: unknown, input: unknown) {
  if (this.f(input)) {
    this.found = true;
    result = _reduced(this.xf['@@transducer/step'](result, input));
  }
  return result;
};

export default function _xfind(f: (input: unknown) => unknown) {
  return function(xf: Transformer) { return new (XFind as unknown as new (f: (input: unknown) => unknown, xf: Transformer) => XFindInstance)(f, xf); };
}
