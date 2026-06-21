import _ from 'lodash';

const sanitizeLesson = (data) => {
  if (data.name) {
    data.name = _.capitalize(data.name);
  }
  if (data.description) {
    data.description = data.description.toLowerCase();
  }
};

export default sanitizeLesson;