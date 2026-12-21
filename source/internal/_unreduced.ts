interface Reduced<T> {
  '@@transducer/reduced'?: boolean;
  '@@transducer/value': T;
}

export default function _unreduced<T>(x: T | Reduced<T>): T {
  const r = x as Reduced<T> | null | undefined;
  return (r && r['@@transducer/reduced'] ? r['@@transducer/value'] : x) as T;
}
