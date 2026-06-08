const defaultUrlValidator = (label = 'URL', requiredField = true) => {
  return {
    ...(requiredField && {
      required: `${label} is required`,
    }),
    pattern: {
      // Matches http(s):// or www., then domain and optional path/query
      value: /^(https?:\/\/|www\.)[^\s$.?#].[^\s]*$/i,
      message: `Enter a valid ${label} (e.g., https://example.com)`,
    },
  };
};

export default defaultUrlValidator;
