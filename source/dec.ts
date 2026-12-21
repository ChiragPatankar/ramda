import add from './add.js';


/**
 * Decrements its argument.
 *
 * @func
 * @memberOf R
 * @since v0.9.0
 * @category Math
 * @sig Number -> Number
 * @param {Number} n
 * @return {Number} n - 1
 * @see R.inc
 * @example
 *
 *      R.dec(42); //=> 41
 */
const dec: (n: number | string) => number = (add as unknown as (a: number) => (b: number | string) => number)(-1);
export default dec;
