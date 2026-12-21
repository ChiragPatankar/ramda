import _curry1 from './internal/_curry1.js';


var ws = '\x09\x0A\x0B\x0C\x0D\x20\xA0\u1680\u2000\u2001\u2002\u2003' +
         '\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u202F\u205F\u3000\u2028' +
         '\u2029\uFEFF';
var zeroWidth = '\u200b';
var hasProtoTrim = (typeof String.prototype.trim === 'function');
/**
 * Removes (strips) whitespace from both ends of the string.
 *
 * @func
 * @memberOf R
 * @since v0.6.0
 * @category String
 * @sig String -> String
 * @param {String} str The string to trim.
 * @return {String} Trimmed version of `str`.
 * @example
 *
 *      R.trim('   xyz  '); //=> 'xyz'
 *      R.map(R.trim, R.split(',', 'x, y, z')); //=> ['x', 'y', 'z']
 */
const trim = !hasProtoTrim || ws.trim() || !zeroWidth.trim() ?
  _curry1(function trim(str: string): string {
    const s = String(str);
    let start = 0;
    let end = s.length;
    while (start < end && ws.indexOf(s.charAt(start)) !== -1) {
      start += 1;
    }
    while (end > start && ws.indexOf(s.charAt(end - 1)) !== -1) {
      end -= 1;
    }
    return s.slice(start, end);
  }) :
  _curry1(function trim(str: string): string {
    return str.trim();
  });
export default trim;
