const mongoose = require('mongoose');
const Joi = require('joi');
const BookSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true,
        minlength : 3
    },
    author : {
        type : mongoose.Schema.Types.ObjectId,
        required : true,
        ref : "Author"
    },
    description : {
        type : String,
        minlength : 10
    },
    price : {
        type : Number
    }
});

const Book =  mongoose.model("Book",BookSchema);

//vald name-book post

function valdName(na){
 const schema = Joi.object({
    title : Joi.string().required().trim().min(3),
        author : Joi.string().trim().min(3),
        description : Joi.string().min(10),
        price  : Joi.number()
 });
 return {error} =schema.validate(na)
};

// vald name-book put 

function valdPutName(na){
    const schema = Joi.object({
        title : Joi.string().required().trim().min(3),
        author : Joi.string().trim().min(3),
        description : Joi.string().min(10),
        price  : Joi.number()
    });
   return {error} =schema.validate(na);
};
module.exports = { Book,
                   valdName,
                   valdPutName
 };