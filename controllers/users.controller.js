
const { validationResult } = require("express-validator");
const asyncWraber = require("../middleware/asyncWraber");
const User = require("../model/user.model");
const appError = require("../utils/appError");
const { SUCCESS, ERROR, FAIL } = require("../utils/httpStatusText");


const getAllUsers = asyncWraber( async (req , res)=>{
    

    const limit = req.query.limit || 10;
    const page = req.query.page || 1;
    const skip = (page - 1) * limit;

    const users = await User.find({} , {password : 0 , __v : 0 } , {skip , limit});

    res.json({status : SUCCESS , data : {users}});

    
})

const getSingleUser = asyncWraber( async (req , res , next)=>{

    const id = req.params.userId;

    const user = await User.findOne({_id : id});

    if(!user){
        const error = appError.create(404 , "The User Is Not Found" , ERROR);

        return next(error);
    }


    res.json({status : SUCCESS , data:{user}});


})

const updateUser = asyncWraber( async (req , res , next)=>{


    const Error = validationResult(req);

    if(!Error.isEmpty()){
        
        const error = appError.create(400 , Error.array() , FAIL);

        return next(error);

    }
    
    const id = req.params.userId;



    const updatedUser = await User.findOneAndUpdate({_id : id} , {...req.body} , {new : true});



    if(!updatedUser){
        const error = appError.create(404 , "user Is Not Found" , ERROR);
        return next(error);
    }

    res.status(201).json({status : SUCCESS , data:{user : updatedUser}});

})

const deleteUser = asyncWraber( async (req , res , next)=>{
    

    const id = req.params.userId;

    const deletedUser = await User.findOneAndDelete({_id : id});


    if(!deletedUser){
        

        const error = appError.create(404 , "User Is Not Found" , ERROR);

        return next(error);
    }

    res.json({status : SUCCESS , data:{user:deletedUser}});

})




module.exports = {getAllUsers , getSingleUser , updateUser , deleteUser};