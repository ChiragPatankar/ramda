import _xfBase from './_xfBase.js';


interface Transformer {
  '@@transducer/result'(result: unknown): unknown;
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

interface XDropLastInstance {
  xf: Transformer;
  pos: number;
  full: boolean;
  acc: unknown[] | null;
  store(input: unknown): void;
}

function XDropLast(this: XDropLastInstance, n: number, xf: Transformer): Transformer | void {
  if (n <= 0) {
    return xf;
  }
  this.xf = xf;
  this.pos = 0;
  this.full = false;
  this.acc = new Array(n);
}
XDropLast.prototype['@@transducer/init'] = _xfBase.init;
XDropLast.prototype['@@transducer/result'] =  function(this: XDropLastInstance, result: unknown): unknown {
  this.acc = null;
  return this.xf['@@transducer/result'](result);
};
XDropLast.prototype['@@transducer/step'] = function(this: XDropLastInstance, result: unknown, input: unknown): unknown {
  if (this.full) {
    result = this.xf['@@transducer/step'](result, (this.acc as unknown[])[this.pos]);
  }
  this.store(input);
  return result;
};
XDropLast.prototype.store = function(this: XDropLastInstance, input: unknown): void {
  this.acc![this.pos] = input;
  this.pos += 1;
  if (this.pos === this.acc!.length) {
    this.pos = 0;
    this.full = true;
  }
};

export default function _xdropLast(n: number) {
  return function(xf: Transformer) { return new (XDropLast as unknown as new (n: number, xf: Transformer) => Transformer)(n, xf); };
}
