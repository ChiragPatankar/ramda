import _rebuild from './_rebuild.js';

const mapKeys = function mapKeys<T extends object, K extends PropertyKey>(
  fn: (key: string) => K,
  obj: T
): Record<PropertyKey, T[keyof T]> {
  return _rebuild(function(k, v) {return [[fn(k), v]];}, obj);
};

export default mapKeys;
