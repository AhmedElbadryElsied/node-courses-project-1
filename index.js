require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const coursesRouter = require("./routes/courses.route");
const { ERROR } = require("./utils/httpStatusText");
const cors = require("cors");
const userRouter = require("./routes/users.route");
const path = require("path")

const port = 6001;
const app = express();

app.use("/uploads" , express.static(path.join(__dirname , "uploads")));

app.use(bodyParser.json());

mongoose.connect(process.env.URL_DB).then(()=>console.log("The Connected With DB Is Sucsisfly")).catch((error)=>console.log(error));

app.use(cors());


app.use("/api/courses" , coursesRouter);
app.use("/api/users" , userRouter);


app.use((req , res)=> {
  res.status(404).json({status : ERROR , message : "Page Is Not Found"});
});

app.use((error , req , res , next)=>{
  res.status(error.statusCode || 500).json({ status: error.StatusText || ERROR  , data: { message:error.message , status : error.statusCode || 500} });
});


app.listen(process.env.PORT || 6001, () => {
  console.log(`the progect listening in http://localhost:${port}`);
});







