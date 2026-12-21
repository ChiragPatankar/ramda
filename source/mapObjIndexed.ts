import _arrayReduce from './internal/_arrayReduce.js';
import _curry2 from './internal/_curry2.js';
import keys from './keys.js';


/**
 * An Object-specific version of [`map`](#map). The function is applied to three
 * arguments: *(value, key, obj)*. If only the value is significant, use
 * [`map`](#map) instead.
 *
 * @func
 * @memberOf R
 * @since v0.9.0
 * @category Object
 * @sig ((*, String, Object) -> *) -> Object -> Object
 * @param {Function} fn
 * @param {Object} obj
 * @return {Object}
 * @see R.map
 * @example
 *
 *      const xyz = { x: 1, y: 2, z: 3 };
 *      const prependKeyAndDouble = (num, key, obj) => key + (num * 2);
 *
 *      R.mapObjIndexed(prependKeyAndDouble, xyz); //=> { x: 'x2', y: 'y4', z: 'z6' }
 */
type Obj<T> = Record<string, T>;

const mapObjIndexed = _curry2(function mapObjIndexed<T, U>(
  fn: (value: T, key: string, obj: Obj<T>) => U,
  obj: Obj<T>
): Obj<U> {
  return _arrayReduce(function(acc: Obj<U>, key: string) {
    acc[key] = fn(obj[key], key, obj);
    return acc;
  }, {}, keys(obj) as string[]);
} as (fn: unknown, obj: unknown) => unknown) as {
  <T, U>(fn: (value: T, key: string, obj: Obj<T>) => U, obj: Obj<T>): Obj<U>;
  <T, U>(fn: (value: T, key: string, obj: Obj<T>) => U): (obj: Obj<T>) => Obj<U>;
};
export default mapObjIndexed;
