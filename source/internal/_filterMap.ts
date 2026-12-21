export default function _filterMap<K, V>(fn: (value: V) => unknown, map: Map<K, V>): Map<K, V> {
  var result = new Map<K, V>();
  var iterator = map.entries();
  var current = iterator.next();
  while (!current.done) {
    if (fn(current.value[1])) {
      result.set(current.value[0], current.value[1]);
    }
    current = iterator.next();
  }
  return result;
}
