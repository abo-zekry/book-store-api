const express = require('express');
const router = express.Router();
const { resetPassword , resetPasswordLink , getResetPasswordView ,postResetPasssword} = require('../controllers/resetPasswordContrller')

router.route("/forgetpassword").get(resetPassword)
                              .post(resetPasswordLink);
                        
router.route("/resetpassword/:id/:token").get(getResetPasswordView)
                                         .post(postResetPasssword);                              
module.exports = router;
