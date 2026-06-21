import fs from 'fs';

const readJsonFile = () => {
  const data = fs.readFileSync('./tasks/example.json', 'utf8');
  return JSON.parse(data);
};

export default readJsonFile;