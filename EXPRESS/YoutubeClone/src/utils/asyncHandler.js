const asynHandler=(fn)=>{
    return async (req,res,next)=>{
        try {
            await fn(req,res,next)
        } catch (error) {
            console.error("Request failed:", error);
            const statusCode = error.statusCode || 500;
            res.status(statusCode).json({
                success:false,
                message: error.message || "Something went wrong"
            })
        }
    }

}

export default asynHandler;