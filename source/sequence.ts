import _curry2 from './internal/_curry2.js';
import ap from './ap.js';
import map from './map.js';
import prepend from './prepend.js';
import reduceRight from './reduceRight.js';
import identity from './internal/_identity.js';


/**
 * Transforms a [Traversable](https://github.com/fantasyland/fantasy-land#traversable)
 * of [Applicative](https://github.com/fantasyland/fantasy-land#applicative) into an
 * Applicative of Traversable.
 *
 * Dispatches to the `"fantasy-land/traverse"` or the `traverse` method of the second argument, if present.
 *
 * @func
 * @memberOf R
 * @since v0.19.0
 * @category List
 * @sig fantasy-land/of :: TypeRep f => f ~> a -> f a
 * @sig (Applicative f, Traversable t) => TypeRep f -> t (f a) -> f (t a)
 * @sig (Applicative f, Traversable t) => (a -> f a) -> t (f a) -> f (t a)
 * @param {Object|Function} TypeRepresentative with an `of` or `fantasy-land/of` method
 * @param {*} traversable
 * @return {*}
 * @see R.traverse
 * @example
 *
 *      R.sequence(Maybe.of, [Just(1), Just(2), Just(3)]);   //=> Just([1, 2, 3])
 *      R.sequence(Maybe.of, [Just(1), Just(2), Nothing()]); //=> Nothing()
 *
 *      R.sequence(R.of(Array), Just([1, 2, 3])); //=> [Just(1), Just(2), Just(3)]
 *      R.sequence(R.of(Array), Nothing());       //=> [Nothing()]
 */
type OfFn = (value: unknown) => unknown;

interface TypeRepresentative {
  'fantasy-land/of'?: OfFn;
  of?: OfFn;
}

interface Traversable {
  'fantasy-land/traverse'?: (typeRep: TypeRepresentative, f: (x: unknown) => unknown) => unknown;
  traverse?: (typeRep: TypeRepresentative, f: (x: unknown) => unknown) => unknown;
}

const sequence = _curry2(function sequence(F: unknown, traversable: unknown): unknown {
  var rep = F as TypeRepresentative;
  var trav = traversable as Traversable;
  var of: OfFn = typeof rep['fantasy-land/of'] === 'function'
    ? rep['fantasy-land/of']
    : typeof rep.of === 'function'
      ? rep.of
      : (F as OfFn);
  var TypeRep: TypeRepresentative = { 'fantasy-land/of': of };

  return (
    typeof trav['fantasy-land/traverse'] === 'function'
      ? trav['fantasy-land/traverse'](TypeRep, identity)
      : typeof trav.traverse === 'function'
        ? trav.traverse(TypeRep, identity)
        : reduceRight(
          function(x: unknown, acc: unknown) {
            return ap(map(prepend, x), acc);
          },
          of([]),
          trav
        )
  );
});
export default sequence;
