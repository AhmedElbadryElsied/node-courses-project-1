const multer = require("multer");

const appError = require("../utils/appError");
const { FAIL } = require("../utils/httpStatusText");


const diskStorage = multer.memoryStorage();

const fileFilter = function(req , file , cb){


    const mintype = file.mimetype.split("/")[0];

    if(mintype === "image"){
        return cb(null , true);
    }else{
        return cb(appError.create(400 , "File Most be An Image" , FAIL) , false);
    }




};

const upload = multer({storage : diskStorage , fileFilter});

module.exports = upload;