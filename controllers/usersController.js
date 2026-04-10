const asyncHandler = require('express-async-handler');
const { User,valdUpdateUser} = require('../models/User');

const editUser = asyncHandler(async(req,res)=>{
   const { error } = valdUpdateUser(req.body);
   if(error){
    return res.status(400).json({msg : error.details[0].message});
   };

   if(req.body.password){
    const salt = await bcrypt.genSalt(10);
    req.body.password = await bcrypt.hash(req.body.password , salt);
   };

   const updatedUser = await User.findByIdAndUpdate(req.params.id , {
    $set : {
        email : req.body.email,
        username : req.body.username,
        password : req.body.password
    }
   },{new : true}).select("-password");
   res.status(200).json(updatedUser);
});

const getUsers = asyncHandler(async(req,res)=>{
    const users = await User.find().select("-password");
    res.status(200).json(users);
});

const getUser = asyncHandler(async(req,res)=>{
    const user = await User.findById(req.params.id).select("-password");
    if(user){
        res.status(200).json(user)
    }else{
        res.status(404).json({msg : "notfound"})
    }
});

const deleteUser = asyncHandler(async(req,res)=>{
    const user = await User.findById(req.params.id).select("-password");
    if(user){
        const result = await User.findByIdAndDelete(req.params.id);
        res.status(200).json({"msg" : "user has been deleted"});
    }else{
        res.status(404).json({msg : "notfound"})
    }
});


module.exports = {
    editUser,
    getUsers,
    getUser,
    deleteUser
};