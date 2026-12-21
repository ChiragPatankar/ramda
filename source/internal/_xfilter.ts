import _xfBase from './_xfBase.js';

interface Transformer {
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

type Predicate = (input: unknown) => unknown;

interface XFilterInstance {
  xf: Transformer;
  f: Predicate;
}

function XFilter(this: XFilterInstance, f: Predicate, xf: Transformer): void {
  this.xf = xf;
  this.f = f;
}
XFilter.prototype['@@transducer/init'] = _xfBase.init;
XFilter.prototype['@@transducer/result'] = _xfBase.result;
XFilter.prototype['@@transducer/step'] = function(this: XFilterInstance, result: unknown, input: unknown): unknown {
  return this.f(input) ? this.xf['@@transducer/step'](result, input) : result;
};

export default function _xfilter(f: Predicate) {
  return function(xf: Transformer) { return new (XFilter as unknown as new (f: Predicate, xf: Transformer) => XFilterInstance)(f, xf); };
}
