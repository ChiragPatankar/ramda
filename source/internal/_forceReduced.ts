export default function _forceReduced<T>(x: T): {
  '@@transducer/value': T;
  '@@transducer/reduced': true;
} {
  return {
    '@@transducer/value': x,
    '@@transducer/reduced': true
  };
}
