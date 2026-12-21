export default function _isString(x: unknown): x is string {
  return Object.prototype.toString.call(x) === '[object String]';
}
