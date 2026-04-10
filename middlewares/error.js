const notFound = (req,res,next) =>{
    const error = new Error(`NOT_FOUND - ${req.originalUrl}`)
    next(error);
};

const errorHandler = (err,req,res,next) =>{
    const statusCode = res.statusCode === 200 ? 500 :res.statusCode;
    res.status(statusCode).json({msg : err.message})
};

module.exports = {notFound , errorHandler};