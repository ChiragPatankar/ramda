import _curry3 from './_curry3.js';
import _xfBase from './_xfBase.js';

var tInit = '@@transducer/init' as const;
var tStep = '@@transducer/step' as const;

interface Transformer {
  '@@transducer/init'(): unknown;
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

type Reducer = (acc: unknown, input: unknown) => unknown;

interface XScanInstance {
  xf: Transformer;
  f: Reducer;
  acc: unknown;
}

function XScan(this: XScanInstance, reducer: Reducer, acc: unknown, xf: Transformer): void {
  this.xf = xf;
  this.f = reducer;
  this.acc = acc;
}
XScan.prototype[tInit] = function(this: XScanInstance): unknown {
  return this.xf[tStep](this.xf[tInit](), this.acc);
};
XScan.prototype['@@transducer/result'] = _xfBase.result;
XScan.prototype[tStep] = function(this: XScanInstance, result: unknown, input: unknown): unknown {
  if ((result as { '@@transducer/reduced'?: boolean })['@@transducer/reduced']) {
    return result;
  }
  this.acc = this.f(this.acc, input);
  return this.xf[tStep](result, this.acc);
};

const _xscan = _curry3(function _xscan(reducer: unknown, acc: unknown, xf: unknown): XScanInstance {
  return new (XScan as unknown as new (reducer: Reducer, acc: unknown, xf: Transformer) => XScanInstance)(reducer as Reducer, acc, xf as Transformer);
});
export default _xscan;
