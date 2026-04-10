const express = require('express');
const router = express.Router();
const { User,valdUpdateUser} = require('../models/User');
const bcrypt  = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { verifyTokenandAuth , verifyTokenandAdmin } = require("../middlewares/checktoken");
const { editUser , getUsers , getUser ,deleteUser} =require('../controllers/usersController')

router.route("/:id").put(verifyTokenandAuth ,editUser )
                    .get(verifyTokenandAuth , getUser)
                    .delete(verifyTokenandAuth , deleteUser)

router.get("/" , verifyTokenandAdmin , getUsers);

module.exports = router;