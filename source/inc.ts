import add from './add.js';


/**
 * Increments its argument.
 *
 * @func
 * @memberOf R
 * @since v0.9.0
 * @category Math
 * @sig Number -> Number
 * @param {Number} n
 * @return {Number} n + 1
 * @see R.dec
 * @example
 *
 *      R.inc(42); //=> 43
 */
const inc: (n: number | string) => number = (add as unknown as (a: number) => (b: number | string) => number)(1);
export default inc;
