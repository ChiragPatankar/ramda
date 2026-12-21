import _curry2 from './internal/_curry2.js';
import toString from './toString.js';

type Ord = number | string | bigint | Date;

/**
 * Returns the larger of its two arguments.
 *
 * @func
 * @memberOf R
 * @since v0.1.0
 * @category Relation
 * @sig Ord a => a -> a -> a
 * @param {*} a
 * @param {*} b
 * @return {*}
 * @see R.maxBy, R.min
 * @example
 *
 *      R.max(789, 123); //=> 789
 *      R.max('a', 'b'); //=> 'b'
 */
const max = _curry2((function max(a: Ord, b: Ord): Ord {
  if (a === b) { return b; }

  function safeMax<T extends Ord>(x: T, y: T): T | undefined {
    if ((x > y) !== (y > x)) { return y > x ? y : x; }
    return undefined;
  }

  var maxByValue = safeMax(a, b);
  if (maxByValue !== undefined) { return maxByValue; }

  var maxByType = safeMax(typeof a, typeof b);
  if (maxByType !== undefined) { return maxByType === typeof a ? a : b; }

  var stringA = toString(a) as string;
  var maxByStringValue = safeMax(stringA, toString(b) as string);
  if (maxByStringValue !== undefined) { return maxByStringValue === stringA ? a : b; }

  return b;
}) as (a: unknown, b: unknown) => unknown) as {
  <T extends Ord>(a: T, b: T): T;
  <T extends Ord>(a: T): (b: T) => T;
};
export default max;
