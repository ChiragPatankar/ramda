/**
 * Determine if the passed argument is an integer.
 *
 * @private
 * @param {*} n
 * @category Type
 * @return {Boolean}
 */
export default Number.isInteger || function _isInteger(n: number): boolean {
  return Math.trunc(n) === n && n >= -2147483648 && n <= 2147483647;
};
