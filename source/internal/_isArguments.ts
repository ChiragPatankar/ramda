import _has from './_has.js';


const toString = Object.prototype.toString;
const _isArguments = (function() {
  return toString.call(arguments) === '[object Arguments]' ?
    function _isArguments(x: object): boolean { return toString.call(x) === '[object Arguments]'; } :
    function _isArguments(x: object): boolean { return _has('callee', x); };
}());

export default _isArguments;
