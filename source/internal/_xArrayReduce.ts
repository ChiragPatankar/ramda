interface Transformer<T, A, R> {
  '@@transducer/step': (acc: A | Reduced<A>, item: T) => A | Reduced<A>;
  '@@transducer/result': (acc: A) => R;
}

interface Reduced<A> {
  '@@transducer/reduced': true;
  '@@transducer/value': A;
}

export default function _xArrayReduce<T, A, R>(
  xf: Transformer<T, A, R>,
  acc: A | Reduced<A>,
  list: ArrayLike<T>
): R {
  var idx = 0;
  var len = list.length;
  while (idx < len) {
    acc = xf['@@transducer/step'](acc, list[idx]);
    if (acc && (acc as Partial<Reduced<A>>)['@@transducer/reduced']) {
      acc = (acc as Reduced<A>)['@@transducer/value'];
      break;
    }
    idx += 1;
  }
  return xf['@@transducer/result'](acc as A);
}
