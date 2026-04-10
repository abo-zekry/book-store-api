const { User,valdRegister,valdLogin} = require('../models/User');
const asyncHandler = require('express-async-handler');
const bcrypt  = require('bcryptjs');
const jwt = require('jsonwebtoken');

const register = asyncHandler(async(req,res)=>{
    const { error }  = valdRegister(req.body);
    if(error){
         res.status(400).json({msg : error.details[0].message})
    };
    let user = await User.findOne({email : req.body.email});
    if(user){
        return res.status(400).json({msg : "user is already registered"})
    };
    const salt = await bcrypt.genSalt(10);
    req.body.password = await bcrypt.hash(req.body.password , salt);
    user = new User({
        email : req.body.email,
        username : req.body.username,
        password : req.body.password
    });

    const result = await user.save();
    const token = jwt.sign({id : user._id , isAdmin : user.isAdmin},process.env.JWT_SEC_KEY);
    const {password , ...others} = result._doc;
    res.status(200).json({...others ,token});
});

const login = asyncHandler(async(req,res)=>{
    const { error } = valdLogin(req.body);
    if(error){
        req.status(400).json({msg : error.details[0].message})
    };
    const user = await User.findOne({email : req.body.email});
    if(!user){
        return res.status(404).json({msg : "email or password is incorecct"});
    };
    const matchPassword = await bcrypt.compare(req.body.password , user.password);
    if(!matchPassword){
        return res.status(400).json({msg : "email or password is incorecct"});
    };
    const token = jwt.sign({id : user._id , isAdmin : user.isAdmin},process.env.JWT_SEC_KEY);
   const {password , ...others} = user._doc;
   res.status(200).json({...others ,token});
});

module.exports = {
    register,
    login
}