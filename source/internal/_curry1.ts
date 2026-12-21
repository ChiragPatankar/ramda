import _isPlaceholder from './_isPlaceholder.js';


/**
 * Optimized internal one-arity curry function.
 *
 * @private
 * @category Function
 * @param {Function} fn The function to curry.
 * @return {Function} The curried function.
 */
export default function _curry1(fn: (...args: any[]) => unknown) {
  return function f1(this: unknown, a?: unknown): unknown {
    if (arguments.length === 0 || _isPlaceholder(a)) {
      return f1;
    } else {
      return fn.apply(this, arguments as unknown as unknown[]);
    }
  };
}
