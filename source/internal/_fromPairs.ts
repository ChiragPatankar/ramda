
export default function fromPairs<V>(pairs: ArrayLike<readonly [PropertyKey, V]>): Record<PropertyKey, V> {
  var result: Record<PropertyKey, V> = {};
  var idx = 0;
  while (idx < pairs.length) {
    result[pairs[idx][0]] = pairs[idx][1];
    idx += 1;
  }
  return result;
}
