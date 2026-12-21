export default function _has(prop: PropertyKey, obj: object): boolean {
  return Object.prototype.hasOwnProperty.call(obj, prop);
}
