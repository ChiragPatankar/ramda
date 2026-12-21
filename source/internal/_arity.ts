type Fn = (this: unknown, ...args: unknown[]) => unknown;

export default function _arity(n: number, fn: Fn): Fn {
  /* eslint-disable no-unused-vars */
  switch (n) {
    case 0: return function(this: unknown) { return fn.apply(this, arguments as unknown as unknown[]); };
    case 1: return function(this: unknown, a0: unknown) { return fn.apply(this, arguments as unknown as unknown[]); };
    case 2: return function(this: unknown, a0: unknown, a1: unknown) { return fn.apply(this, arguments as unknown as unknown[]); };
    case 3: return function(this: unknown, a0: unknown, a1: unknown, a2: unknown) { return fn.apply(this, arguments as unknown as unknown[]); };
    case 4: return function(this: unknown, a0: unknown, a1: unknown, a2: unknown, a3: unknown) { return fn.apply(this, arguments as unknown as unknown[]); };
    case 5: return function(this: unknown, a0: unknown, a1: unknown, a2: unknown, a3: unknown, a4: unknown) { return fn.apply(this, arguments as unknown as unknown[]); };
    case 6: return function(this: unknown, a0: unknown, a1: unknown, a2: unknown, a3: unknown, a4: unknown, a5: unknown) { return fn.apply(this, arguments as unknown as unknown[]); };
    case 7: return function(this: unknown, a0: unknown, a1: unknown, a2: unknown, a3: unknown, a4: unknown, a5: unknown, a6: unknown) { return fn.apply(this, arguments as unknown as unknown[]); };
    case 8: return function(this: unknown, a0: unknown, a1: unknown, a2: unknown, a3: unknown, a4: unknown, a5: unknown, a6: unknown, a7: unknown) { return fn.apply(this, arguments as unknown as unknown[]); };
    case 9: return function(this: unknown, a0: unknown, a1: unknown, a2: unknown, a3: unknown, a4: unknown, a5: unknown, a6: unknown, a7: unknown, a8: unknown) { return fn.apply(this, arguments as unknown as unknown[]); };
    case 10: return function(this: unknown, a0: unknown, a1: unknown, a2: unknown, a3: unknown, a4: unknown, a5: unknown, a6: unknown, a7: unknown, a8: unknown, a9: unknown) { return fn.apply(this, arguments as unknown as unknown[]); };
    default: throw new Error('First argument to _arity must be a non-negative integer no greater than ten');
  }
}
