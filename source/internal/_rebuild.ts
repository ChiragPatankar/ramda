import _fromPairs from './_fromPairs.js';
import _toPairs from './_toPairs.js';
import _chain from './_chain.js';

const rebuild = function<T extends object, V>(
  convert: (key: string, value: T[keyof T]) => Array<readonly [PropertyKey, V]>,
  obj: T
): Record<PropertyKey, V> {
  return _fromPairs(_chain(
    function(pair: [string, T[keyof T]]) {return convert(pair[0], pair[1]);},
    _toPairs(obj)
  ));
};
export default rebuild;
