const express = require('express');
const router = express.Router();
const Joi = require('joi');
const mongoose = require('mongoose');
const { ReturnDocument } = require('mongodb');
const dotenv = require('dotenv').config();
const { verifyTokenandAdmin } = require("../middlewares/checktoken")
const { getBooks , getBook , postBook ,putBook ,deleteBook} = require('../controllers/bookController')

router.route("/").get(getBooks)
                 .post(verifyTokenandAdmin , postBook)

router.route("/:id").get(getBook)
                    .put(verifyTokenandAdmin , putBook)
                    .delete(verifyTokenandAdmin , deleteBook)                 

module.exports = router;