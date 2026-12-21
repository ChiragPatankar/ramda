import _xfBase from './_xfBase.js';
import _promap from './_promap.js';

interface Transformer {
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

type Fn = (x: unknown) => unknown;

interface XPromapInstance {
  xf: Transformer;
  f: Fn;
  g: Fn;
}

function XPromap(this: XPromapInstance, f: Fn, g: Fn, xf: Transformer): void {
  this.xf = xf;
  this.f = f;
  this.g = g;
}
XPromap.prototype['@@transducer/init'] = _xfBase.init;
XPromap.prototype['@@transducer/result'] = _xfBase.result;
XPromap.prototype['@@transducer/step'] = function(this: XPromapInstance, result: unknown, input: Fn): unknown {
  return this.xf['@@transducer/step'](result, _promap(this.f, this.g, input));
};

export default function _xpromap(f: Fn, g: Fn) {
  return function(xf: Transformer) { return new (XPromap as unknown as new (f: Fn, g: Fn, xf: Transformer) => XPromapInstance)(f, g, xf); };
}
