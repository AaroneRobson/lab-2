const make = (title, extra = {}) => {
  return {
    name: title,
    state: 'moderating',
    createdAt: Date.now(),
    ...extra
  };
};

export default make;