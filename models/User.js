const mongoose = require('mongoose');
const Joi = require('joi');
const passwordComplexity = require("joi-password-complexity");

//User model

const UserSchema = new mongoose.Schema({
    email : {
        type : String,
        required : true,
        unique : true
    },
    username : {
        type : String,
        required : true
    },
    password : {
        type : String,
        required : true,
        trim : true
    }
},
    {timestamps : true});

const User = mongoose.model("User", UserSchema);

//Vald register

function valdRegister(obj){
    const object = Joi.object({
        email : Joi.string().trim().required().email(),
        username : Joi.string().trim().required(),
        password : passwordComplexity().required()
    });
    return object.validate(obj);
};

//vald login

function valdLogin(obj){
    const object = Joi.object({
        email : Joi.string().trim().required().email(),
        password : Joi.string().trim().required()
    });
    return object.validate(obj);
};

//vald updatE admin
function valdUpdateUser(obj){
    const object = Joi.object({
        email : Joi.string().trim().email(),
        username : Joi.string().trim(),
        password : Joi.string().trim()
    });
    return object.validate(obj);
};

//vald update password

function valdupdatePassword(obj){
    const object = Joi.object({
        password : passwordComplexity().required()
    });
    return object.validate(obj);
};

module.exports = {
    User,
    valdRegister,
    valdLogin,
    valdUpdateUser,
    valdupdatePassword
};


