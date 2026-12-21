import _reduced from './_reduced.js';
import _unreduced from './_unreduced.js';
import _xfBase from './_xfBase.js';

interface Transformer {
  '@@transducer/step': (result: unknown, input: unknown) => unknown;
  '@@transducer/result': (result: unknown) => unknown;
}

interface XAnyInstance {
  xf: Transformer;
  f: (input: unknown) => unknown;
  any: boolean;
}

function XAny(this: XAnyInstance, f: (input: unknown) => unknown, xf: Transformer) {
  this.xf = xf;
  this.f = f;
  this.any = false;
}
XAny.prototype['@@transducer/init'] = _xfBase.init;
XAny.prototype['@@transducer/result'] = function(this: XAnyInstance, result: unknown) {
  if (!this.any) {
    result = _unreduced(this.xf['@@transducer/step'](result, false));
  }
  return this.xf['@@transducer/result'](result);
};
XAny.prototype['@@transducer/step'] = function(this: XAnyInstance, result: unknown, input: unknown) {
  if (this.f(input)) {
    this.any = true;
    result = _reduced(this.xf['@@transducer/step'](result, true));
  }
  return result;
};

export default function _xany(f: (input: unknown) => unknown) {
  return function(xf: Transformer) { return new (XAny as unknown as new (f: (input: unknown) => unknown, xf: Transformer) => XAnyInstance)(f, xf); };
}
