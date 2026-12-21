type Fn = (this: unknown, ...args: unknown[]) => unknown;

export default function _pipe(f: Fn, g: Fn): Fn {
  return function(this: unknown) {
    return g.call(this, f.apply(this, arguments as unknown as unknown[]));
  };
}
