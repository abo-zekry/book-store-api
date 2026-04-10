const { Book } = require("./models/Book");
const { Author } = require("./models/Author");
const { books,authors } = require("./data");
const connectdb = require("./config/db");
require("dotenv").config();

connectdb();

const importBooks = async () => {
    try{
        await Book.insertMany(books);
        console.log("books imported");
    }catch(error){
        console.log(error);
        process.exit(1);
    }
}

const deletBooks = async () => {
    try{
        await Book.deleteMany();
        console.log("books removed");
    }catch(error){
        console.log(error);
        process.exit(1);
    }
}

const importAuthors = async () => {
    try{
        await Author.insertMany(authors);
        console.log("authors imported");
    }catch(error){
        console.log(error);
        process.exit(1);
    }
}

const deletAuthors = async () => {
    try{
        await Author.deleteMany();
        console.log("authors removed");
    }catch(error){
        console.log(error);
        process.exit(1);
    }
}

if(process.argv[2] === "-import"){
    importBooks();
} else if(process.argv[2] === "-remove"){
    deletBooks();
}

if(process.argv[2] === "-import-authors"){
    importAuthors();
} else if(process.argv[2] === "-remove-authors"){
    deletAuthors();
}