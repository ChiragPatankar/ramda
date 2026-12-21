export default function _isFunction(x: unknown): x is Function {
  var type = Object.prototype.toString.call(x);
  return type  === '[object Function]' ||
    type === '[object AsyncFunction]' ||
    type === '[object GeneratorFunction]' ||
    type === '[object AsyncGeneratorFunction]';
}
