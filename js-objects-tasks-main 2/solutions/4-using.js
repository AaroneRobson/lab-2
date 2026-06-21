const getDomainInfo = (url) => {
  if (url.startsWith('https://')) {
    return {
      scheme: 'https',
      name: url.replace('https://', ''),
    };
  }
  if (url.startsWith('http://')) {
    return {
      scheme: 'http',
      name: url.replace('http://', ''),
    };
  }
  return {
    scheme: 'http',
    name: url,
  };
};

export default getDomainInfo;