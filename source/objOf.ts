import _curry2 from './internal/_curry2.js';


/**
 * Creates an object containing a single key:value pair.
 *
 * @func
 * @memberOf R
 * @since v0.18.0
 * @category Object
 * @sig String -> a -> {String:a}
 * @param {String} key
 * @param {*} val
 * @return {Object}
 * @see R.pair
 * @example
 *
 *      const matchPhrases = R.compose(
 *        R.objOf('must'),
 *        R.map(R.objOf('match_phrase'))
 *      );
 *      matchPhrases(['foo', 'bar', 'baz']); //=> {must: [{match_phrase: 'foo'}, {match_phrase: 'bar'}, {match_phrase: 'baz'}]}
 */
const objOf = _curry2(function objOf(key: unknown, val: unknown): Record<PropertyKey, unknown> {
  var obj: Record<PropertyKey, unknown> = {};
  obj[key as PropertyKey] = val;
  return obj;
}) as {
  (key: PropertyKey): <T>(val: T) => Record<PropertyKey, T>;
  <T>(key: PropertyKey, val: T): Record<PropertyKey, T>;
};
export default objOf;
