import _has from './_has.js';


export default function _toPairs<T extends object>(obj: T): Array<[string, T[keyof T]]> {
  var pairs: Array<[string, T[keyof T]]> = [];
  for (var prop in obj) {
    if (_has(prop, obj)) {
      pairs[pairs.length] = [prop, obj[prop]];
    }
  }
  return pairs;
}
