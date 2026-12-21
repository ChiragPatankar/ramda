import _Set from './_Set.js';
import _xfBase from './_xfBase.js';


interface Transformer {
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

type Mapper = (input: unknown) => unknown;

interface XUniqByInstance {
  xf: Transformer;
  f: Mapper;
  set: { add(item: unknown): boolean };
}

function XUniqBy(this: XUniqByInstance, f: Mapper, xf: Transformer): void {
  this.xf = xf;
  this.f = f;
  this.set = new (_Set as unknown as new () => XUniqByInstance["set"])();
}
XUniqBy.prototype['@@transducer/init'] = _xfBase.init;
XUniqBy.prototype['@@transducer/result'] = _xfBase.result;
XUniqBy.prototype['@@transducer/step'] = function(this: XUniqByInstance, result: unknown, input: unknown): unknown {
  return this.set.add(this.f(input)) ? this.xf['@@transducer/step'](result, input) : result;
};

export default function _xuniqBy(f: Mapper) {
  return function(xf: Transformer) { return new (XUniqBy as unknown as new (f: Mapper, xf: Transformer) => XUniqByInstance)(f, xf); };
}
