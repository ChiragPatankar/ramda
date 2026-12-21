import _curry3 from './internal/_curry3.js';

/**
 * Move an item, at index `from`, to index `to`, in a list of elements.
 * A new list will be created containing the new elements order.
 *
 * @func
 * @memberOf R
 * @since v0.27.1
 * @category List
 * @sig Number -> Number -> [a] -> [a]
 * @param {Number} from The source index
 * @param {Number} to The destination index
 * @param {Array} list The list which will serve to realise the move
 * @return {Array} The new list reordered
 * @example
 *
 *      R.move(0, 2, ['a', 'b', 'c', 'd', 'e', 'f']); //=> ['b', 'c', 'a', 'd', 'e', 'f']
 *      R.move(-1, 0, ['a', 'b', 'c', 'd', 'e', 'f']); //=> ['f', 'a', 'b', 'c', 'd', 'e'] list rotation
 */
const move = _curry3(function(from: unknown, to: unknown, list: unknown) {
  var length = (list as unknown[]).length;
  var result = (list as unknown[]).slice();
  var positiveFrom = (from as number) < 0 ? length + (from as number) : (from as number);
  var positiveTo = (to as number) < 0 ? length + (to as number) : (to as number);
  var item = result.splice(positiveFrom, 1);

  return positiveFrom < 0 || positiveFrom >= length
      || positiveTo   < 0 || positiveTo   >= length
    ? list
    : ([] as unknown[])
      .concat(result.slice(0, positiveTo))
      .concat(item)
      .concat(result.slice(positiveTo, length));
}) as {
  <T>(from: number, to: number, list: readonly T[]): T[];
  (from: number, to: number): <T>(list: readonly T[]) => T[];
  (from: number): {
    <T>(to: number, list: readonly T[]): T[];
    (to: number): <T>(list: readonly T[]) => T[];
  };
};

export default move;
