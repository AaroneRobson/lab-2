import _ from 'lodash';

const countWords = (text) => {
  if (text.length === 0) return {};
  
  const tokens = _.words(text.toLowerCase());
  const stats = {};
  
  for (const token of tokens) {
    stats[token] = (stats[token] || 0) + 1;
  }
  
  return stats;
};

export default countWords;