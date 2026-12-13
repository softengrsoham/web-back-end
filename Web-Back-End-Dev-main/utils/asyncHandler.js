
const asyncHandler = (fn) => async (req,resizeBy, next) => {{


    try {

        await fn(req,resizeBy,next);
    }
}

catch(err){


    next(err);
}

};

export default asyncHandler;