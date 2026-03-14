const statuses = ['todo', 'in-progress', 'done'];

function isValidStatus(s) {
  return statuses.includes(s);
}

export { statuses, isValidStatus };
