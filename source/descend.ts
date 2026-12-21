import _curry3 from './internal/_curry3.js';


/**
 * Makes a descending comparator function out of a function that returns a value
 * that can be compared with `<` and `>`.
 *
 * @func
 * @memberOf R
 * @since v0.23.0
 * @category Function
 * @sig Ord b => (a -> b) -> a -> a -> Number
 * @param {Function} fn A function of arity one that returns a value that can be compared
 * @param {*} a The first item to be compared.
 * @param {*} b The second item to be compared.
 * @return {Number} `-1` if fn(a) > fn(b), `1` if fn(b) > fn(a), otherwise `0`
 * @see R.ascend, R.descendNatural, R.ascendNatural
 * @example
 *
 *      const byAge = R.descend(R.prop('age'));
 *      const people = [
 *        { name: 'Emma', age: 70 },
 *        { name: 'Peter', age: 78 },
 *        { name: 'Mikhail', age: 62 },
 *      ];
 *      const peopleByOldestFirst = R.sort(byAge, people);
 *      //=> [{ name: 'Peter', age: 78 }, { name: 'Emma', age: 70 }, { name: 'Mikhail', age: 62 }]
 */
const descend = _curry3(function descend(fn: (x: unknown) => number | string | bigint, a: unknown, b: unknown): number {
  const aa = fn(a);
  const bb = fn(b);
  return aa > bb ? -1 : aa < bb ? 1 : 0;
} as (a: unknown, b: unknown, c: unknown) => unknown) as unknown as {
  <T>(fn: (x: T) => unknown, a: T, b: T): number;
  <T>(fn: (x: T) => unknown, a: T): (b: T) => number;
  <T>(fn: (x: T) => unknown): (a: T, b: T) => number;
};
export default descend;
