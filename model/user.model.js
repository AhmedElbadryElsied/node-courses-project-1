
const mongoose = require("mongoose");
const validator = require("validator");
const userRoles = require("../utils/userRoles");

const Schema = mongoose.Schema;


const userSchema = new Schema({
    firstName:{
        type: String,
        required: true,
    },
    lastName:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true,
        validate:[validator.isEmail , "filed most be a valid email"]
    },
    password:{
        type: String,
        required: true
    },
    token:{
        type: String,
        required: true
    },
    role:{
        type:String,
        enum:[userRoles.USER , userRoles.ADMIN , userRoles.MANIGER],
        default:userRoles.USER,
    },
    avatar:{
        type: String,
        default:"uploads/profile.jpeg"
    }
})


const User = mongoose.model("User" , userSchema);


module.exports = User;