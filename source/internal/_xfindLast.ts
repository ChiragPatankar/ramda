import _unreduced from './_unreduced.js';
import _xfBase from './_xfBase.js';

interface Transformer {
  '@@transducer/step': (result: unknown, input: unknown) => unknown;
  '@@transducer/result': (result: unknown) => unknown;
}

interface XFindLastInstance {
  xf: Transformer;
  f: (input: unknown) => unknown;
  last?: unknown;
}

function XFindLast(this: XFindLastInstance, f: (input: unknown) => unknown, xf: Transformer) {
  this.xf = xf;
  this.f = f;
}
XFindLast.prototype['@@transducer/init'] = _xfBase.init;
XFindLast.prototype['@@transducer/result'] = function(this: XFindLastInstance, result: unknown) {
  result = _unreduced(this.xf['@@transducer/step'](result, this.last));
  return this.xf['@@transducer/result'](result);
};
XFindLast.prototype['@@transducer/step'] = function(this: XFindLastInstance, result: unknown, input: unknown) {
  if (this.f(input)) {
    this.last = input;
  }
  return result;
};

export default function _xfindLast(f: (input: unknown) => unknown) {
  return function(xf: Transformer) { return new (XFindLast as unknown as new (f: (input: unknown) => unknown, xf: Transformer) => XFindLastInstance)(f, xf); };
}
