const appError = require("../utils/appError");
const { FAIL } = require("../utils/httpStatusText");

module.exports = (...roles)=>{

   return  (req , res , next)=>{


    if(!roles.includes(req.role)){

        const error = appError.create(401 , "Pleas Your IS Not Alloud" , FAIL);


        return next(error);
    }


    next()
    }
}