import _concat from './_concat.js';
import _xfBase from './_xfBase.js';

interface Transformer {
  '@@transducer/init'(): unknown;
  '@@transducer/result'(result: unknown): unknown;
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

interface XAperture {
  xf: Transformer;
  pos: number;
  full: boolean;
  acc: unknown[] | null;
  store(input: unknown): void;
  getCopy(): unknown[];
}

interface XApertureConstructor {
  new (n: number, xf: Transformer): XAperture;
}

function XAperture(this: XAperture, n: number, xf: Transformer): void {
  this.xf = xf;
  this.pos = 0;
  this.full = false;
  this.acc = new Array(n);
}
XAperture.prototype['@@transducer/init'] = _xfBase.init;
XAperture.prototype['@@transducer/result'] = function(this: XAperture, result: unknown) {
  this.acc = null;
  return this.xf['@@transducer/result'](result);
};
XAperture.prototype['@@transducer/step'] = function(this: XAperture, result: unknown, input: unknown) {
  this.store(input);
  return this.full ? this.xf['@@transducer/step'](result, this.getCopy()) : result;
};
XAperture.prototype.store = function(this: XAperture, input: unknown) {
  this.acc![this.pos] = input;
  this.pos += 1;
  if (this.pos === this.acc!.length) {
    this.pos = 0;
    this.full = true;
  }
};
XAperture.prototype.getCopy = function(this: XAperture) {
  return _concat(Array.prototype.slice.call(this.acc, this.pos),
    Array.prototype.slice.call(this.acc, 0, this.pos)
  );
};

export default function _xaperture(n: number) {
  return function(xf: Transformer) { return new (XAperture as unknown as XApertureConstructor)(n, xf); };
}
