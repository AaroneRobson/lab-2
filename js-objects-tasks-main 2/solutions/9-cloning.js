const cloneShallow = (source) => {
  const copy = {};
  
  for (const key in source) {
    copy[key] = source[key];
  }
  
  return copy;
};

export default cloneShallow;