import _curry2 from './internal/_curry2.js';
import toString from './toString.js';

type Ord = number | string | bigint | Date;

/**
 * Returns the smaller of its two arguments.
 *
 * @func
 * @memberOf R
 * @since v0.1.0
 * @category Relation
 * @sig Ord a => a -> a -> a
 * @param {*} a
 * @param {*} b
 * @return {*}
 * @see R.minBy, R.max
 * @example
 *
 *      R.min(789, 123); //=> 123
 *      R.min('a', 'b'); //=> 'a'
 */
const min = _curry2((function min(a: Ord, b: Ord): Ord {
  if (a === b) { return a; }

  function safeMin<T extends Ord>(x: T, y: T): T | undefined {
    if ((x < y) !== (y < x)) { return y < x ? y : x; }
    return undefined;
  }

  var minByValue = safeMin(a, b);
  if (minByValue !== undefined) { return minByValue; }

  var minByType = safeMin(typeof a, typeof b);
  if (minByType !== undefined) { return minByType === typeof a ? a : b; }

  var stringA = toString(a) as string;
  var minByStringValue = safeMin(stringA, toString(b) as string);
  if (minByStringValue !== undefined) { return minByStringValue === stringA ? a : b; }

  return a;
}) as (a: unknown, b: unknown) => unknown) as {
  <T extends Ord>(a: T, b: T): T;
  <T extends Ord>(a: T): (b: T) => T;
};
export default min;
