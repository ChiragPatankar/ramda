import _reduced from './_reduced.js';
import _unreduced from './_unreduced.js';
import _xfBase from './_xfBase.js';

interface Transformer {
  '@@transducer/step': (result: unknown, input: unknown) => unknown;
  '@@transducer/result': (result: unknown) => unknown;
}

type Predicate = (input: unknown) => unknown;

interface XFindIndexInstance {
  xf: Transformer;
  f: Predicate;
  idx: number;
  found: boolean;
}

function XFindIndex(this: XFindIndexInstance, f: Predicate, xf: Transformer) {
  this.xf = xf;
  this.f = f;
  this.idx = -1;
  this.found = false;
}
XFindIndex.prototype['@@transducer/init'] = _xfBase.init;
XFindIndex.prototype['@@transducer/result'] = function(this: XFindIndexInstance, result: unknown) {
  if (!this.found) {
    result = _unreduced(this.xf['@@transducer/step'](result, -1));
  }
  return this.xf['@@transducer/result'](result);
};
XFindIndex.prototype['@@transducer/step'] = function(this: XFindIndexInstance, result: unknown, input: unknown) {
  this.idx += 1;
  if (this.f(input)) {
    this.found = true;
    result = _reduced(this.xf['@@transducer/step'](result, this.idx));
  }
  return result;
};

export default function _xfindIndex(f: Predicate) {
  return function(xf: Transformer) { return new (XFindIndex as unknown as new (f: Predicate, xf: Transformer) => XFindIndexInstance)(f, xf); };
}
