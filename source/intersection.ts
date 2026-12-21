import _curry2 from './internal/_curry2.js';
import _filter from './internal/_filter.js';
import _Set from './internal/_Set.js';
import uniq from './uniq.js';


/**
 * Combines two lists into a set (i.e. no duplicates) composed of those
 * elements common to both lists.
 *
 * @func
 * @memberOf R
 * @since v0.1.0
 * @category Relation
 * @sig [*] -> [*] -> [*]
 * @param {Array} list1 The first list.
 * @param {Array} list2 The second list.
 * @return {Array} The list of elements found in both `list1` and `list2`.
 * @see R.innerJoin
 * @example
 *
 *      R.intersection([1,2,3,4], [7,6,5,4,3]); //=> [4, 3]
 */
const intersection = _curry2(function intersection(list1: unknown, list2: unknown): unknown {
  var first = list1 as ArrayLike<unknown>;
  var second = list2 as ArrayLike<unknown>;
  var toKeep = new (_Set as unknown as new () => { add(item: unknown): boolean; has(item: unknown): boolean })();

  for (var i = 0; i < first.length; i += 1) {
    toKeep.add(first[i]);
  }

  return uniq(_filter(toKeep.has.bind(toKeep), second));
}) as <T>(list1: ArrayLike<T>, list2: ArrayLike<T>) => T[];
export default intersection;
