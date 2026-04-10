const mongoose = require('mongoose');

function connectdb(){
    try{
        mongoose.connect(process.env.MONGO_URI)
        console.log("connected to mongodb..")
    }catch(error){
         console.log("faild to connect",error)
    }
}

module.exports = connectdb;

// mongoose.connect(process.env.MONGO_URI)
//.then(()=> console.log("connected to mongodb.."))
//.catch((error) => console.log("faild to connect",error));