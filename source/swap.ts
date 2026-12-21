import _curry3 from './internal/_curry3.js';
import _isArray from './internal/_isArray.js';
import _isString from './internal/_isString.js';
import clone from './clone.js';

var swapObject = function(indexA: PropertyKey, indexB: PropertyKey, o: object) {
  var copy = clone(o) as Record<PropertyKey, unknown>;

  var properties = Object.getOwnPropertyNames(copy);
  if (properties.includes(indexA as string) && properties.includes(indexB as string)) {
    var tmp = copy[indexA];

    copy[indexA] = copy[indexB];
    copy[indexB] = tmp;
  }

  return copy;
};

var swapList = function(indexA: number, indexB: number, list: unknown[]): unknown[] {
  var length = list.length;
  var result = list.slice();

  var positiveIndexA = indexA < 0 ? length + indexA : indexA;
  var positiveIndexB = indexB < 0 ? length + indexB : indexB;

  var positiveMin = Math.min(positiveIndexA, positiveIndexB);
  var positiveMax = Math.max(positiveIndexA, positiveIndexB);

  if (positiveIndexA < 0 || positiveIndexA >= length) {return result;}
  if (positiveIndexB < 0 || positiveIndexB >= length) {return result;}
  if (positiveIndexA === positiveIndexB) {return result;}

  result = ([] as unknown[])
    .concat(result.slice(0, positiveMin))
    .concat([result[positiveMax]])
    .concat(result.slice(positiveMin + 1, positiveMax))
    .concat([result[positiveMin]])
    .concat(result.slice(positiveMax + 1, length));

  return result;
};

var swapString = function(indexA: number, indexB: number, s: string) {
  var result = swapList(indexA, indexB, s as unknown as unknown[]);
  return _isArray(result)
    ? result.join('')
    : result;
};

/**
 * Swap an item, at index `indexA` with another item, at index `indexB`, in an object or a list of elements.
 * A new result will be created containing the new elements order.
 *
 * @func
 * @memberOf R
 * @since v0.29.0
 * @category List
 * @sig Number -> Number -> [a] -> [a]
 * @param {Number|string|Object} indexA The first index
 * @param {Number|string|Object} indexB The second index
 * @param {Array|Object} o Either the object or list which will serve to realise the swap
 * @return {Array|Object} The new object or list reordered
 * @example
 *
 *      R.swap(0, 2, ['a', 'b', 'c', 'd', 'e', 'f']); //=> ['c', 'b', 'a', 'd', 'e', 'f']
 *      R.swap(-1, 0, ['a', 'b', 'c', 'd', 'e', 'f']); //=> ['f', 'b', 'c', 'd', 'e', 'a']
 *      R.swap('a', 'b', {a: 1, b: 2}); //=> {a: 2, b: 1}
 *      R.swap(0, 2, 'foo'); //=> 'oof'
 */
const swap = _curry3(function(indexA: unknown, indexB: unknown, o: unknown) {
  if (_isArray(o)) {
    return swapList(indexA as number, indexB as number, o);
  } else if (_isString(o)) {
    return swapString(indexA as number, indexB as number, o);
  } else {
    return swapObject(indexA as PropertyKey, indexB as PropertyKey, o as object);
  }
} as (a: unknown, b: unknown, c: unknown) => unknown);

export default swap;
