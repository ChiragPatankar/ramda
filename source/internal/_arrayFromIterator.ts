export default function _arrayFromIterator<T>(iter: Iterator<T>): T[] {
  var list: T[] = [];
  var next: IteratorResult<T>;
  while (!(next = iter.next()).done) {
    list.push(next.value);
  }
  return list;
}
