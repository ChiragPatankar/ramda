import _curry2 from './internal/_curry2.js';


// `Const` is a functor that effectively ignores the function given to `map`.
interface ConstFunctor {
  value: unknown;
  'fantasy-land/map': (this: ConstFunctor) => ConstFunctor;
}

type LensFn = (f: (x: unknown) => ConstFunctor) => (x: unknown) => ConstFunctor;

const Const = function(x: unknown): ConstFunctor {
  return {value: x, 'fantasy-land/map': function(this: ConstFunctor) { return this; }};
};

/**
 * Returns a "view" of the given data structure, determined by the given lens.
 * The lens's focus determines which portion of the data structure is visible.
 *
 * @func
 * @memberOf R
 * @since v0.16.0
 * @category Object
 * @typedefn Lens s a = Functor f => (a -> f a) -> s -> f s
 * @sig Lens s a -> s -> a
 * @param {Lens} lens
 * @param {*} x
 * @return {*}
 * @see R.set, R.over, R.lens, R.lensIndex, R.lensProp, R.lensPath
 * @example
 *
 *      const xLens = R.lensProp('x');
 *
 *      R.view(xLens, {x: 1, y: 2});  //=> 1
 *      R.view(xLens, {x: 4, y: 2});  //=> 4
 */
const view = _curry2(function view(lens: unknown, x: unknown): unknown {
  // Using `Const` effectively ignores the setter function of the `lens`,
  // leaving the value returned by the getter function unmodified.
  return (lens as LensFn)(Const)(x).value;
}) as {
  (lens: unknown, x: unknown): unknown;
  (lens: unknown): (x: unknown) => unknown;
};
export default view;
