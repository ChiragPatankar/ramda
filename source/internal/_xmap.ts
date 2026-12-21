import _xfBase from './_xfBase.js';

interface Transformer {
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

type Mapper = (input: unknown) => unknown;

interface XMapInstance {
  xf: Transformer;
  f: Mapper;
}

function XMap(this: XMapInstance, f: Mapper, xf: Transformer): void {
  this.xf = xf;
  this.f = f;
}
XMap.prototype['@@transducer/init'] = _xfBase.init;
XMap.prototype['@@transducer/result'] = _xfBase.result;
XMap.prototype['@@transducer/step'] = function(this: XMapInstance, result: unknown, input: unknown): unknown {
  return this.xf['@@transducer/step'](result, this.f(input));
};

const _xmap = function _xmap(f: Mapper) {
  return function(xf: Transformer) { return new (XMap as unknown as new (f: Mapper, xf: Transformer) => XMapInstance)(f, xf); };
};
export default _xmap;
