/*
    In this model we need to create in memory data
    then functions to get all the users, add users, delete user and update user
    once done we need to export all these functions

*/

//  in-memory database
let users = [];

//  Get all users
function getAll() {
  return users;
}

//  Add a new user
function add(user) {
  users.push(user);
}

//  Find user by ID
function getById(id) {
  return users.find((u) => u.id === id);
}

//  Update user by ID
function update(id, updatedUser) {
  const index = users.findIndex((u) => u.id === id);
  if (index !== -1) {
    users[index] = updatedUser;
  }
}

//  Remove user by ID
function remove(id) {
  users = users.filter((u) => u.id !== id);
}

// 👉 Export functions one by one
exports.getAll = getAll;
exports.add = add;
exports.getById = getById;
exports.update = update;
exports.remove = remove;
