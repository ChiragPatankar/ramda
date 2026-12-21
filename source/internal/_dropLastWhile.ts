import slice from '../slice.js';

export default function dropLastWhile<T>(
  pred: (x: T) => boolean,
  xs: ArrayLike<T>
): T[] {
  var idx = xs.length - 1;
  while (idx >= 0 && pred(xs[idx])) {
    idx -= 1;
  }
  return slice(0, idx + 1, xs) as T[];
}
