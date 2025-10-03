const User = require("../models/userModel");
const { v4: uuidv4 } = require("uuid"); // To generate unique IDs

//  Show all users
function getUsers(req, res) {
  res.render("userList", { users: User.getAll() });
}

//  Show add form
function showAddForm(req, res) {
  res.render("addUser");
}

//  Add new user
function addUser(req, res) {
  const { name } = req.body;
  User.add({ id: uuidv4(), name }); // Add with unique ID
  res.redirect("/users"); // Redirect back to list
}
 
//  Show edit form
function showEditForm(req, res) {
  const user = User.getById(req.params.id);
  res.render("editUser", { user });
}

//  Update user
function updateUser(req, res) {
  const { name } = req.body;
  User.update(req.params.id, { id: req.params.id, name });
  res.redirect("/users");
}

//  Delete user
function deleteUser(req, res) {
  User.remove(req.params.id);
  res.redirect("/users");
}

//  Export functions individually
exports.getUsers = getUsers;
exports.showAddForm = showAddForm;
exports.addUser = addUser;
exports.showEditForm = showEditForm;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;
