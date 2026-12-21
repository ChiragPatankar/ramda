import _xfBase from './_xfBase.js';


interface Transformer {
  '@@transducer/result'(result: unknown): unknown;
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

interface XDropLastWhileInstance {
  f: (input: unknown) => boolean;
  retained: unknown[] | null;
  xf: Transformer;
  retain(result: unknown, input: unknown): unknown;
  flush(result: unknown, input: unknown): unknown;
}

function XDropLastWhile(this: XDropLastWhileInstance, fn: (input: unknown) => boolean, xf: Transformer): void {
  this.f = fn;
  this.retained = [];
  this.xf = xf;
}
XDropLastWhile.prototype['@@transducer/init'] = _xfBase.init;
XDropLastWhile.prototype['@@transducer/result'] = function(this: XDropLastWhileInstance, result: unknown): unknown {
  this.retained = null;
  return this.xf['@@transducer/result'](result);
};
XDropLastWhile.prototype['@@transducer/step'] = function(this: XDropLastWhileInstance, result: unknown, input: unknown): unknown {
  return this.f(input)
    ? this.retain(result, input)
    : this.flush(result, input);
};
XDropLastWhile.prototype.flush = function(this: XDropLastWhileInstance, result: unknown, input: unknown): unknown {
  var idx = 0;
  while (idx < this.retained!.length) {
    result = this.xf['@@transducer/step'](result, this.retained![idx]);
    if (result && (result as { '@@transducer/reduced'?: unknown })['@@transducer/reduced']) {
      return result;
    }
    idx += 1;
  }
  this.retained = [];
  return this.xf['@@transducer/step'](result, input);
};
XDropLastWhile.prototype.retain = function(this: XDropLastWhileInstance, result: unknown, input: unknown): unknown {
  this.retained!.push(input);
  return result;
};

export default function _xdropLastWhile(fn: (input: unknown) => boolean) {
  return function(xf: Transformer) { return new (XDropLastWhile as unknown as new (fn: (input: unknown) => boolean, xf: Transformer) => Transformer)(fn, xf); };
}
