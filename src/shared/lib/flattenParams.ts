 
export const flattenParams = (obj: Record<string, any>, prefix = ''): Record<string, any> => {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    if (value === undefined || value === null) return acc;

    const newKey = prefix ? `${prefix}.${key}` : key;

    if (typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(acc, flattenParams(value, newKey));
    } else if (Array.isArray(value)) {
      acc[newKey] = value.join(',');
    } else {
      acc[newKey] = value;
    }

    return acc;
  }, {} as Record<string, any>);
};
