import _xfBase from './_xfBase.js';


interface Transformer {
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

interface XDropInstance {
  xf: Transformer;
  n: number;
}

function XDrop(this: XDropInstance, n: number, xf: Transformer): void {
  this.xf = xf;
  this.n = n;
}
XDrop.prototype['@@transducer/init'] = _xfBase.init;
XDrop.prototype['@@transducer/result'] = _xfBase.result;
XDrop.prototype['@@transducer/step'] = function(this: XDropInstance, result: unknown, input: unknown): unknown {
  if (this.n > 0) {
    this.n -= 1;
    return result;
  }
  return this.xf['@@transducer/step'](result, input);
};

export default function _xdrop(n: number) {
  return function(xf: Transformer) { return new (XDrop as unknown as new (n: number, xf: Transformer) => XDropInstance)(n, xf); };
}
