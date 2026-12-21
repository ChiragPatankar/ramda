import _isArrayLike from './_isArrayLike.js';


var symIterator = (typeof Symbol !== 'undefined') ? Symbol.iterator : '@@iterator';

type Transformer = unknown;

export default function _createReduce(
  arrayReduce: (xf: Transformer, acc: unknown, list: ArrayLike<unknown>) => unknown,
  methodReduce: (xf: Transformer, acc: unknown, list: unknown, methodName: string) => unknown,
  iterableReduce: (xf: Transformer, acc: unknown, iter: unknown) => unknown
) {
  return function _reduce(xf: Transformer, acc: unknown, list: any): unknown {
    if (_isArrayLike(list)) {
      return arrayReduce(xf, acc, list);
    }
    if (list == null) {
      return acc;
    }
    if (typeof list['fantasy-land/reduce'] === 'function') {
      return methodReduce(xf, acc, list, 'fantasy-land/reduce');
    }
    if (list[symIterator] != null) {
      return iterableReduce(xf, acc, list[symIterator]());
    }
    if (typeof list.next === 'function') {
      return iterableReduce(xf, acc, list);
    }
    if (typeof list.reduce === 'function') {
      return methodReduce(xf, acc, list, 'reduce');
    }

    throw new TypeError('reduce: list must be array or iterable');
  };
}
