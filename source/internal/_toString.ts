import _map from './_map.js';
import _quote from './_quote.js';
import _toISOString from './_toISOString.js';
import keys from '../keys.js';
import reject from '../reject.js';


function _containsReference(list: unknown[], item: unknown): boolean {
  var idx = 0;

  while (idx < list.length) {
    if (list[idx] === item) {
      return true;
    }
    idx += 1;
  }
  return false;
}

function _compareStrings(a: string, b: string): number {
  if (a < b) {
    return -1;
  }
  return a > b ? 1 : 0;
}

export default function _toString(x: unknown, seen: unknown[]): string {
  var recur = function recur(y: unknown): string {
    var xs = seen.concat([x]);
    return _containsReference(xs, y) ? '<Circular>' : _toString(y, xs);
  };

  //  mapPairs :: (Object, [String]) -> [String]
  var mapPairs = function(obj: Record<string, unknown>, keys: string[]): string[] {
    return _map(function(k: string) { return _quote(k) + ': ' + recur(obj[k]); }, keys.slice().sort(_compareStrings));
  };

  switch (Object.prototype.toString.call(x)) {
    case '[object Arguments]':
      return '(function() { return arguments; }(' + _map(recur, x as unknown[]).join(', ') + '))';
    case '[object Array]':
      return '[' + _map(recur, x as unknown[]).concat(mapPairs(x as unknown as Record<string, unknown>, reject(function(k: string) { return /^\d+$/.test(k); }, keys(x as object)) as string[])).join(', ') + ']';
    case '[object Boolean]':
      return typeof x === 'object' ? 'new Boolean(' + recur((x as Boolean).valueOf()) + ')' : (x as boolean).toString();
    case '[object Date]':
      return 'new Date(' + (Number.isNaN((x as Date).valueOf()) ? recur(Number.NaN) : _quote(_toISOString(x as Date))) + ')';
    case '[object Map]':
      return 'new Map(' + recur(Array.from(x as Map<unknown, unknown>)) + ')';
    case '[object Null]':
      return 'null';
    case '[object Number]':
      return typeof x === 'object' ? 'new Number(' + recur((x as Number).valueOf()) + ')' : 1 / (x as number) === -Infinity ? '-0' : (x as number).toString(10);
    case '[object Set]':
      return 'new Set(' + recur(Array.from(x as Set<unknown>).sort(function(a: unknown, b: unknown) { return _compareStrings(`${a as string}`, `${b as string}`); })) + ')';
    case '[object String]':
      return typeof x === 'object' ? 'new String(' + recur((x as String).valueOf()) + ')' : _quote(x as string);
    case '[object Undefined]':
      return 'undefined';
    default:
      if (typeof (x as object).toString === 'function') {
        var repr = (x as object).toString();
        if (repr !== '[object Object]') {
          return repr;
        }
      }
      return '{' + mapPairs(x as Record<string, unknown>, keys(x as object) as string[]).join(', ') + '}';
  }
}
