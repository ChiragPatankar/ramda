import _xfBase from './_xfBase.js';

interface Transformer {
  '@@transducer/init'(): unknown;
  '@@transducer/result'(result: unknown): unknown;
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

type Pred = (a: unknown, b: unknown) => boolean;

interface XDropRepeatsWithState {
  xf: Transformer;
  pred: Pred;
  lastValue: unknown;
  seenFirstValue: boolean;
}

function XDropRepeatsWith(this: XDropRepeatsWithState, pred: Pred, xf: Transformer): void {
  this.xf = xf;
  this.pred = pred;
  this.lastValue = undefined;
  this.seenFirstValue = false;
}

XDropRepeatsWith.prototype['@@transducer/init'] = _xfBase.init;
XDropRepeatsWith.prototype['@@transducer/result'] = _xfBase.result;
XDropRepeatsWith.prototype['@@transducer/step'] = function(this: XDropRepeatsWithState, result: unknown, input: unknown): unknown {
  var sameAsLast = false;
  if (!this.seenFirstValue) {
    this.seenFirstValue = true;
  } else if (this.pred(this.lastValue, input)) {
    sameAsLast = true;
  }
  this.lastValue = input;
  return sameAsLast ? result : this.xf['@@transducer/step'](result, input);
};

export default function _xdropRepeatsWith(pred: Pred): (xf: Transformer) => Transformer {
  return function(xf: Transformer): Transformer {
    return new (XDropRepeatsWith as unknown as new (pred: Pred, xf: Transformer) => Transformer)(pred, xf);
  };
}
