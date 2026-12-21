export default function _isTransformer(obj: Record<string, unknown> | null | undefined): boolean {
  return obj != null && typeof obj['@@transducer/step'] === 'function';
}
