import _ from 'lodash';

const fill = (target, allowedKeys, source) => {
  const toMerge = allowedKeys.length === 0 ? source : _.pick(source, allowedKeys);
  
  for (const key in toMerge) {
    target[key] = toMerge[key];
  }
};

export default fill;