export default function _isObject(x: unknown): boolean {
  return Object.prototype.toString.call(x) === '[object Object]';
}
