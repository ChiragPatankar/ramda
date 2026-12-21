export default function _nth<T>(offset: number, list: ArrayLike<T>): T | undefined {
  var idx = offset < 0 ? list.length + offset : offset;
  return list[idx];
}
