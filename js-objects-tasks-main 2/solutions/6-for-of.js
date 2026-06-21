const pick = (source, fields) => {
  const result = {};
  
  for (const field of fields) {
    if (Object.hasOwn(source, field)) {
      result[field] = source[field];
    }
  }
  
  return result;
};

export default pick;