import _isInteger from './_isInteger.js';
import _isArray from './_isArray.js';
import remove from '../remove.js';

/**
 * Returns a new object that does not contain a `prop` property.
 *
 * @private
 * @param {String|Number} prop The name of the property to dissociate
 * @param {Object|Array} obj The object to clone
 * @return {Object} A new object equivalent to the original but without the specified property
 */
export default function _dissoc<T extends object | null | undefined>(
  prop: string | number,
  obj: T,
): T | Record<string, unknown> | unknown[] {
  if (obj == null) {
    return obj;
  }

  if (_isInteger(prop) && _isArray(obj)) {
    return remove(prop as number, 1, obj as unknown[]);
  }

  var result: Record<string, unknown> = {};
  for (var p in obj) {
    result[p] = (obj as Record<string, unknown>)[p];
  }
  delete result[prop];
  return result;
}
