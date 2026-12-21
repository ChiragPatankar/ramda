import _arity from './_arity.js';
import _curry2 from './_curry2.js';

type Fn = (this: unknown, ...args: unknown[]) => unknown;
type Concat = (a: unknown[], b: IArguments) => unknown[];

export default function _createPartialApplicator(concat: Concat) {
  return _curry2(function(fn: unknown, args: unknown) {
    const f = fn as Fn;
    const a = args as unknown[];
    return _arity(Math.max(0, f.length - a.length), function(this: unknown) {
      return f.apply(this, concat(a, arguments));
    });
  });
}
