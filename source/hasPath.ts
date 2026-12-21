import _curry2 from './internal/_curry2.js';
import _has from './internal/_has.js';

import isNil from './isNil.js';


/**
 * Returns whether or not a path exists in an object. Only the object's
 * own properties are checked.
 *
 * @func
 * @memberOf R
 * @since v0.26.0
 * @category Object
 * @typedefn Idx = String | Int | Symbol
 * @sig [Idx] -> {a} -> Boolean
 * @param {Array} path The path to use.
 * @param {Object} obj The object to check the path in.
 * @return {Boolean} Whether the path exists.
 * @see R.has
 * @example
 *
 *      R.hasPath(['a', 'b'], {a: {b: 2}});         // => true
 *      R.hasPath(['a', 'b'], {a: {b: undefined}}); // => true
 *      R.hasPath(['a', 'b'], {a: {c: 2}});         // => false
 *      R.hasPath(['a', 'b'], {});                  // => false
 */
const hasPath = _curry2(function hasPath(path: unknown, obj: unknown): boolean {
  var _path = path as PropertyKey[];
  if (_path.length === 0 || isNil(obj)) {
    return false;
  }
  var val = obj as Record<PropertyKey, unknown>;
  var idx = 0;
  while (idx < _path.length) {
    if (!isNil(val) && _has(_path[idx], val)) {
      val = val[_path[idx]] as Record<PropertyKey, unknown>;
      idx += 1;
    } else {
      return false;
    }
  }
  return true;
}) as {
  (path: readonly PropertyKey[]): (obj: unknown) => boolean;
  (path: readonly PropertyKey[], obj: unknown): boolean;
};
export default hasPath;
