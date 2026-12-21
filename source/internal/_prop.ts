import _isInteger from './_isInteger.js';
import _nth from './_nth.js';

function _prop(
  p: string | number,
  obj: Record<PropertyKey, unknown> | ArrayLike<unknown> | null | undefined
): unknown {
  if (obj == null) {
    return;
  }
  return _isInteger(p) ? _nth(p as number, obj as ArrayLike<unknown>) : (obj as Record<PropertyKey, unknown>)[p];
}

export default _prop;
