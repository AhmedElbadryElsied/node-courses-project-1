const { body } = require("express-validator")



const registerValidation = ()=>{
    return [
        body("firstName")
        .notEmpty()
        .withMessage("The First Name Is Required")
        .isLength({min : 3 , max : 9})
        .withMessage("The caracters is large or littel")
        ,
        body("lastName")
        .notEmpty()
        .withMessage("The LAst Name Is Required")
        .isLength({min : 3 , max : 9})
        .withMessage("The caracters is large or littel")
        ,
        body("email")
        .isEmail()
        .withMessage("This Email Is Not Email")
        
        // body("password")
        // .isStrongPassword()
        // .withMessage("This Password Is Not Strong")
    ]
}

const loginValidation = ()=>{
    return [
        body("email")
        .notEmpty()
        .withMessage("The Email Is Requires")
        .isEmail()
        .withMessage("This Email Is Not Email")
        ,
        body("password")
        .notEmpty()
        .withMessage("The Password Is Required")
        
    ]
}

const updateUserValidation = ()=>{
    return[
        body("firstName")
        .notEmpty()
        .withMessage("The First Name Is Required")
        .isLength({min : 3 , max : 9})
        .withMessage("The caracters is large or littel")
        ,
        body("lastName")
        .notEmpty()
        .withMessage("The LAst Name Is Required")
        .isLength({min : 3 , max : 9})
        .withMessage("The caracters is large or littel")
        
    ]
}


module.exports = {registerValidation , loginValidation , updateUserValidation};