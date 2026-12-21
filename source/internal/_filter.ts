export default function _filter<T>(
  fn: (x: T) => unknown,
  list: ArrayLike<T>
): T[] {
  var idx = 0;
  var len = list.length;
  var result: T[] = [];

  while (idx < len) {
    if (fn(list[idx])) {
      result[result.length] = list[idx];
    }
    idx += 1;
  }
  return result;
}
