const getSortedNames = (people) => {
  const result = [];
  
  for (const { name } of people) {
    result.push(name);
  }
  
  return result.sort();
};

export default getSortedNames;