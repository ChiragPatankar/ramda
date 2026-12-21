import _curry2 from './internal/_curry2.js';
import _mapKeys from './internal/_mapKeys.js';

/**
 * Transforms an object by converting the keys to new values.
 *
 * **Note** that if multiple keys map to the same new key, the last one processed will dominate.
 *
 * @func
 * @memberOf R
 * @since v0.31.0
 * @category Object
 * @sig (String -> String) -> Object -> Object
 * @param {Function} fn
 * @param {Object} obj
 * @return {Object}
 * @see R.map, R.rebuild, R.renameKeys
 * @example
 *
 *      R.mapKeys(toUpper, {foo: 1, bar: 2, baz: 3}) //=> {FOO: 1, BAR: 2, BAZ: 3}
 */
const mapKeys = _curry2(_mapKeys as (fn: unknown, obj: unknown) => unknown) as {
  <K extends PropertyKey>(fn: (key: string) => K): <T extends object>(obj: T) => Record<PropertyKey, T[keyof T]>;
  <T extends object, K extends PropertyKey>(fn: (key: string) => K, obj: T): Record<PropertyKey, T[keyof T]>;
};

export default mapKeys;
