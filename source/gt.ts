import _curry2 from './internal/_curry2.js';


type Ord = number | string | bigint | Date;

/**
 * Returns `true` if the first argument is greater than the second; `false`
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
 * @see R.lt
 * @example
 *
 *      R.gt(2, 1); //=> true
 *      R.gt(2, 2); //=> false
 *      R.gt(2, 3); //=> false
 *      R.gt('a', 'z'); //=> false
 *      R.gt('z', 'a'); //=> true
 */
const gt = _curry2(function gt(a: unknown, b: unknown): boolean { return (a as Ord) > (b as Ord); }) as {
  (a: Ord, b: Ord): boolean;
  (a: Ord): (b: Ord) => boolean;
};
export default gt;
