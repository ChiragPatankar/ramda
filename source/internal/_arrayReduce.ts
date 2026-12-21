export default function _arrayReduce<T, A>(
  reducer: (acc: A, item: T) => A,
  acc: A,
  list: ArrayLike<T>
): A {
  var index = 0;
  var length = list.length;
  while (index < length) {
    acc = reducer(acc, list[index]);
    index += 1;
  }
  return acc;
}
