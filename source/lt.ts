import _curry2 from './internal/_curry2.js';


type Ord = number | string | bigint | Date;

/**
 * Returns `true` if the first argument is less than the second; `false`
 * otherwise.
 *
 * @func
 * @memberOf R
 * @since v0.1.0
 * @category Relation
 * @sig Ord a => a -> a -> Boolean
 * @param {*} a
 * @param {*} b
 * @return {Boolean}
 * @see R.gt
 * @example
 *
 *      R.lt(2, 1); //=> false
 *      R.lt(2, 2); //=> false
 *      R.lt(2, 3); //=> true
 *      R.lt('a', 'z'); //=> true
 *      R.lt('z', 'a'); //=> false
 */
const lt = _curry2(function lt(a: unknown, b: unknown): boolean { return (a as Ord) < (b as Ord); }) as {
  (a: Ord, b: Ord): boolean;
  (a: Ord): (b: Ord) => boolean;
};
export default lt;
