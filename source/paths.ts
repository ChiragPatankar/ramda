import _curry2 from './internal/_curry2.js';
import _isInteger from './internal/_isInteger.js';
import _nth from './internal/_nth.js';

/**
 * Retrieves the values at given paths of an object.
 *
 * @func
 * @memberOf R
 * @since v0.27.1
 * @category Object
 * @typedefn Idx = [String | Int | Symbol]
 * @sig [Idx] -> {a} -> [a | Undefined]
 * @param {Array} pathsArray The array of paths to be fetched.
 * @param {Object} obj The object to retrieve the nested properties from.
 * @return {Array} A list consisting of values at paths specified by "pathsArray".
 * @see R.path
 * @example
 *
 *      R.paths([['a', 'b'], ['p', 0, 'q']], {a: {b: 2}, p: [{q: 3}]}); //=> [2, 3]
 *      R.paths([['a', 'b'], ['p', 'r']], {a: {b: 2}, p: [{q: 3}]}); //=> [2, undefined]
 */
type Idx = string | number | symbol;
type Indexable = Record<Idx, unknown>;

const paths = _curry2(function paths(pathsArray: ReadonlyArray<ReadonlyArray<Idx>>, obj: unknown): Array<unknown> {
  return pathsArray.map(function(paths): unknown {
    var val: unknown = obj;
    var idx = 0;
    var p: Idx;
    while (idx < paths.length) {
      if (val == null) {
        return;
      }
      p = paths[idx];
      val = _isInteger(p) ? _nth(p as number, val as ArrayLike<unknown>) : (val as Indexable)[p];
      idx += 1;
    }
    return val;
  });
} as (pathsArray: unknown, obj: unknown) => unknown) as {
  (pathsArray: ReadonlyArray<ReadonlyArray<Idx>>): (obj: unknown) => Array<unknown>;
  (pathsArray: ReadonlyArray<ReadonlyArray<Idx>>, obj: unknown): Array<unknown>;
};
export default paths;
