import _unreduced from './_unreduced.js';
import _xfBase from './_xfBase.js';

interface Transformer {
  '@@transducer/step': (result: unknown, input: unknown) => unknown;
  '@@transducer/result': (result: unknown) => unknown;
}

type Predicate = (input: unknown) => unknown;

interface XFindLastIndexInstance {
  xf: Transformer;
  f: Predicate;
  idx: number;
  lastIdx: number;
}

function XFindLastIndex(this: XFindLastIndexInstance, f: Predicate, xf: Transformer) {
  this.xf = xf;
  this.f = f;
  this.idx = -1;
  this.lastIdx = -1;
}
XFindLastIndex.prototype['@@transducer/init'] = _xfBase.init;
XFindLastIndex.prototype['@@transducer/result'] = function(this: XFindLastIndexInstance, result: unknown) {
  result = _unreduced(this.xf['@@transducer/step'](result, this.lastIdx));
  return this.xf['@@transducer/result'](result);
};
XFindLastIndex.prototype['@@transducer/step'] = function(this: XFindLastIndexInstance, result: unknown, input: unknown) {
  this.idx += 1;
  if (this.f(input)) {
    this.lastIdx = this.idx;
  }
  return result;
};

export default function _xfindLastIndex(f: Predicate) {
  return function(xf: Transformer) { return new (XFindLastIndex as unknown as new (f: Predicate, xf: Transformer) => XFindLastIndexInstance)(f, xf); };
}
