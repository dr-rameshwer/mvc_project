const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

// READ: show all users
router.get("/", userController.getUsers);

// CREATE: add user form + submit
router.get("/add", userController.showAddForm);
router.post("/add", userController.addUser);

// UPDATE: edit form + submit
router.get("/edit/:id", userController.showEditForm);
router.post("/edit/:id", userController.updateUser);

// DELETE: remove user
router.get("/delete/:id", userController.deleteUser);

module.exports = router;
