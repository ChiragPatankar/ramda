import take from '../take.js';

export default function dropLast(n: number, xs: string | ArrayLike<unknown>) {
  return take(n < xs.length ? xs.length - n : 0, xs);
}
