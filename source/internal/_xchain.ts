import _flatCat from './_flatCat.js';
import _xmap from './_xmap.js';


interface Transformer {
  '@@transducer/step'(result: unknown, input: unknown): unknown;
}

type Mapper = (input: unknown) => unknown;

export default function _xchain(f: Mapper) {
  return function(xf: Transformer) { return _xmap(f)(_flatCat(xf) as Transformer); };
}
