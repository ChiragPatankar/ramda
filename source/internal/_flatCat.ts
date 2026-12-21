import _forceReduced from './_forceReduced.js';
import _isArrayLike from './_isArrayLike.js';
import _xArrayReduce from './_xArrayReduce.js';
import _xReduce from './_xReduce.js';
import _xfBase from './_xfBase.js';

var tInit = '@@transducer/init';
var tStep = '@@transducer/step';
var tResult = '@@transducer/result';
interface Transformer {
  [key: string]: any;
}

type TransformerConstructor = new (xf: Transformer) => Transformer;

function XPreservingReduced(this: { xf: Transformer }, xf: Transformer) {
  this.xf = xf;
}
XPreservingReduced.prototype[tInit] = _xfBase.init;
XPreservingReduced.prototype[tResult] = function(result: unknown) { return result; };
XPreservingReduced.prototype[tStep] = function(this: any, result: unknown, input: unknown) {
  var ret = this.xf[tStep](result, input);
  return ret['@@transducer/reduced'] ? _forceReduced(ret) : ret;
};

function XFlatCat(this: { xf: Transformer; inner: unknown }, xf: Transformer) {
  this.xf = xf;
  this.inner = new (XPreservingReduced as unknown as TransformerConstructor)(xf);
}
XFlatCat.prototype[tInit] = _xfBase.init;
XFlatCat.prototype[tResult] = _xfBase.result;
XFlatCat.prototype[tStep] = function(this: any, result: unknown, input: unknown) {
  return !_isArrayLike(input) ? _xArrayReduce(this.inner, result, [input]) : _xReduce(this.inner, result, input);
};
const _flatCat = function _xcat(xf: Transformer) { return new (XFlatCat as unknown as TransformerConstructor)(xf); };

export default _flatCat;
