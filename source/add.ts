import _curry2 from './internal/_curry2.js';


/**
 * Adds two values.
 *
 * @func
 * @memberOf R
 * @since v0.1.0
 * @category Math
 * @sig Number -> Number -> Number
 * @param {Number} a
 * @param {Number} b
 * @return {Number}
 * @see R.subtract
 * @example
 *
 *      R.add(2, 3);       //=>  5
 *      R.add(7)(10);      //=> 17
 */
const add = _curry2(function add(a: unknown, b: unknown): number {
  return Number(a) + Number(b);
}) as (a: number | string, b: number | string) => number;
export default add;
