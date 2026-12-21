export default function _map<T, U>(fn: (x: T) => U, functor: ArrayLike<T>): U[] {
  var idx = 0;
  var len = functor.length;
  var result: U[] = Array(len);
  while (idx < len) {
    result[idx] = fn(functor[idx]);
    idx += 1;
  }
  return result;
}
