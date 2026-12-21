export default function _isNumber(x: unknown): x is number {
  return Object.prototype.toString.call(x) === '[object Number]';
}
