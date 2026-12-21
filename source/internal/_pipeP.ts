export default function _pipeP<T, U>(
  f: (this: unknown, ...args: unknown[]) => Promise<T>,
  g: (this: unknown, x: T) => U | PromiseLike<U>
): (this: unknown, ...args: unknown[]) => Promise<U> {
  return function(this: unknown) {
    var ctx = this;
    return f.apply(ctx, arguments as unknown as unknown[]).then(function(x) {
      return g.call(ctx, x);
    });
  };
}
