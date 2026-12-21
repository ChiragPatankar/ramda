export default function _promap<A, B, C, D>(
  f: (x: A) => B,
  g: (x: C) => D,
  profunctor: (x: B) => C
): (x: A) => D {
  return function(x: A): D {
    return g(profunctor(f(x)));
  };
}
