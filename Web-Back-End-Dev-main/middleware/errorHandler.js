const errorHandler = (err,req,res,next) => {

    statusCode = 400 ;

}

if (err.name === 'CastError' && err.kind=== 'ObjectId'){

    statusCode = 404;
    err.message = 'Resource not found';

}


res.status(statusCode).json({
    success; false,
    message : err.message,

    stack : process.env.


}

)