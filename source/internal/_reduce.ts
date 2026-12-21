import _arrayReduce from './_arrayReduce.js';
import _createReduce from './_createReduce.js';


function _iterableReduce<T, A>(
  reducer: (acc: A, item: T) => A,
  acc: A,
  iter: Iterator<T>
): A {
  var step = iter.next();
  while (!step.done) {
    acc = reducer(acc, step.value);
    step = iter.next();
  }
  return acc;
}

function _methodReduce<T, A>(
  reducer: (acc: A, item: T) => A,
  acc: A,
  obj: Record<string, (reducer: (acc: A, item: T) => A, acc: A) => A>,
  methodName: string
): A {
  return obj[methodName](reducer, acc);
}

type CreateReduceArgs = Parameters<typeof _createReduce>;

const _reduce = _createReduce(
  _arrayReduce as CreateReduceArgs[0],
  _methodReduce as CreateReduceArgs[1],
  _iterableReduce as CreateReduceArgs[2]
);
export default _reduce;
