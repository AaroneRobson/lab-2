const is = (a, b) => {
  return a.name === b.name &&
         a.state === b.state &&
         a.website === b.website;
};

export default is;