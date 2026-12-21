import _clone from './_clone.js';
import _has from './_has.js';
import _xfBase from './_xfBase.js';


interface Transformer {
  '@@transducer/init'(): unknown;
  '@@transducer/step'(result: unknown, input: unknown): unknown;
  '@@transducer/result'(result: unknown): unknown;
}

interface Reducible {
  '@@transducer/reduced'?: boolean;
  '@@transducer/value'?: unknown;
}

type Entry = [string, unknown];

interface XReduceByInstance {
  valueFn: (acc: unknown, input: unknown) => unknown;
  valueAcc: unknown;
  keyFn: (input: unknown) => string;
  xf: Transformer;
  inputs: Record<string, Entry> | null;
}

function XReduceBy(
  this: XReduceByInstance,
  valueFn: (acc: unknown, input: unknown) => unknown,
  valueAcc: unknown,
  keyFn: (input: unknown) => string,
  xf: Transformer
): void {
  this.valueFn = valueFn;
  this.valueAcc = valueAcc;
  this.keyFn = keyFn;
  this.xf = xf;
  this.inputs = {};
}
XReduceBy.prototype['@@transducer/init'] = _xfBase.init;
XReduceBy.prototype['@@transducer/result'] = function(this: XReduceByInstance, result: unknown): unknown {
  var key: string;
  for (key in this.inputs!) {
    if (_has(key, this.inputs!)) {
      result = this.xf['@@transducer/step'](result, this.inputs![key]);
      if ((result as Reducible)['@@transducer/reduced']) {
        result = (result as Reducible)['@@transducer/value'];
        break;
      }
    }
  }
  this.inputs = null;
  return this.xf['@@transducer/result'](result);
};
XReduceBy.prototype['@@transducer/step'] = function(this: XReduceByInstance, result: unknown, input: unknown): unknown {
  var key = this.keyFn(input);
  var inputs = this.inputs as Record<string, Entry>;
  inputs[key] = inputs[key] || [key, _clone(this.valueAcc, false)];
  inputs[key][1] = this.valueFn(inputs[key][1], input);
  return result;
};

export default function _xreduceBy(
  valueFn: (acc: unknown, input: unknown) => unknown,
  valueAcc: unknown,
  keyFn: (input: unknown) => string
) {
  return function(xf: Transformer) {
    return new (XReduceBy as unknown as new (
      valueFn: (acc: unknown, input: unknown) => unknown,
      valueAcc: unknown,
      keyFn: (input: unknown) => string,
      xf: Transformer
    ) => XReduceByInstance)(valueFn, valueAcc, keyFn, xf);
  };
}
