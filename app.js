const express = require("express");
const bodyParser = require("body-parser");
const userRoutes = require("./routes/userRoutes");

const app = express(); // Create express app

//  Setup View Engine (Pug)
app.set("view engine", "pug"); // Use Pug for rendering
app.set("views", "./views"); // Folder where pug files are stored

//  Middleware
app.use(bodyParser.urlencoded({ extended: true }));
// This allows us to read form data (req.body)

//  Register routes
// Any request starting with /users goes to userRoutes.js
app.use("/users", userRoutes);

//  Start the server
app.listen(3000, () => console.log(" Server running on http://localhost:3000"));
