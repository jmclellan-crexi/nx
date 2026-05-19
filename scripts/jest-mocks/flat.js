// Mock flat to avoid ESM issues - flat@6+ is ESM-only and breaks Jest.
// CJS replica of `flatten` covering the options nx actually uses.

function flatten(target, opts) {
  opts = opts || {};
  const delimiter = opts.delimiter || '.';
  const safe = !!opts.safe;
  const output = {};
  function step(object, prev) {
    for (const key of Object.keys(object)) {
      const value = object[key];
      const newKey = prev ? prev + delimiter + key : key;
      const type = Object.prototype.toString.call(value);
      const isObject = type === '[object Object]';
      const isArray = type === '[object Array]';
      const shouldRecurse =
        (isObject || (isArray && !safe)) && Object.keys(value).length > 0;
      if (shouldRecurse) {
        step(value, newKey);
      } else {
        output[newKey] = value;
      }
    }
  }
  step(target);
  return output;
}

module.exports = { flatten };
module.exports.default = module.exports;
module.exports.__esModule = true;
