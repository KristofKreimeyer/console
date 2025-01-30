export const flattenMessages = (
  nestedMessages: Record<string, string | Record<string, string>>,
  prefix = ""
): Record<string, string> => {
  return Object.keys(nestedMessages).reduce((acc, key) => {
    const value = nestedMessages[key];
    const newKey = prefix ? `${prefix}.${key}` : key;

    if (typeof value === "object" && value !== null) {
      Object.assign(acc, flattenMessages(value, newKey));
    } else {
      acc[newKey] = value;
    }

    return acc;
  }, {} as Record<string, string>);
};
