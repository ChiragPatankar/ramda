export default function _complement(
  f: (this: unknown, ...args: unknown[]) => unknown
): (this: unknown, ...args: unknown[]) => boolean {
  return function(this: unknown) {
    return !f.apply(this, arguments as unknown as unknown[]);
  };
}
