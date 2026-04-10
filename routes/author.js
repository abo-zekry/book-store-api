const express = require('express');
const router = express.Router();
const { Author,valdName,valdPutName } = require('../models/Author');
const mongoose = require('mongoose');
const { verifyTokenandAdmin } = require("../middlewares/checktoken");
const { getAuthors,getAuthor,addAuthor,editAuthor,deleteAuthor} = require ('../controllers/authorController')

router.route("/").get(getAuthors)
                 .post(verifyTokenandAdmin , addAuthor)

router.route("/:id").get(getAuthor)
                    .put(verifyTokenandAdmin , editAuthor)
                    .delete(verifyTokenandAdmin , deleteAuthor)                 


module.exports = router;