export default function _aperture<T>(n: number, list: ArrayLike<T>): T[][] {
  var idx = 0;
  var limit = list.length - (n - 1);
  var acc: T[][] = new Array(limit >= 0 ? limit : 0);
  while (idx < limit) {
    acc[idx] = Array.prototype.slice.call(list, idx, idx + n);
    idx += 1;
  }
  return acc;
}
