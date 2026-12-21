import _includesWith from './_includesWith.js';
import _xfBase from './_xfBase.js';

interface Transformer {
  '@@transducer/init'(): unknown;
  '@@transducer/result'(result: unknown): unknown;
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

type Pred = (a: unknown, b: unknown) => boolean;

interface XUniqWithState {
  xf: Transformer;
  pred: Pred;
  items: unknown[];
}

function XUniqWith(this: XUniqWithState, pred: Pred, xf: Transformer): void {
  this.xf = xf;
  this.pred = pred;
  this.items = [];
}
XUniqWith.prototype['@@transducer/init'] = _xfBase.init;
XUniqWith.prototype['@@transducer/result'] = _xfBase.result;
XUniqWith.prototype['@@transducer/step'] = function(this: XUniqWithState, result: unknown, input: unknown): unknown {
  if (_includesWith(this.pred, input, this.items)) {
    return result;
  } else {
    this.items.push(input);
    return this.xf['@@transducer/step'](result, input);
  }
};

export default function _xuniqWith(pred: Pred): (xf: Transformer) => Transformer {
  return function(xf: Transformer): Transformer {
    return new (XUniqWith as unknown as new (pred: Pred, xf: Transformer) => Transformer)(pred, xf);
  };
}
