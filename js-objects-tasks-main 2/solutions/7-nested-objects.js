const get = (object, path) => {
  let current = object;
  
  for (const key of path) {
    if (current === null || typeof current !== 'object' || !Object.hasOwn(current, key)) {
      return null;
    }
    current = current[key];
  }
  
  return current;
};

export default get;