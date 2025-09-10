const { validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const fs = require("fs");
const User = require("../../model/user.model");
const { SUCCESS, ERROR, FAIL } = require("../../utils/httpStatusText");
const asyncWraber = require("../../middleware/asyncWraber");
const appError = require("../../utils/appError");
const gnrateToken = require("../../utils/gnrateToken");
const path = require("path");

const register = asyncWraber(async (req, res, next) => {
  const Error = validationResult(req);


  if (!Error.isEmpty()) {
    const error = appError.create(400, Error.array(), FAIL);

    return next(error);
  }

  const { firstName, lastName, email, password , role} = req.body;

  const oldUser = await User.findOne({ email }, { email: 1 });

 
  if (oldUser) {
    const error = appError.create(400, "The Email Is Olredy Exist", ERROR);

    return next(error);
  }

  let avatar = "uploads/profile.jpeg"
  if(req.file){
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = req.file.mimetype.split("/")[1];
    const filename = `avatar-${uniqueSuffix}.${ext}`;
    const uploadPath = path.join(__dirname, "..", ".." ,"uploads", filename);
    fs.writeFileSync(uploadPath , req.file.buffer );
    avatar = `/uploads/${filename}`;
  }


  const hashPassword = await bcrypt.hash(password, 11);

  const newUser = new User({
    firstName,
    lastName,
    email,
    password: hashPassword,
    role,
    avatar
  });

  //   Genrate Web Token
  
  const token = gnrateToken({ email: newUser.email, id: newUser._id , role : newUser.role});


  newUser.token = token;

  await newUser.save();

  res.json({ status: SUCCESS, data: { User: newUser } });
});

const login = asyncWraber(async (req, res, next) => {
  const Error = validationResult(req);

  if (!Error.isEmpty()) {
    const error = appError.create(400, Error.array(), FAIL);
    return next(error);
  }

  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    const error = appError.create(404, "The Email Or passwod Is Wornig", ERROR);
    return next(error);
  }

  const comaringHashedPassword = await bcrypt.compare(password, user.password);

  if (user && comaringHashedPassword) {

    // Gnerate Token

    const token = gnrateToken({ email: user.email, id: user._id  , role : user.role});

    

    user.token = token;

    res.json({ status: SUCCESS, data: { token } });
  } else {
    const error = appError.create(404, "The Email Or passwod Is Wornig", ERROR);
    return next(error);
  }
});

module.exports = { register, login };
