const express = require("express");
const app = express();
app.use(express.json())
const connectdb= require("./config/db")
const dotenv = require("dotenv").config()
const logger = require("./middlewares/logger");
const errorHandelr = require("./middlewares/error");
const {notFound , errorHandler} = require("./middlewares/error");
const port = process.env.PORT;
const ejs = require('ejs');
const helmet = require('helmet');
const cors = require('cors');
connectdb();

app.listen(port,()=> console.log(`welcom app listen in port ${port}`));

// middlewares
app.use(logger);
//helmet
app.use(helmet());
//cors
app.use(cors());
// view
app.set('view engine' , 'ejs')
app.use(express.urlencoded({extended : false}));
// all routes

app.use("/api/books", require("./routes/book"));
app.use("/api/authors",require("./routes/author"));
app.use("/api/auth",require("./routes/auth"));
app.use("/api/users",require("./routes/users"));
app.use("/password",require("./routes/resetPassword"));
app.use("/api/upload",require("./routes/upload"));


// error handler
app.use(notFound);
app.use(errorHandler);