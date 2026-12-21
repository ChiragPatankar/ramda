import _createReduce from './_createReduce.js';
import _xArrayReduce from './_xArrayReduce.js';
import bind from '../bind.js';

interface Transformer {
  '@@transducer/step': (acc: unknown, value: unknown) => unknown;
  '@@transducer/result': (acc: unknown) => unknown;
}

interface Reduced {
  '@@transducer/reduced': true;
  '@@transducer/value': unknown;
}

function _xIterableReduce(xf: Transformer, acc: unknown, iter: Iterator<unknown>): unknown {
  var step = iter.next();
  while (!step.done) {
    acc = xf['@@transducer/step'](acc, step.value);
    if (acc && (acc as Reduced)['@@transducer/reduced']) {
      acc = (acc as Reduced)['@@transducer/value'];
      break;
    }
    step = iter.next();
  }
  return xf['@@transducer/result'](acc);
}

function _xMethodReduce(xf: Transformer, acc: unknown, obj: Record<string, Function>, methodName: string): unknown {
  return xf['@@transducer/result'](obj[methodName](bind(xf['@@transducer/step'], xf), acc));
}

const _xReduce = _createReduce(
  _xArrayReduce as (xf: unknown, acc: unknown, list: ArrayLike<unknown>) => unknown,
  _xMethodReduce as (xf: unknown, acc: unknown, list: unknown, methodName: string) => unknown,
  _xIterableReduce as (xf: unknown, acc: unknown, iter: unknown) => unknown
);
export default _xReduce;
