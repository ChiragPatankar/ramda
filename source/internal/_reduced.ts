interface Reduced<T> {
  '@@transducer/value': T;
  '@@transducer/reduced': true;
}

export default function _reduced<T>(x: T | Reduced<T>): Reduced<T> {
  return x && (x as Partial<Reduced<T>>)['@@transducer/reduced'] ? x as Reduced<T> :
    {
      '@@transducer/value': x as T,
      '@@transducer/reduced': true
    };
}
