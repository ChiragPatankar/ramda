export default function _includesWith<T, U>(
  pred: (x: T, item: U) => unknown,
  x: T,
  list: ArrayLike<U>
): boolean {
  var idx = 0;
  var len = list.length;

  while (idx < len) {
    if (pred(x, list[idx])) {
      return true;
    }
    idx += 1;
  }
  return false;
}
