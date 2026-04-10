const jwt = require('jsonwebtoken');

function verfiyToken(req,res,next){
    const token = req.headers.token;
    if(token){
    try{
        const decoded = jwt.verify(token , process.env.JWT_SEC_KEY);
        req.user = decoded;
        next();
    }catch(error){
        res.status(401).json({msg : "token is invaild"});
    }
}else{
    res.status(401).json({msg : "token is required"})
}
}

//verfiy token & auth 

function verifyTokenandAuth(req,res,next){
    verfiyToken(req,res,()=>{
        if(req.user.id === req.params.id || req.user.isAdmin){
        next();
    }else{
        return res.status(403).json({msg : "not allowed"});
    }
    })
};

// is admin

function verifyTokenandAdmin(req,res,next){
    verfiyToken(req,res,()=>{
        if(req.user.isAdmin){
        next();
    }else{
        return res.status(403).json({msg : "not allowed"});
    }
    })
}
module.exports = {
    verfiyToken,
    verifyTokenandAuth,
    verifyTokenandAdmin
};