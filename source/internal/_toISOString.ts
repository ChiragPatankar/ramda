/**
 * Polyfill from <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString>.
 */
const pad = function pad(n: number): string { return (n < 10 ? '0' : '') + n; };

const _toISOString = typeof Date.prototype.toISOString === 'function' ?
  function _toISOString(d: Date): string {
    return d.toISOString();
  } :
  function _toISOString(d: Date): string {
    return (
      d.getUTCFullYear() + '-' +
      pad(d.getUTCMonth() + 1) + '-' +
      pad(d.getUTCDate()) + 'T' +
      pad(d.getUTCHours()) + ':' +
      pad(d.getUTCMinutes()) + ':' +
      pad(d.getUTCSeconds()) + '.' +
      (d.getUTCMilliseconds() / 1000).toFixed(3).slice(2, 5) + 'Z'
    );
  };

export default _toISOString;
