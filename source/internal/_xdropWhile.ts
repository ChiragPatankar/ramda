import _xfBase from './_xfBase.js';

interface Transformer {
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

type Predicate = (input: unknown) => unknown;

interface XDropWhileInstance {
  xf: Transformer;
  f: Predicate | null;
}

function XDropWhile(this: XDropWhileInstance, f: Predicate, xf: Transformer): void {
  this.xf = xf;
  this.f = f;
}
XDropWhile.prototype['@@transducer/init'] = _xfBase.init;
XDropWhile.prototype['@@transducer/result'] = _xfBase.result;
XDropWhile.prototype['@@transducer/step'] = function(this: XDropWhileInstance, result: unknown, input: unknown): unknown {
  if (this.f) {
    if (this.f(input)) {
      return result;
    }
    this.f = null;
  }
  return this.xf['@@transducer/step'](result, input);
};

export default function _xdropWhile(f: Predicate) {
  return function(xf: Transformer) { return new (XDropWhile as unknown as new (f: Predicate, xf: Transformer) => XDropWhileInstance)(f, xf); };
}
