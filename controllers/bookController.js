const asyncHandler = require('express-async-handler');
const { Book,valdName,valdPutName } = require('../models/Book');

const getBooks = asyncHandler(async(req,res)=>{
    const {minPrice , maxPrice} = req.query;
    let books;
   if(minPrice && maxPrice){
     books = await Book.find({price : {$gte:minPrice , $lte:maxPrice}});
   }else{
     books = await Book.find();
   }
   res.status(200).send(books);
});

const getBook = asyncHandler(async(req,res)=>{
    const book = await Book.findById(req.params.id)
    if(book){
        res.status(200).json(book)
    }else{
        res.status(400).json({msg : "bookNotFound"})
    }
});

const postBook = asyncHandler(async(req,res)=>{

    const {error} = valdName(req.body)
    if(error){
        res.status(400).json({msg : error.details[0].message})
    }
    const book = await new Book({
        title : req.body.title,
        author : req.body.author,
        description : req.body.description
    });
    const result = await book.save();
    res.status(201).json(result);

    
});

const putBook = asyncHandler(async(req,res)=>{
    const { error } = valdPutName(req.body);
    if(error){
        res.status(400).json({msg : error.details[0].message})
    }
    const book = await Book.findByIdAndUpdate(req.params.id,{
        $set: {
         title : req.body.title,
         author : req.body.author,
         description : req.body.description
        }},{ new : true }
    );
    res.status(200).json(book);
});

const deleteBook = asyncHandler(async(req,res)=>{
   const book = await Book.findByIdAndDelete(req.params.id)
   if(book){
     res.status(200).json({"msg" : "Deleted"});
   }else{
    res.status(404).send("NOT_FOUND")
   }
   
});

module.exports = {
    getBooks,
    getBook,
    postBook,
    putBook,
    deleteBook
}