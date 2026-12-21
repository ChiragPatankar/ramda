import _reduced from './_reduced.js';
import _unreduced from './_unreduced.js';
import _xfBase from './_xfBase.js';

interface Transformer {
  '@@transducer/step': (result: unknown, input: unknown) => unknown;
  '@@transducer/result': (result: unknown) => unknown;
}

interface XAllInstance {
  xf: Transformer;
  f: (input: unknown) => unknown;
  all: boolean;
}

function XAll(this: XAllInstance, f: (input: unknown) => unknown, xf: Transformer) {
  this.xf = xf;
  this.f = f;
  this.all = true;
}
XAll.prototype['@@transducer/init'] = _xfBase.init;
XAll.prototype['@@transducer/result'] = function(this: XAllInstance, result: unknown) {
  if (this.all) {
    result = _unreduced(this.xf['@@transducer/step'](result, true));
  }
  return this.xf['@@transducer/result'](result);
};
XAll.prototype['@@transducer/step'] = function(this: XAllInstance, result: unknown, input: unknown) {
  if (!this.f(input)) {
    this.all = false;
    result = _reduced(this.xf['@@transducer/step'](result, false));
  }
  return result;
};

export default function _xall(f: (input: unknown) => unknown) {
  return function(xf: Transformer) { return new (XAll as unknown as new (f: (input: unknown) => unknown, xf: Transformer) => XAllInstance)(f, xf); };
}
