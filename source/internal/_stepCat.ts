import _objectAssign from './_objectAssign.js';
import _identity from './_identity.js';
import _isArrayLike from './_isArrayLike.js';
import _isTransformer from './_isTransformer.js';
import objOf from '../objOf.js';


var _stepCatArray = {
  '@@transducer/init': Array,
  '@@transducer/step': function(xs: unknown[], x: unknown): unknown[] {
    xs.push(x);
    return xs;
  },
  '@@transducer/result': _identity
};
var _stepCatString = {
  '@@transducer/init': String,
  '@@transducer/step': function(a: string, b: string): string { return a + b; },
  '@@transducer/result': _identity
};
var _stepCatObject = {
  '@@transducer/init': Object,
  '@@transducer/step': function(result: object, input: unknown): object {
    return _objectAssign(
      result,
      _isArrayLike(input) ? objOf((input as ArrayLike<string>)[0], (input as ArrayLike<unknown>)[1]) : input as object
    );
  },
  '@@transducer/result': _identity
};

export default function _stepCat(obj: Record<string, unknown> | null | undefined) {
  if (_isTransformer(obj)) {
    return obj;
  }
  if (_isArrayLike(obj)) {
    return _stepCatArray;
  }
  if (typeof obj === 'string') {
    return _stepCatString;
  }
  if (typeof obj === 'object') {
    return _stepCatObject;
  }
  throw new Error('Cannot create transformer for ' + obj);
}
