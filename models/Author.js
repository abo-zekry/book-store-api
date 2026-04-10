const mongoose = require('mongoose');
const Joi = require('joi');
const AuthorSchema = new mongoose.Schema({
    firstName : {
        type : String,
        required : true,
        minlength : 3
    },
    lastName : {
        type : String,
        required : true,
        minlength : 3
    },
    nationality : {
        type : String
    }
});

const Author = mongoose.model("Author",AuthorSchema);
//vald name post

function valdName(na){
 const schema = Joi.object({
    firstName : Joi.string().trim().required().min(3),
    lastName : Joi.string().trim().required().min(3),
    nationality : Joi.string()
 });
 return {error} =schema.validate(na)
};

// vald name put 

function valdPutName(na){
    const schema = Joi.object({
        firstName : Joi.string().trim().required().min(3),
        lastName : Joi.string().trim().required().min(3),
        nationality : Joi.string()
    });
   return {error} =schema.validate(na);
};
module.exports = { Author,
                   valdName,
                   valdPutName
 };