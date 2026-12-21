import _isInteger from './_isInteger.js';
import _nth from './_nth.js';

export default function _path(pathAr: ReadonlyArray<string | number>, obj: unknown): unknown {
  var val: unknown = obj;
  for (var i = 0; i < pathAr.length; i += 1) {
    if (val == null) {
      return undefined;
    }

    var p = pathAr[i];
    if (_isInteger(p as number)) {
      val = _nth(p as number, val as ArrayLike<unknown>);
    } else {
      val = (val as Record<string | number, unknown>)[p];
    }
  }
  return val;
}
