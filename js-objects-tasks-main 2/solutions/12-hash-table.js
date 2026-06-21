import crc32 from 'crc-32';

const createDictionary = () => {
  return [];
};

const computeHash = (key) => {
  return Math.abs(crc32.str(String(key)));
};

const put = (dictionary, key, value) => {
  const index = computeHash(key);
  
  if (dictionary[index] !== undefined && dictionary[index][0] !== key) {
    return false;
  }
  
  dictionary[index] = [key, value];
  return true;
};

const fetch = (dictionary, key, fallback = null) => {
  const index = computeHash(key);
  
  if (dictionary[index] === undefined || dictionary[index][0] !== key) {
    return fallback;
  }
  
  return dictionary[index][1];
};

export { createDictionary as make, put as set, fetch as get };