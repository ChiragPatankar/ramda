export default function _isPlaceholder(a: unknown): boolean {
  return a != null &&
         typeof a === 'object' &&
         (a as Record<string, unknown>)['@@functional/placeholder'] === true;
}
