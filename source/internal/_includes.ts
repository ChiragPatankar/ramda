import _indexOf from './_indexOf.js';


export default function _includes(a: unknown, list: ArrayLike<unknown> & Partial<Pick<unknown[], "indexOf">>): boolean {
  return _indexOf(list, a, 0) >= 0;
}
