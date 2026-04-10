const express = require('express');
const router = express.Router();
const { User,valdRegister,valdLogin} = require('../models/User');
const { register , login} = require("../controllers/authController")

router.post("/register",register);
router.post("/login",login);

module.exports =router;