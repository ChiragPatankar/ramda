import _curry3 from './internal/_curry3.js';
import equals from './equals.js';


/**
 * Takes a function and two values in its domain and returns `true` if the
 * values map to the same value in the codomain; `false` otherwise.
 *
 * @func
 * @memberOf R
 * @since v0.18.0
 * @category Relation
 * @sig (a -> b) -> a -> a -> Boolean
 * @param {Function} f
 * @param {*} x
 * @param {*} y
 * @return {Boolean}
 * @example
 *
 *      R.eqBy(Math.abs, 5, -5); //=> true
 */
const eqBy = _curry3(function eqBy(f: unknown, x: unknown, y: unknown): unknown {
  const fn = f as (v: unknown) => unknown;
  return equals(fn(x), fn(y));
});
export default eqBy;
