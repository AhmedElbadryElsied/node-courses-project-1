

const express = require("express");
const { register, login } = require("../controllers/auth/auth.users.controller");
const { registerValidation, loginValidation, updateUserValidation } = require("../middleware/usersValidationSchema");
const { getAllUsers, getSingleUser, updateUser, deleteUser } = require("../controllers/users.controller");
const verifyToken = require("../middleware/veryFyToken");
const userRoles = require("../utils/userRoles");
const allaudTo = require("../middleware/allaudTo");
const upload = require("../middleware/upload");
const Router = express.Router();


Router
.route("/").get(verifyToken , allaudTo(userRoles.ADMIN , userRoles.MANIGER) ,  getAllUsers);

Router
.route("/register").post(upload.single("avatar") , registerValidation() , register);

Router
.route("/login").post(loginValidation() , login);


Router
.route("/:userId")
.get(verifyToken , getSingleUser)
.put(updateUserValidation() , verifyToken , updateUser)
.delete(verifyToken , deleteUser);


module.exports = Router;