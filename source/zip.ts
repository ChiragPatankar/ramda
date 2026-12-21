import _curry2 from './internal/_curry2.js';


/**
 * Creates a new list out of the two supplied by pairing up equally-positioned
 * items from both lists. The returned list is truncated to the length of the
 * shorter of the two input lists.
 * Note: `zip` is equivalent to `zipWith(function(a, b) { return [a, b] })`.
 *
 * @func
 * @memberOf R
 * @since v0.1.0
 * @category List
 * @sig [a] -> [b] -> [[a,b]]
 * @param {Array} list1 The first array to consider.
 * @param {Array} list2 The second array to consider.
 * @return {Array} The list made by pairing up same-indexed elements of `list1` and `list2`.
 * @example
 *
 *      R.zip([1, 2, 3], ['a', 'b', 'c']); //=> [[1, 'a'], [2, 'b'], [3, 'c']]
 * @symb R.zip([a, b, c], [d, e, f]) = [[a, d], [b, e], [c, f]]
 */
const zip = _curry2(function zip(list1: unknown, list2: unknown): Array<[unknown, unknown]> {
  var a = list1 as ArrayLike<unknown>;
  var b = list2 as ArrayLike<unknown>;
  var len = Math.min(a.length, b.length);
  var rv: Array<[unknown, unknown]> = Array(len);
  var idx = 0;
  while (idx < len) {
    rv[idx] = [a[idx], b[idx]];
    idx += 1;
  }
  return rv;
}) as {
  <A, B>(list1: readonly A[], list2: readonly B[]): Array<[A, B]>;
  <A>(list1: readonly A[]): <B>(list2: readonly B[]) => Array<[A, B]>;
};
export default zip;
