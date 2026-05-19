export function unparse(options: Object): string[] {
  const unparsed: string[] = [];
  for (const key of Object.keys(options)) {
    const value = options[key as keyof typeof options];
    unparseOption(key, value, unparsed);
  }

  return unparsed;
}

function unparseOption(key: string, value: any, unparsed: string[]) {
  if (value === true) {
    unparsed.push(`--${key}`);
  } else if (value === false) {
    unparsed.push(`--no-${key}`);
  } else if (Array.isArray(value)) {
    value.forEach((item) => unparseOption(key, item, unparsed));
  } else if (Object.prototype.toString.call(value) === '[object Object]') {
    const flattened = flatten(value);
    for (const flattenedKey in flattened) {
      unparseOption(
        `${key}.${flattenedKey}`,
        flattened[flattenedKey],
        unparsed
      );
    }
  } else if (typeof value === 'string' && value.includes(' ')) {
    unparsed.push(`--${key}="${value}"`);
  } else if (value != null) {
    unparsed.push(`--${key}=${value}`);
  }
}

/**
 * Flattens a nested object into dot-delimited keys, keeping arrays and empty
 * objects as leaf values (equivalent to `flat`'s `flatten(obj, { safe: true })`).
 */
function flatten(target: Record<string, any>): Record<string, any> {
  const output: Record<string, any> = {};
  const step = (object: Record<string, any>, prev?: string) => {
    for (const key of Object.keys(object)) {
      const value = object[key];
      const newKey = prev ? `${prev}.${key}` : key;
      if (
        Object.prototype.toString.call(value) === '[object Object]' &&
        Object.keys(value).length > 0
      ) {
        step(value, newKey);
      } else {
        output[newKey] = value;
      }
    }
  };
  step(target);
  return output;
}
