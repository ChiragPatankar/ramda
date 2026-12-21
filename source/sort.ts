import _curry2 from './internal/_curry2.js';


/**
 * Returns a copy of the list, sorted according to the comparator function,
 * which should accept two values at a time and return a negative number if the
 * first value is smaller, a positive number if it's larger, and zero if they
 * are equal. Please note that this is a **copy** of the list. It does not
 * modify the original.
 *
 * @func
 * @memberOf R
 * @since v0.1.0
 * @category List
 * @sig ((a, a) -> Number) -> [a] -> [a]
 * @param {Function} comparator A sorting function :: a -> b -> Int
 * @param {Array} list The list to sort
 * @return {Array} a new array with its elements sorted by the comparator function.
 * @see R.ascend, R.descend
 * @example
 *
 *      const diff = function(a, b) { return a - b; };
 *      R.sort(diff, [4,2,7,5]); //=> [2, 4, 5, 7]
 */
const sort = _curry2(function sort(comparator: unknown, list: unknown): unknown[] {
  return Array.prototype.slice.call(list as ArrayLike<unknown>, 0).sort(comparator as (a: unknown, b: unknown) => number);
}) as {
  <T>(comparator: (a: T, b: T) => number): (list: readonly T[]) => T[];
  <T>(comparator: (a: T, b: T) => number, list: readonly T[]): T[];
};
export default sort;
