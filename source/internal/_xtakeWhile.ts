import _reduced from './_reduced.js';
import _xfBase from './_xfBase.js';


interface Transformer {
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

type Predicate = (input: unknown) => unknown;

interface XTakeWhileInstance {
  xf: Transformer;
  f: Predicate;
}

function XTakeWhile(this: XTakeWhileInstance, f: Predicate, xf: Transformer): void {
  this.xf = xf;
  this.f = f;
}
XTakeWhile.prototype['@@transducer/init'] = _xfBase.init;
XTakeWhile.prototype['@@transducer/result'] = _xfBase.result;
XTakeWhile.prototype['@@transducer/step'] = function(this: XTakeWhileInstance, result: unknown, input: unknown): unknown {
  return this.f(input) ? this.xf['@@transducer/step'](result, input) : _reduced(result);
};

export default function _xtakeWhile(f: Predicate) {
  return function(xf: Transformer) { return new (XTakeWhile as unknown as new (f: Predicate, xf: Transformer) => XTakeWhileInstance)(f, xf); };
}
