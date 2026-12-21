import _xfBase from './_xfBase.js';


interface Transformer {
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

interface XTapInstance {
  xf: Transformer;
  f: (input: unknown) => unknown;
}

function XTap(this: XTapInstance, f: (input: unknown) => unknown, xf: Transformer): void {
  this.xf = xf;
  this.f = f;
}
XTap.prototype['@@transducer/init'] = _xfBase.init;
XTap.prototype['@@transducer/result'] = _xfBase.result;
XTap.prototype['@@transducer/step'] = function(this: XTapInstance, result: unknown, input: unknown): unknown {
  this.f(input);
  return this.xf['@@transducer/step'](result, input);
};

export default function _xtap(f: (input: unknown) => unknown) {
  return function(xf: Transformer) { return new (XTap as unknown as new (f: (input: unknown) => unknown, xf: Transformer) => XTapInstance)(f, xf); };
}
