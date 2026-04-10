const { Author,valdName,valdPutName } = require('../models/Author');
const asyncHandler = require('express-async-handler');

const getAuthors = asyncHandler(async(req,res)=>{
        const { pageNumber } = req.query;
          if (!pageNumber) {
        const authors = await Author.find();
        return res.status(200).json(authors);
    };
          const page = parseInt(pageNumber);
          const limit = 2;
        const authorsList = await Author.find().skip((pageNumber - 1) * limit).limit(limit);
    res.status(200).send(authorsList);
      res.status(500).json({message:"Some thing went wrong"})
    
});

const getAuthor = asyncHandler(async (req,res)=>{
    
        const authorId = await Author.findById(req.params.id);
    if(authorId){
        res.status(200).send(authorId);
    }else{
        res.status(404).json({ message: "Author not found" });
    }
    
    
});

const addAuthor = asyncHandler(async(req,res)=>{

    const { error } = valdName(req.body);
    if(error){
        res.status(400).json({msg : error.details[0].message})
    };
    
        const author = new Author({
         firstName:req.body.firstName,
             lastName:req.body.lastName,
             nationality:req.body.nationality
    });

    const result = await author.save();
    res.status(201).json(result);
    
        console.log(error);
        res.status(500).json({msg : "server error"});
    
});

const editAuthor = asyncHandler(async(req,res)=>{
    const { error } = valdPutName(req.body);
    if(error){
        res.status(400).json({msg : error.details[0].message})
    }
    
        const author = await Author.findByIdAndUpdate(req.params.id,{
            $set: {
             firstName:req.body.firstName,
             lastName:req.body.lastName,
             nationality:req.body.nationality
            }},
            { returnDocument: "after" }
        )
        res.status(200).send(author)
    
});

const deleteAuthor = asyncHandler(async(req,res)=>{
     const author = await Author.findById(req.params.id);
    if(author){
        await Author.findByIdAndDelete(req.params.id);
        res.status(200).json({msg : "deleted"});
    }else{
        res.status(400).json({msg : "NOT FOUND"});
    }
});
module.exports = {
    getAuthors,
    getAuthor,
    addAuthor,
    editAuthor,
    deleteAuthor
}