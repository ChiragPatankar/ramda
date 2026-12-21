import _reduced from './_reduced.js';
import _xfBase from './_xfBase.js';


interface Transformer {
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

interface XTakeInstance {
  xf: Transformer;
  n: number;
  i: number;
}

function XTake(this: XTakeInstance, n: number, xf: Transformer): void {
  this.xf = xf;
  this.n = n;
  this.i = 0;
}
XTake.prototype['@@transducer/init'] = _xfBase.init;
XTake.prototype['@@transducer/result'] = _xfBase.result;
XTake.prototype['@@transducer/step'] = function(this: XTakeInstance, result: unknown, input: unknown): unknown {
  this.i += 1;
  var ret = this.n === 0 ? result : this.xf['@@transducer/step'](result, input);
  return this.n >= 0 && this.i >= this.n ? _reduced(ret) : ret;
};

export default function _xtake(n: number) {
  return function(xf: Transformer) {return new (XTake as unknown as new (n: number, xf: Transformer) => XTakeInstance)(n, xf); };
}
